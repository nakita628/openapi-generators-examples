import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        after: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200)), 50),
        order_by: v.optional(v.string(), 'id[DESC]'),
        status: v.optional(v.array(ClientTokensStatusQuerySchema), ['active']),
      }),
    )
    .output(v.object({ data: v.array(ClientTokenSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClientTokens: t.procedure
    .input(ClientTokenCreateSchema)
    .output(v.object({ data: ClientTokenSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClientTokensClientTokenId: t.procedure
    .input(v.object({ client_token_id: v.string() }))
    .output(v.object({ data: ClientTokenSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchClientTokensClientTokenId: t.procedure
    .input(
      v.object({
        client_token_id: v.string(),
        status: v.optional(ClientTokenStatusSchema, 'active'),
      }),
    )
    .output(v.object({ data: ClientTokenSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
