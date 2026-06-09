import { api, z, restApiIntegration } from "@superblocksteam/sdk-api";

const CREDIT_CONSUMPTION_API = "dbdfb4a5-db75-4886-a161-82acec74ff54";

const UserCreditUsageSchema = z.object({
  name: z.string(),
  email: z.string(),
  totalCredits: z.number(),
});

export default api({
  name: "GetCreditUsage",
  description: "Fetches YTD credit usage per user from the consumption API",

  integrations: {
    credits: restApiIntegration(CREDIT_CONSUMPTION_API),
  },

  input: z.object({}),

  output: z.object({
    users: z.array(UserCreditUsageSchema),
  }),

  async run(ctx) {
    const now = new Date();
    const startOfYear = `${now.getFullYear()}-01-01`;
    const today = now.toISOString().split("T")[0];

    const ResponseSchema = z.object({
      data: z.object({
        rows: z.array(
          z.object({
            creditsUsed: z.number(),
            date: z.string(),
            email: z.string(),
            name: z.string(),
            source: z.string(),
          })
        ),
      }),
      responseMeta: z.object({
        status: z.number(),
        success: z.boolean(),
      }).passthrough(),
    });

    const result = await ctx.integrations.credits.apiRequest(
      {
        method: "GET",
        path: "/",
        params: { start: startOfYear, end: today },
      },
      { response: ResponseSchema },
      { label: "Fetch YTD credit usage" }
    );

    // Aggregate by email
    const aggregated = new Map<string, { name: string; email: string; total: number }>();

    for (const row of result.data.rows) {
      const existing = aggregated.get(row.email);
      if (existing) {
        existing.total += row.creditsUsed;
        // Use the longest name variant (e.g., "Grant Zyskowski" over "Grant")
        if (row.name.length > existing.name.length) {
          existing.name = row.name;
        }
      } else {
        aggregated.set(row.email, {
          name: row.name,
          email: row.email,
          total: row.creditsUsed,
        });
      }
    }

    // Sort by highest usage first, round to 2 decimal places
    const users = Array.from(aggregated.values())
      .map((u) => ({
        name: u.name,
        email: u.email,
        totalCredits: Math.round(u.total * 100) / 100,
      }))
      .sort((a, b) => b.totalCredits - a.totalCredits);

    return { users };
  },
});
