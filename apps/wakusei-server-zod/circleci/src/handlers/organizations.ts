import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GetUsageExportJobStatusSchema,
  GroupSchema,
  GroupsSchema,
  UsageExportJobSchema,
} from '../components'

export const getOrganizationsOrgIdGroups = os
  .route({
    method: 'GET',
    path: '/organizations/{org_id}/groups',
    tags: ['Groups'],
    summary: 'Groups in an organization',
    description:
      '**CircleCI Server:** Use this endpoint to get the ID of a security group (a GitHub Enterprise team) for a context restriction. Pass the returned `id` as `restriction_value`, with `restriction_type` set to `group`, to [Create context restriction](https://circleci.com/docs/api/v2/index.html#tag/Context/operation/createContextRestriction).\n\nGet all the groups in an organization.',
    successDescription:
      'Successfully get all the groups in an organization. Results are paginated.',
  })
  .input(
    z.object({
      org_id: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'page-token': z.string().exactOptional(),
    }),
  )
  .output(GroupsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrgIdGroups = os
  .route({
    method: 'POST',
    path: '/organizations/{org_id}/groups',
    tags: ['Groups'],
    summary: 'Create Groups',
    description:
      '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nCreate a new group under the organization. Currently only supported for standalone organizations.',
    successStatus: 201,
    successDescription: 'Successful creation of a group.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrgIdGroupsGroupId = os
  .route({
    method: 'GET',
    path: '/organizations/{org_id}/groups/{group_id}',
    tags: ['Groups'],
    summary: 'A group in an organization',
    description:
      '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nGet details for a group in an organization. Currently only supported for standalone organizations.',
    successDescription: 'Successfully gets a group. Members not included.',
  })
  .input(z.object({ org_id: z.string(), group_id: z.uuid() }))
  .output(GroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsOrgIdGroupsGroupId = os
  .route({
    method: 'DELETE',
    path: '/organizations/{org_id}/groups/{group_id}',
    tags: ['Groups'],
    summary: 'Delete a group',
    description:
      '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nDelete a group in an organization. This will remove all members from the group as well, and the subsequent role grants tied to the group. Currently only supported for standalone organizations.',
    successDescription: 'Successful deletion of a group.',
  })
  .input(z.object({ org_id: z.string(), group_id: z.uuid() }))
  .output(z.strictObject({ message: z.string().default('Group deleted.').exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrgIdUsageExportJob = os
  .route({
    method: 'POST',
    path: '/organizations/{org_id}/usage_export_job',
    tags: ['Usage'],
    summary: 'Create a usage export',
    description:
      '**CircleCI Server:** This endpoint is not available on CircleCI Server. On Server 4.8 and later, requests return a 500 error.\n\nSubmits a request to create a usage export for an organization.',
    successStatus: 201,
    successDescription: 'Usage export created successfully',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrgIdUsageExportJobUsageExportJobId = os
  .route({
    method: 'GET',
    path: '/organizations/{org_id}/usage_export_job/{usage_export_job_id}',
    tags: ['Usage'],
    summary: 'Get a usage export',
    description:
      '**CircleCI Server:** This endpoint is not available on CircleCI Server. On Server 4.8 and later, requests return a 500 error.\n\nGets a usage export for an organization.',
    successDescription: 'Usage export fetched successfully',
  })
  .input(z.object({ org_id: z.string(), usage_export_job_id: z.uuid() }))
  .output(GetUsageExportJobStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
