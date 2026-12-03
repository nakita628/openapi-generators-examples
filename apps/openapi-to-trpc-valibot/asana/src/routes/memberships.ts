import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateMembershipRequestSchema,
  EmptyResponseSchema,
  MembershipCompactSchema,
  MembershipRequestSchema,
  MembershipResponseSchema,
  NextPageSchema,
} from '../components'

const t = initTRPC.create()

export const membershipsRouter = t.router({
  getMemberships: t.procedure
    .input(
      v.partial(
        v.object({
          opt_pretty: v.boolean(),
          parent: v.string(),
          member: v.string(),
          resource_subtype: v.literal('project_membership'),
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          offset: v.string(),
          opt_fields: v.array(v.picklist(['offset', 'path', 'uri'])),
        }),
      ),
    )
    .output(
      v.partial(v.object({ data: v.array(MembershipCompactSchema), next_page: NextPageSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMemberships: t.procedure
    .input(v.partial(v.object({ opt_pretty: v.boolean(), data: CreateMembershipRequestSchema })))
    .output(v.partial(v.object({ data: MembershipResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembershipsMembershipGid: t.procedure
    .input(v.object({ membership_gid: v.string(), opt_pretty: v.optional(v.boolean()) }))
    .output(v.partial(v.object({ data: MembershipResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembershipsMembershipGid: t.procedure
    .input(
      v.object({
        membership_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        data: v.optional(MembershipRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: MembershipResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembershipsMembershipGid: t.procedure
    .input(v.object({ membership_gid: v.string(), opt_pretty: v.optional(v.boolean()) }))
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
