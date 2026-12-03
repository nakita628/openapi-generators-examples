import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CollectionSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const collectionsDuplicateRouter = t.router({
  postCollectionsDuplicate: t.procedure
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Unique identifier for the collection to duplicate.' }),
        name: z
          .string()
          .max(100)
          .meta({
            description:
              "An optional name for the new collection. If omitted, the original collection's name is reused.",
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: CollectionSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
