import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    )
    .output(z.array(JobListStubSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobs: t.procedure
    .input(
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        EnforceIndex: z.boolean().exactOptional(),
        EvalPriority: z.int().exactOptional(),
        Job: JobSchema.exactOptional(),
        JobModifyIndex: z.int().min(0).max(18446744073709552000).exactOptional(),
        Namespace: z.string().exactOptional(),
        PolicyOverride: z.boolean().exactOptional(),
        PreserveCounts: z.boolean().exactOptional(),
        Region: z.string().exactOptional(),
        SecretID: z.string().exactOptional(),
      }),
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
