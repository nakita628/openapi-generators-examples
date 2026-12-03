import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CreateApiKeySchema, KeyViewSchema, PaginationViewKeyViewSchema } from '../components'

const t = initTRPC.create()

export const keysRouter = t.router({
  getKeys: t.procedure
    .input(
      v.object({
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 20),
      }),
    )
    .output(PaginationViewKeyViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKeys: t.procedure
    .input(CreateApiKeySchema)
    .output(KeyViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysUidOrKey: t.procedure
    .input(v.object({ uidOrKey: v.string() }))
    .output(KeyViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKeysUidOrKey: t.procedure.input(v.object({ uidOrKey: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchKeysUidOrKey: t.procedure
    .input(
      v.object({
        uidOrKey: v.string(),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({
              examples: ['This key is used to update documents in the products index'],
            }),
          ),
        ),
        name: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Indexing Products API key'] })),
        ),
      }),
    )
    .output(KeyViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
