import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SubmissionSchema } from '../components'

const t = initTRPC.create()

export const submissionsRouter = t.router({
  getSubmissionsSubmissionId: t.procedure
    .input(
      z.object({
        submission_id: z.string(),
        query: z.string().exactOptional(),
        page: z.int32().exactOptional(),
        per_page: z.int32().exactOptional(),
      }),
    )
    .output(z.array(SubmissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubmissionsSubmissionId: t.procedure
    .input(z.object({ submission_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
