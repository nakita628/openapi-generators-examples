import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CancelWorldExportJobResponseSchema } from '../components'

const t = initTRPC.create()

export const cancelWorldExportJobRouter = t.router({
  postCancelWorldExportJob: t.procedure
    .input(
      v.object({
        job: v.pipe(
          v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
          v.description('The Amazon Resource Name (arn) of the world export job to cancel.'),
        ),
      }),
    )
    .output(CancelWorldExportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
