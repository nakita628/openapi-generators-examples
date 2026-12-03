import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeAnomalyDetectorResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeAnomalyDetectorRouter = t.router({
  postDescribeAnomalyDetector: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AnomalyDetectorArn: Schema.String.check(
            Schema.isPattern(/arn:([a-z\d-]+):.*:.*:.*:.+/),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The ARN of the detector to describe.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeAnomalyDetectorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
