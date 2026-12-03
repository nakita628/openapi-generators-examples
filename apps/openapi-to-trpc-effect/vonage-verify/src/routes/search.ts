import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ApiKeySchema,
  ApiSecretSchema,
  SearchErrorResponseSchema,
  SearchResponseSchema,
} from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['json', 'xml']),
          api_key: ApiKeySchema,
          api_secret: ApiSecretSchema,
          request_id: Schema.String,
          request_ids: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: ['abcdef0123456789abcdef0123456789'] }),
            ).check(Schema.isMaxLength(10)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Union([SearchResponseSchema, SearchErrorResponseSchema])),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
