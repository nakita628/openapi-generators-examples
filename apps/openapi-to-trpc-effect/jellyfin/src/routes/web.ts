import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConfigurationPageInfoSchema } from '../components'

const t = initTRPC.create()

export const webRouter = t.router({
  getWebConfigurationPage: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebConfigurationPages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ enableInMainMenu: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ConfigurationPageInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
