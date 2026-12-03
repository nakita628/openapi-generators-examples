import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AnalysisSchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const analysesRouter = t.router({
  getAnalysesAnalysisId: t.procedure
    .input(v.object({ 'analysis-id': v.pipe(v.string(), v.regex(/[a-f0-9]+/), v.codePoints(40)) }))
    .output(AnalysisSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesAnalysisIdAlerts: t.procedure
    .input(
      v.object({
        'analysis-id': v.string(),
        'sarif-version': v.optional(v.string()),
        'excluded-files': v.optional(v.boolean(), false),
      }),
    )
    .output(v.pipe(v.object({}), v.metadata({ deprecated: true })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnalysesProjectId: t.procedure
    .input(
      v.object({
        'project-id': v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        commit: v.string(),
        language: v.optional(v.pipe(v.array(v.string()), v.maxLength(10))),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalysesProjectIdCommitsCommitId: t.procedure
    .input(
      v.object({
        'project-id': v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        'commit-id': v.string(),
      }),
    )
    .output(AnalysisSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
