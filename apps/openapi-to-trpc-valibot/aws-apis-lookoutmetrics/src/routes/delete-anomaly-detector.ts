import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteAnomalyDetectorResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteAnomalyDetectorRouter = t.router({
  postDeleteAnomalyDetector: t.procedure
    .input(
      v.object({
        AnomalyDetectorArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description('The ARN of the detector to delete.'),
        ),
      }),
    )
    .output(DeleteAnomalyDetectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
