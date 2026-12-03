import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ApplicationRequestSchema,
  ApplicationSchema,
  GroupMembershipCriteriaSchema,
  PagedListResponseSchema,
  TierListResponseSchema,
  TierSchema,
} from '../components'

const t = initTRPC.create()

export const groupsRouter = t.router({
  getGroupsApplications: t.procedure
    .input(
      v.object({
        size: v.optional(v.number(), 10),
        cursor: v.optional(v.string()),
        start_time: v.optional(v.number()),
        end_time: v.optional(v.number()),
      }),
    )
    .output(PagedListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsApplications: t.procedure
    .input(ApplicationRequestSchema)
    .output(ApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsApplicationsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsApplicationsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGroupsApplicationsIdTiers: t.procedure
    .input(v.object({ id: v.string() }))
    .output(TierListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsApplicationsIdTiers: t.procedure
    .input(
      v.object({
        id: v.string(),
        group_membership_criteria: v.optional(v.array(GroupMembershipCriteriaSchema)),
        name: v.optional(v.string()),
      }),
    )
    .output(TierSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsApplicationsIdTiersTierId: t.procedure
    .input(v.object({ id: v.string(), 'tier-id': v.string() }))
    .output(TierSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsApplicationsIdTiersTierId: t.procedure
    .input(v.object({ id: v.string(), 'tier-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsTiersTierId: t.procedure
    .input(v.object({ 'tier-id': v.string() }))
    .output(TierSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
