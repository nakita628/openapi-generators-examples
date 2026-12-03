import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { FindPlacesModelSchema, LanguageSchema } from '../components'

const t = initTRPC.create()

export const findPlacesPrefixRouter = t.router({
  getFindPlacesPrefix: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text: Schema.String.annotate({ description: 'Place name or ZIP code' }),
          language: LanguageSchema.pipe(Schema.withDecodingDefault(Effect.succeed('en'))).annotate({
            description:
              'The language of text summaries and place names (variable names are never translated). Available languages are:\n\n   * ``en``: English\n   * ``es``: Spanish\n   * ``fr``: French\n   * ``de``: German\n   * ``pl``: Polish\n   * ``pt``: Portuguese\n   * ``cs``: Czech\n',
          }),
          key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FindPlacesModelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
