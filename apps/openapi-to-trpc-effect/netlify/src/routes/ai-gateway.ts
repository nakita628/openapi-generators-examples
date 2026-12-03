import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ProviderDefinitionSchema } from '../components'

const t = initTRPC.create()

export const aiGatewayRouter = t.router({
  getAiGatewayProviders: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providers: Schema.optionalKey(Schema.Record(Schema.String, ProviderDefinitionSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
