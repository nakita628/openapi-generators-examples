import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const collectionsMoveRouter = t.router({
  postCollectionsMove: t.procedure
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Unique identifier for the collection.' }),
        index: z
          .string()
          .meta({
            description:
              'The fractional index to move the collection to, used for ordering in the sidebar.',
          }),
      }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        data: z
          .object({
            index: z
              .string()
              .meta({ description: 'The fractional index the collection was moved to.' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
