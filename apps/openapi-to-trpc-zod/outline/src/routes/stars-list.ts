import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DocumentSchema, PaginationSchema, PolicySchema, StarSchema } from '../components'

const t = initTRPC.create()

export const starsListRouter = t.router({
  postStarsList: t.procedure
    .input(PaginationSchema)
    .output(
      z.object({
        data: z
          .object({
            stars: z.array(StarSchema).exactOptional(),
            documents: z.array(DocumentSchema).exactOptional(),
          })
          .exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
