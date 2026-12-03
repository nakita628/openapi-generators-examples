import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CollectionSchema } from '../components'

const t = initTRPC.create()

export const collectionRouter = t.router({
  getCollectionCollectionId: t.procedure
    .input(
      z.object({
        collectionId: z.number().meta({ examples: [537982] }),
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(CollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
