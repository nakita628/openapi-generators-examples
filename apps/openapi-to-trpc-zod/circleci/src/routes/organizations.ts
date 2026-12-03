import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GetUsageExportJobStatusSchema,
  GroupSchema,
  GroupsSchema,
  UsageExportJobSchema,
} from '../components'

const t = initTRPC.create()

export const organizationsRouter = t.router({
  getOrganizationsOrgIdGroups: t.procedure
    .input(
      z.object({
        org_id: z.string(),
        limit: z.int().exactOptional(),
        'page-token': z.string().exactOptional(),
      }),
    )
    .output(GroupsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrgIdGroups: t.procedure
    .input(
      z.object({
        org_id: z.string(),
        name: z.string().meta({ description: 'Name of the group' }),
        description: z
          .string()
          .meta({ description: 'Description to describe the group' })
          .exactOptional(),
      }),
    )
    .output(GroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrgIdGroupsGroupId: t.procedure
    .input(z.object({ org_id: z.string(), group_id: z.uuid() }))
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationsOrgIdGroupsGroupId: t.procedure
    .input(z.object({ org_id: z.string(), group_id: z.uuid() }))
    .output(z.strictObject({ message: z.string().default('Group deleted.').exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationsOrgIdUsageExportJob: t.procedure
    .input(
      z.object({
        org_id: z.string(),
        start: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The start date & time (inclusive) of the range from which data will be pulled. Must be no more than one year ago.',
          }),
        end: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The end date & time (inclusive) of the range from which data will be pulled. Must be no more than 31 days after `start`.',
          }),
        shared_org_ids: z
          .array(
            z
              .uuid()
              .meta({
                description:
                  'Additional shared org IDs to to include data for in the generated usage export.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(UsageExportJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationsOrgIdUsageExportJobUsageExportJobId: t.procedure
    .input(z.object({ org_id: z.string(), usage_export_job_id: z.uuid() }))
    .output(GetUsageExportJobStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
