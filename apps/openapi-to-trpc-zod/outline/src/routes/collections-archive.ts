import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CollectionSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const collectionsArchiveRouter = t.router({
  postCollectionsArchive: t.procedure
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Unique identifier for the collection.' }),
        reason: z
          .string()
          .max(2000)
          .nullable()
          .meta({
            description:
              'An optional reason for archiving the collection. This is stored and returned as `deprecatedReason`.',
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
