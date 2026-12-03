import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  JobListStubSchema,
  JobRegisterResponseSchema,
  JobSchema,
  JobsParseRequestSchema,
} from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobs: t.procedure
    .input(
      v.partial(
        v.object({
          region: v.string(),
          namespace: v.string(),
          wait: v.string(),
          stale: v.string(),
          prefix: v.string(),
          per_page: v.pipe(v.number(), v.integer()),
          next_token: v.string(),
        }),
      ),
    )
    .output(v.array(JobListStubSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobs: t.procedure
    .input(
      v.partial(
        v.object({
          region: v.string(),
          namespace: v.string(),
          idempotency_token: v.string(),
          EnforceIndex: v.boolean(),
          EvalPriority: v.pipe(v.number(), v.integer()),
          Job: JobSchema,
          JobModifyIndex: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(0),
            v.maxValue(18446744073709552000),
          ),
          Namespace: v.string(),
          PolicyOverride: v.boolean(),
          PreserveCounts: v.boolean(),
          Region: v.string(),
          SecretID: v.string(),
        }),
      ),
    )
    .output(JobRegisterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobsParse: t.procedure
    .input(JobsParseRequestSchema)
    .output(JobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
