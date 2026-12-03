import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        after: z.string().exactOptional(),
        per_page: z.int().max(200).default(50).exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
        status: z.array(ClientTokensStatusQuerySchema).default(['active']).exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(ClientTokenSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClientTokens: t.procedure
    .input(ClientTokenCreateSchema)
    .output(z.object({ data: ClientTokenSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClientTokensClientTokenId: t.procedure
    .input(z.object({ client_token_id: z.string() }))
    .output(z.object({ data: ClientTokenSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchClientTokensClientTokenId: t.procedure
    .input(
      z.object({ client_token_id: z.string(), status: ClientTokenStatusSchema.default('active') }),
    )
    .output(z.object({ data: ClientTokenSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
