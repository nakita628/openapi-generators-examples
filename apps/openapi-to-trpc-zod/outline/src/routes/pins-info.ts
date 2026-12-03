import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PinSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const pinsInfoRouter = t.router({
  postPinsInfo: t.procedure
    .input(
      z.object({
        documentId: z.uuid().meta({ description: 'Identifier for the pinned document.' }),
        collectionId: z
          .uuid()
          .nullable()
          .meta({
            description: 'Identifier for the collection. Omit to retrieve the home screen pin.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: PinSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
