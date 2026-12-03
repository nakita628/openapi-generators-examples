import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CancelWorldGenerationJobResponseSchema } from '../components'

const t = initTRPC.create()

export const cancelWorldGenerationJobRouter = t.router({
  postCancelWorldGenerationJob: t.procedure
    .input(
      v.object({
        job: v.pipe(
          v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
          v.description('The Amazon Resource Name (arn) of the world generator job to cancel.'),
        ),
      }),
    )
    .output(CancelWorldGenerationJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
