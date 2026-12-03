import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CollectionSchema } from '../components'

const t = initTRPC.create()

export const collectionRouter = t.router({
  getCollectionCollectionId: t.procedure
    .input(
      v.object({
        collectionId: v.pipe(v.number(), v.metadata({ examples: [537982] })),
        language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
      }),
    )
    .output(CollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
