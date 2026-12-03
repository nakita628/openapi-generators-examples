import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const getzipcodeinfoRouter = t.router({
  getGetzipcodeinfo: t.procedure
    .input(v.object({ license: v.string(), zip: v.string() }))
    .output(
      v.partial(
        v.object({
          AreaSquareMiles: v.string(),
          City: v.string(),
          Code: v.string(),
          Credits: v.string(),
          ElderlyHouseholdPercent: v.string(),
          FarmerHouseholdPercent: v.string(),
          IncomePercent100k: v.string(),
          IncomePercent200k: v.string(),
          IncomePercent50k: v.string(),
          Latitude: v.string(),
          Longitude: v.string(),
          MarriedHouseholdPercent: v.string(),
          Population: v.string(),
          State: v.string(),
          ZipCode: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
