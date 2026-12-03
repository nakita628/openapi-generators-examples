import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PinSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const pinsCreateRouter = t.router({
  postPinsCreate: t.procedure
    .input(
      z.object({
        documentId: z
          .string()
          .meta({
            description:
              'Identifier for the document to pin. Either the UUID or the urlId is acceptable.',
          }),
        collectionId: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Identifier for the collection to pin the document to. Omit to pin to the home screen.',
          })
          .exactOptional(),
        index: z
          .string()
          .meta({ description: 'An optional fractional index to control the position of the pin.' })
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
