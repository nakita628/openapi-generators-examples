import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DocumentSchema, PaginationSchema, PolicySchema, StarSchema } from '../components'

const t = initTRPC.create()

export const starsListRouter = t.router({
  postStarsList: t.procedure
    .input(PaginationSchema)
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({ stars: v.array(StarSchema), documents: v.array(DocumentSchema) }),
          ),
          pagination: PaginationSchema,
          policies: v.array(PolicySchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
