import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConfigurationPageInfoSchema, ConfigurationPageTypeSchema } from '../components'

const t = initTRPC.create()

export const webRouter = t.router({
  getWebConfigurationPage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The name of the page.' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebConfigurationPages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enableInMainMenu: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether to enable in the main menu.',
            }),
          ),
          pageType: Schema.optionalKey(ConfigurationPageTypeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ConfigurationPageInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
