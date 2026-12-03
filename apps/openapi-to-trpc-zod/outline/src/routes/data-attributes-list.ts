import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DataAttributeSchema, PaginationSchema, SortingSchema } from '../components'

const t = initTRPC.create()

export const dataAttributesListRouter = t.router({
  postDataAttributesList: t.procedure
    .input(z.intersection(PaginationSchema, SortingSchema))
    .output(
      z.object({
        data: z.array(DataAttributeSchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
