import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CaseUpdateListResponseSchema } from '../components'

const t = initTRPC.create()

export const caseUpdatesRouter = t.router({
  getCaseUpdates: t.procedure
    .input(
      z.object({
        caseId: z.string().length(18).exactOptional(),
        requestedDate: z.iso.datetime({ offset: true }).length(25).exactOptional(),
        status: z.enum(['IN_PROGRESS', 'COMPLETE', 'FAILURE']).exactOptional(),
        pageNumber: z
          .int()
          .min(1)
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(CaseUpdateListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
