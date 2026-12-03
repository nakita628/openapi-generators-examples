import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NetworkFeatureSchema } from '../components'

const t = initTRPC.create()

export const networkFeaturesRouter = t.router({
  getNetworkFeatures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: ['id1,id2,id3'] }),
          ),
          type: Schema.optionalKey(Schema.Literal('route_server')),
          required: Schema.optionalKey(Schema.String),
          network_service: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NetworkFeatureSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworkFeaturesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    )
    .output(Schema.toStandardSchemaV1(NetworkFeatureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
