import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaginationSchema, PinSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const pinsListRouter = t.router({
  postPinsList: t.procedure
    .input(
      z.intersection(
        PaginationSchema,
        z.object({
          collectionId: z
            .uuid()
            .nullable()
            .meta({
              description: 'The collection to list pins for. Omit to list home screen pins.',
            })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(PinSchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
