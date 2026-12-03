import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DocumentSchema, MembershipSchema, PaginationSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const userMembershipsListRouter = t.router({
  postUserMembershipsList: t.procedure
    .input(PaginationSchema)
    .output(
      z.object({
        data: z
          .object({
            memberships: z.array(MembershipSchema).exactOptional(),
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
