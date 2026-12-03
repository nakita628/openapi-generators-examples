import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PortSchema } from '../components'

const t = initTRPC.create()

export const portsRouter = t.router({
  getPorts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: ['id1,id2,id3'] }),
          ),
          state: Schema.optionalKey(Schema.String),
          state__is_not: Schema.optionalKey(Schema.String),
          media_type: Schema.optionalKey(Schema.String),
          pop: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          external_ref: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          speed: Schema.optionalKey(Schema.String),
          connection: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PortSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    )
    .output(Schema.toStandardSchemaV1(PortSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
