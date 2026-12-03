import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeactivateAnomalyDetectorResponseSchema } from '../components'

const t = initTRPC.create()

export const DeactivateAnomalyDetectorRouter = t.router({
  postDeactivateAnomalyDetector: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AnomalyDetectorArn: Schema.String.check(
            Schema.isPattern(/arn:([a-z\d-]+):.*:.*:.*:.+/),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeactivateAnomalyDetectorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
