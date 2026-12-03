import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CourtCoverageSchema } from '../components'

const t = initTRPC.create()

export const courtCoverageRouter = t.router({
  getCourtCoverageCourtId: t.procedure
    .input(
      v.object({
        courtId: v.pipe(
          v.pipe(v.string(), v.codePoints(18)),
          v.metadata({ examples: ['CORTV4vCEaKrhystBz'] }),
        ),
      }),
    )
    .output(CourtCoverageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
