import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SubmitDataQueryRequestSchema } from '../components'

const t = initTRPC.create()

export const queryRouter = t.router({
  getQueryJobs: t.procedure
    .input(
      v.object({
        queryStatus: v.optional(
          v.picklist(['accepted', 'in_progress', 'completed', 'failed', 'cancelled']),
        ),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 20),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueryJobs: t.procedure.input(SubmitDataQueryRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQueryJobsJobId: t.procedure
    .input(
      v.object({
        'job-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.codePoints(36),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueryJobsJobId: t.procedure
    .input(
      v.object({
        'job-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.codePoints(64),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
