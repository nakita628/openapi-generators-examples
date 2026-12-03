import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DocumentSchema, MembershipSchema, PaginationSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const userMembershipsListRouter = t.router({
  postUserMembershipsList: t.procedure
    .input(PaginationSchema)
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              memberships: v.array(MembershipSchema),
              documents: v.array(DocumentSchema),
            }),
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
