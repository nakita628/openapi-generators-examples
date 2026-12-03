import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CaseExportCallbackListResponseSchema, CaseExportCallbackSchema } from '../components'

const t = initTRPC.create()

export const caseExportRouter = t.router({
  getCaseExportCallbacks: t.procedure
    .input(
      z.object({
        date: z.iso
          .datetime({ offset: true })
          .length(25)
          .meta({ examples: ['2022-03-08T10:17:56+00:00'] })
          .exactOptional(),
        status: z.enum(['IN_PROGRESS', 'COMPLETE', 'FAILURE']).exactOptional(),
        pageNumber: z
          .int()
          .min(1)
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(CaseExportCallbackListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseExportCallbacksCaseExportCallbackId: t.procedure
    .input(z.object({ caseExportCallbackId: z.string().length(18) }))
    .output(CaseExportCallbackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseExportCaseId: t.procedure
    .input(z.object({ caseId: z.string().length(18) }))
    .output(CaseExportCallbackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
