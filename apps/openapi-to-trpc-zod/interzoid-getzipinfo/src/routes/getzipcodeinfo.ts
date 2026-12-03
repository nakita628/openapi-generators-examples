import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const getzipcodeinfoRouter = t.router({
  getGetzipcodeinfo: t.procedure
    .input(z.object({ license: z.string(), zip: z.string() }))
    .output(
      z.object({
        AreaSquareMiles: z.string().exactOptional(),
        City: z.string().exactOptional(),
        Code: z.string().exactOptional(),
        Credits: z.string().exactOptional(),
        ElderlyHouseholdPercent: z.string().exactOptional(),
        FarmerHouseholdPercent: z.string().exactOptional(),
        IncomePercent100k: z.string().exactOptional(),
        IncomePercent200k: z.string().exactOptional(),
        IncomePercent50k: z.string().exactOptional(),
        Latitude: z.string().exactOptional(),
        Longitude: z.string().exactOptional(),
        MarriedHouseholdPercent: z.string().exactOptional(),
        Population: z.string().exactOptional(),
        State: z.string().exactOptional(),
        ZipCode: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
