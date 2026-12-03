import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ExportCaseCreateBodySchema,
  ExportCaseModelSchema,
  GenericResponseSchema,
} from '../components'

const t = initTRPC.create()

export const casesRouter = t.router({
  getCases: t.procedure.output(v.array(ExportCaseModelSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCases: t.procedure
    .input(ExportCaseCreateBodySchema)
    .output(ExportCaseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCasesCaseId: t.procedure
    .input(v.object({ case_id: v.string() }))
    .output(ExportCaseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCasesCaseId: t.procedure
    .input(v.object({ case_id: v.string(), delete_exports: v.optional(v.boolean(), false) }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCasesCaseId: t.procedure
    .input(
      v.object({
        case_id: v.string(),
        name: v.optional(
          v.pipe(
            v.union([v.pipe(v.string(), v.maxCodePoints(100)), v.null()]),
            v.description('Updated friendly name of the export case'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Updated description of the export case'),
          ),
        ),
      }),
    )
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCasesCaseIdDownload: t.procedure
    .input(v.object({ case_id: v.string() }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
