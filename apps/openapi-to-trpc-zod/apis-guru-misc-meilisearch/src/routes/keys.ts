import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const keysRouter = t.router({
  getKeys: t.procedure
    .input(
      z.object({
        offset: z
          .string()
          .meta({ examples: ['0'] })
          .exactOptional(),
        limit: z
          .string()
          .meta({ examples: ['10'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postKeys: t.procedure
    .input(
      z.object({
        actions: z
          .array(z.string().meta({ examples: ['documents.add'] }))
          .meta({ examples: [['documents.add', 'documents.delete']] })
          .exactOptional(),
        description: z
          .string()
          .meta({ examples: ['Key to add and delete documents, in `books` index.'] })
          .exactOptional(),
        expiresAt: z
          .any()
          .nullable()
          .meta({ examples: [null] })
          .exactOptional(),
        indexes: z
          .array(z.string().meta({ examples: ['books'] }))
          .meta({ examples: [['books']] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['docs-key'] })
          .exactOptional(),
      }),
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
      z.object({
        description: z
          .string()
          .meta({
            examples: [
              'Key to add and delete documents, but also to create indexes, in `book` index.',
            ],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
