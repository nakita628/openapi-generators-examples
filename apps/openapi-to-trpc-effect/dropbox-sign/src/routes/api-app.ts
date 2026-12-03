import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ApiAppCreateRequestSchema,
  ApiAppGetResponseSchema,
  ApiAppListResponseSchema,
  SubOAuthSchema,
  SubOptionsSchema,
  SubWhiteLabelingOptionsSchema,
} from '../components'

const t = initTRPC.create()

export const apiAppRouter = t.router({
  postApiApp: t.procedure
    .input(Schema.toStandardSchemaV1(ApiAppCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ApiAppGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppClientId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ApiAppGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAppClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.String,
          callback_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL at which the API App should receive event callbacks.',
            }),
          ),
          custom_logo_file: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description:
                'An image file to use as a custom logo in embedded contexts. (Only applies to some API plans)',
            }),
          ),
          domains: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMaxLength(10))
              .annotate({ description: 'The domain names the ApiApp will be associated with.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name you want to assign to the ApiApp.' }),
          ),
          oauth: Schema.optionalKey(SubOAuthSchema),
          options: Schema.optionalKey(SubOptionsSchema),
          white_labeling_options: Schema.optionalKey(SubWhiteLabelingOptionsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiAppGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAppClientId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ client_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          page_size: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiAppListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
