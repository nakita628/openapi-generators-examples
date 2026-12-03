import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const referencesRouter = t.router({
  getReferencesSeatdetailsAircraftCodeCabinCode: t.procedure
    .input(
      z.object({
        aircraftCode: z.string(),
        cabinCode: z.string().default('C'),
        lang: z.string().exactOptional(),
      }),
    )
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
