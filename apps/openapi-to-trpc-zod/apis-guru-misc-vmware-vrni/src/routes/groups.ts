import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        size: z.number().default(10).exactOptional(),
        cursor: z.string().exactOptional(),
        start_time: z.number().exactOptional(),
        end_time: z.number().exactOptional(),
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
    .input(z.object({ id: z.string() }))
    .output(ApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsApplicationsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGroupsApplicationsIdTiers: t.procedure
    .input(z.object({ id: z.string() }))
    .output(TierListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupsApplicationsIdTiers: t.procedure
    .input(
      z.object({
        id: z.string(),
        group_membership_criteria: z.array(GroupMembershipCriteriaSchema).exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(TierSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsApplicationsIdTiersTierId: t.procedure
    .input(z.object({ id: z.string(), 'tier-id': z.string() }))
    .output(TierSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupsApplicationsIdTiersTierId: t.procedure
    .input(z.object({ id: z.string(), 'tier-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupsTiersTierId: t.procedure
    .input(z.object({ 'tier-id': z.string() }))
    .output(TierSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
