import { useApiData } from "@/hooks/useApiData.js";
import { Skeleton } from "@/components/ui/skeleton";
import CreditUsageTable from "@/components/CreditUsageTable";

export default function Page1Component() {
  const { data, loading, fetching, isError, error } = useApiData(
    "GetCreditUsage",
    {}
  );

  return (
    <div className="min-h-full overflow-auto bg-white p-8">
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1
            className="text-[28px] font-semibold mb-1"
            style={{ color: "#1A2E5A", fontFamily: "Arial, sans-serif" }}
          >
            Credit Usage — YTD
          </h1>
          <p className="text-sm" style={{ color: "#6B6B6B" }}>
            Total credits consumed per user since January 1, {new Date().getFullYear()}
          </p>
        </div>

        {/* Table */}
        {loading && <CreditUsageTableSkeleton />}

        {isError && (
          <div className="rounded border border-[#D6D6D6] p-6 text-center">
            <p className="text-[#E2001A] font-medium">
              Failed to load credit usage data
            </p>
            <p className="text-sm text-[#6B6B6B] mt-1">
              {error instanceof Error ? error.message : "An unexpected error occurred"}
            </p>
          </div>
        )}

        {data && (
          <div>
            {fetching && (
              <div className="text-xs text-[#6B6B6B] mb-2">Updating…</div>
            )}
            <div className={fetching ? "opacity-70" : ""}>
              <CreditUsageTable users={data.users} />
            </div>
            <p className="text-xs text-[#6B6B6B] mt-3">
              {data.users.length} user{data.users.length !== 1 ? "s" : ""} •
              Total:{" "}
              {data.users
                .reduce((sum, u) => sum + u.totalCredits, 0)
                .toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}{" "}
              credits
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function CreditUsageTableSkeleton() {
  return (
    <div className="rounded border border-[#D6D6D6] overflow-hidden">
      <div className="bg-[#1A2E5A] h-[44px]" />
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-4 px-4 py-3 border-b border-[#D6D6D6]"
        >
          <Skeleton className="h-4 w-[140px]" />
          <Skeleton className="h-4 w-[200px]" />
          <Skeleton className="h-4 w-[80px] ml-auto" />
        </div>
      ))}
    </div>
  );
}
