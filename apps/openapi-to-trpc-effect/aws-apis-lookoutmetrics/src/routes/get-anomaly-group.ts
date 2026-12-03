import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetAnomalyGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const GetAnomalyGroupRouter = t.router({
  postGetAnomalyGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AnomalyGroupId: Schema.String.check(
            Schema.isPattern(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/),
            Schema.makeFilter((input) => [...input].length <= 63, {
              expected: 'a string of at most 63 characters',
            }),
          ).annotate({ description: 'The ID of the anomaly group.' }),
          AnomalyDetectorArn: Schema.String.check(
            Schema.isPattern(/arn:([a-z\d-]+):.*:.*:.*:.+/),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetAnomalyGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
