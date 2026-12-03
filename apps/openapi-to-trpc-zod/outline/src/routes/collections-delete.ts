import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const collectionsDeleteRouter = t.router({
  postCollectionsDelete: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        reason: z
          .string()
          .max(2000)
          .nullable()
          .meta({
            description:
              'An optional reason for deleting the collection. This is stored and returned as `deprecatedReason`.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
