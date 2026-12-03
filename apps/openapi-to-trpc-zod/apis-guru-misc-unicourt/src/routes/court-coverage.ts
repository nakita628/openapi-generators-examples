import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CourtCoverageSchema } from '../components'

const t = initTRPC.create()

export const courtCoverageRouter = t.router({
  getCourtCoverageCourtId: t.procedure
    .input(
      z.object({
        courtId: z
          .string()
          .length(18)
          .meta({ examples: ['CORTV4vCEaKrhystBz'] }),
      }),
    )
    .output(CourtCoverageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
