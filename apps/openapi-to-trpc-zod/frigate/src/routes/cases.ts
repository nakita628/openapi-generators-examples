import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ExportCaseCreateBodySchema,
  ExportCaseModelSchema,
  GenericResponseSchema,
} from '../components'

const t = initTRPC.create()

export const casesRouter = t.router({
  getCases: t.procedure.output(z.array(ExportCaseModelSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCases: t.procedure
    .input(ExportCaseCreateBodySchema)
    .output(ExportCaseModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCasesCaseId: t.procedure
    .input(z.object({ case_id: z.string() }))
    .output(ExportCaseModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCasesCaseId: t.procedure
    .input(
      z.object({ case_id: z.string(), delete_exports: z.boolean().default(false).exactOptional() }),
    )
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCasesCaseId: t.procedure
    .input(
      z.object({
        case_id: z.string(),
        name: z
          .union([z.string().max(100), z.null()])
          .meta({ description: 'Updated friendly name of the export case' })
          .exactOptional(),
        description: z
          .union([z.string(), z.null()])
          .meta({ description: 'Updated description of the export case' })
          .exactOptional(),
      }),
    )
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCasesCaseIdDownload: t.procedure
    .input(z.object({ case_id: z.string() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
