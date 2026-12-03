import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const referencesRouter = t.router({
  getReferencesSeatdetailsAircraftCodeCabinCode: t.procedure
    .input(
      v.object({
        aircraftCode: v.string(),
        cabinCode: v.optional(v.string(), 'C'),
        lang: v.optional(v.string()),
      }),
    )
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
