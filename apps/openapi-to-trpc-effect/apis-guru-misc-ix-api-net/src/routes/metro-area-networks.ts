import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MetroAreaNetworkSchema } from '../components'

const t = initTRPC.create()

export const metroAreaNetworksRouter = t.router({
  getMetroAreaNetworks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: ['id1,id2,id3'] }),
          ),
          name: Schema.optionalKey(Schema.String),
          metro_area: Schema.optionalKey(Schema.String),
          service_provider: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MetroAreaNetworkSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetroAreaNetworksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    )
    .output(Schema.toStandardSchemaV1(MetroAreaNetworkSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
