import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const keysRouter = t.router({
  getKeys: t.procedure
    .input(
      v.partial(
        v.object({
          offset: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
          limit: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKeys: t.procedure
    .input(
      v.partial(
        v.object({
          actions: v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['documents.add'] }))),
            v.metadata({ examples: [['documents.add', 'documents.delete']] }),
          ),
          description: v.pipe(
            v.string(),
            v.metadata({ examples: ['Key to add and delete documents, in `books` index.'] }),
          ),
          expiresAt: v.pipe(v.nullable(v.any()), v.metadata({ examples: [null] })),
          indexes: v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['books'] }))),
            v.metadata({ examples: [['books']] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['docs-key'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getKeysL8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705:
    t.procedure.query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteKeysKN2aK9EO8a7b627e425717d9196c8081552ca004e513545ed178f8a56981dbd3080d4a5b:
    t.procedure.mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchKeysWYZjGJyBcdb0621b97999c233246a8ec0a35d0fcd9a6417ef8ccee0c8978b64b123af2dd: t.procedure
    .input(
      v.partial(
        v.object({
          description: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'Key to add and delete documents, but also to create indexes, in `book` index.',
              ],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
