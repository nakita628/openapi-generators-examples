import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GatewayARNSchema, ListVolumesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ListVolumesRouter = t.router({
  postXAmzTargetStorageGateway20130630ListVolumes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Limit: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
          GatewayARN: Schema.optionalKey(GatewayARNSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListVolumesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
