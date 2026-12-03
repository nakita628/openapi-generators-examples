import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        parent: z.string().exactOptional(),
        member: z.string().exactOptional(),
        resource_subtype: z.literal('project_membership').exactOptional(),
        limit: z.int().min(1).max(100).exactOptional(),
        offset: z.string().exactOptional(),
        opt_fields: z.array(z.enum(['offset', 'path', 'uri'])).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(MembershipCompactSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMemberships: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        data: CreateMembershipRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: MembershipResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembershipsMembershipGid: t.procedure
    .input(z.object({ membership_gid: z.string(), opt_pretty: z.boolean().exactOptional() }))
    .output(z.object({ data: MembershipResponseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembershipsMembershipGid: t.procedure
    .input(
      z.object({
        membership_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        data: MembershipRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: MembershipResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembershipsMembershipGid: t.procedure
    .input(z.object({ membership_gid: z.string(), opt_pretty: z.boolean().exactOptional() }))
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
