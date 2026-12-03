import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ProxySchema } from '../components'

const t = initTRPC.create()

export const proxyRouter = t.router({
  getProxy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Token: Schema.optionalKey(Schema.String),
          Address: Schema.optionalKey(Schema.String),
          Port: Schema.optionalKey(Schema.String),
          Protocol: Schema.optionalKey(Schema.String),
          AccessType: Schema.optionalKey(Schema.String),
          ResponseTime: Schema.optionalKey(Schema.String),
          IsSsl: Schema.optionalKey(Schema.String),
          Uptime: Schema.optionalKey(Schema.String),
          Country: Schema.optionalKey(Schema.String),
          Continent: Schema.optionalKey(Schema.String),
          Timezone: Schema.optionalKey(Schema.String),
          LastTested: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProxySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
