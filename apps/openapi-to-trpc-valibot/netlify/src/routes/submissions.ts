import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SubmissionSchema } from '../components'

const t = initTRPC.create()

export const submissionsRouter = t.router({
  getSubmissionsSubmissionId: t.procedure
    .input(
      v.object({
        submission_id: v.string(),
        query: v.optional(v.string()),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        per_page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(v.array(SubmissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubmissionsSubmissionId: t.procedure
    .input(v.object({ submission_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
