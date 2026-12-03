import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeTapeRecoveryPointsOutputSchema, GatewayARNSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeTapeRecoveryPointsRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeTapeRecoveryPoints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Limit: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
          GatewayARN: GatewayARNSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeTapeRecoveryPointsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
