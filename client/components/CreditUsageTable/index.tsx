import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type UserCredit = {
  name: string;
  email: string;
  totalCredits: number;
};

type CreditUsageTableProps = {
  users: UserCredit[];
};

export default function CreditUsageTable({ users }: CreditUsageTableProps) {
  return (
    <div className="rounded border border-[#D6D6D6] overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-[#111827] hover:bg-[#111827]">
            <TableHead className="text-white font-semibold text-sm py-3 px-4">
              User
            </TableHead>
            <TableHead className="text-white font-semibold text-sm py-3 px-4">
              Email
            </TableHead>
            <TableHead className="text-white font-semibold text-sm py-3 px-4 text-right">
              Credits Used (YTD)
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow
              key={user.email}
              className="hover:bg-[#F5F5F5] border-b border-[#D6D6D6]"
            >
              <TableCell className="py-3 px-4 font-medium text-[#1A1A1A]">
                {user.name}
              </TableCell>
              <TableCell className="py-3 px-4 text-[#6B6B6B]">
                {user.email}
              </TableCell>
              <TableCell className="py-3 px-4 text-right font-semibold text-[#1A1A1A]">
                {user.totalCredits.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
