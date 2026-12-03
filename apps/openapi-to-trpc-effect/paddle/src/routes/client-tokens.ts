import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ClientTokenCreateSchema,
  ClientTokenSchema,
  ClientTokenStatusSchema,
  ClientTokensStatusQuerySchema,
  MetaSchema,
  PaginatedMetaSchema,
} from '../components'

const t = initTRPC.create()

export const clientTokensRouter = t.router({
  getClientTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String),
          per_page: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          order_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('id[DESC]'))),
          status: Schema.Array(ClientTokensStatusQuerySchema).pipe(
            Schema.withDecodingDefault(Effect.succeed(['active'])),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.Array(ClientTokenSchema), meta: PaginatedMetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClientTokens: t.procedure
    .input(Schema.toStandardSchemaV1(ClientTokenCreateSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: ClientTokenSchema, meta: MetaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClientTokensClientTokenId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ client_token_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: ClientTokenSchema, meta: MetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchClientTokensClientTokenId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_token_id: Schema.String,
          status: ClientTokenStatusSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('active')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: ClientTokenSchema, meta: MetaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
