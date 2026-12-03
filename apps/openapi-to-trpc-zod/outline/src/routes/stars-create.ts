import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PolicySchema, StarSchema } from '../components'

const t = initTRPC.create()

export const starsCreateRouter = t.router({
  postStarsCreate: t.procedure
    .input(
      z.object({
        documentId: z
          .string()
          .meta({
            description:
              'Identifier for the document to star. Either the UUID or the urlId is acceptable.',
          })
          .exactOptional(),
        collectionId: z.uuid().exactOptional(),
        index: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        data: StarSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
