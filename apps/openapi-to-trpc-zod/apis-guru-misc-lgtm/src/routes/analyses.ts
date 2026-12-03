import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AnalysisSchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const analysesRouter = t.router({
  getAnalysesAnalysisId: t.procedure
    .input(
      z.object({
        'analysis-id': z
          .string()
          .regex(/[a-f0-9]+/)
          .length(40),
      }),
    )
    .output(AnalysisSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesAnalysisIdAlerts: t.procedure
    .input(
      z.object({
        'analysis-id': z.string(),
        'sarif-version': z.string().exactOptional(),
        'excluded-files': z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.object({}).meta({ deprecated: true }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalysesProjectId: t.procedure
    .input(
      z.object({
        'project-id': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        commit: z.string(),
        language: z.array(z.string()).max(10).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesProjectIdCommitsCommitId: t.procedure
    .input(
      z.object({
        'project-id': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        'commit-id': z.string(),
      }),
    )
    .output(AnalysisSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
