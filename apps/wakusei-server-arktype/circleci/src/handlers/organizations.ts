import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      org_id: type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page-token?': type('string'),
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
    type({
      org_id: type('string'),
      name: type('string').describe('Name of the group'),
      'description?': type('string').describe('Description to describe the group'),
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
  .input(type({ org_id: type('string'), group_id: type('string.uuid') }))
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
  .input(type({ org_id: type('string'), group_id: type('string.uuid') }))
  .output(type({ 'message?': 'string', '+': 'reject' }))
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
    type({
      org_id: type('string'),
      start: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The start date & time (inclusive) of the range from which data will be pulled. Must be no more than one year ago.',
      ),
      end: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The end date & time (inclusive) of the range from which data will be pulled. Must be no more than 31 days after `start`.',
      ),
      'shared_org_ids?': type(
        type('string.uuid').describe(
          'Additional shared org IDs to to include data for in the generated usage export.',
        ),
      ).array(),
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
  .input(type({ org_id: type('string'), usage_export_job_id: type('string.uuid') }))
  .output(GetUsageExportJobStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
