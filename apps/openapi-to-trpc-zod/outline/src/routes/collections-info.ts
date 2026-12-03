import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CollectionSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const collectionsInfoRouter = t.router({
  postCollectionsInfo: t.procedure
    .input(
      z.object({ id: z.uuid().meta({ description: 'Unique identifier for the collection.' }) }),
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
