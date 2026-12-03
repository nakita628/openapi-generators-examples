import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DataAttributeSchema, PaginationSchema, SortingSchema } from '../components'

const t = initTRPC.create()

export const dataAttributesListRouter = t.router({
  postDataAttributesList: t.procedure
    .input(v.intersect([PaginationSchema, SortingSchema]))
    .output(
      v.partial(v.object({ data: v.array(DataAttributeSchema), pagination: PaginationSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
