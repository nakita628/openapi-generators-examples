import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GatewayARNSchema, ListFileSystemAssociationsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ListFileSystemAssociationsRouter = t.router({
  postXAmzTargetStorageGateway20130630ListFileSystemAssociations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Limit: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
          GatewayARN: Schema.optionalKey(GatewayARNSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListFileSystemAssociationsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
