import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ApplicationRequestSchema,
  ApplicationSchema,
  GroupMembershipCriteriaSchema,
  PagedListResponseSchema,
  TierListResponseSchema,
  TierSchema,
} from '../components'

export const getGroupsApplications = os
  .route({
    method: 'GET',
    path: '/groups/applications',
    tags: ['Applications'],
    summary: 'List applications',
    description: 'List applications',
  })
  .input(
    z.object({
      size: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(10)
        .exactOptional(),
      cursor: z.string().exactOptional(),
      start_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      end_time: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
    }),
  )
  .output(PagedListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupsApplications = os
  .route({
    method: 'POST',
    path: '/groups/applications',
    tags: ['Applications'],
    summary: 'Create an application',
    description:
      'Application is a group of tiers. A tier is a group of virtual machines based on membership criteria. Tiers are bound to single\napplication. An application name is unique and should not conflict with another application name.',
    successStatus: 201,
  })
  .input(ApplicationRequestSchema)
  .output(ApplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsApplicationsId = os
  .route({
    method: 'GET',
    path: '/groups/applications/{id}',
    tags: ['Applications'],
    summary: 'Show application details',
    description: 'Show application details',
  })
  .input(z.object({ id: z.string() }))
  .output(ApplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGroupsApplicationsId = os
  .route({
    method: 'DELETE',
    path: '/groups/applications/{id}',
    tags: ['Applications'],
    summary: 'Delete an application',
    description:
      'Deleting an application deletes all the tiers of the application along with the application',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsApplicationsIdTiers = os
  .route({
    method: 'GET',
    path: '/groups/applications/{id}/tiers',
    tags: ['Applications'],
    summary: 'List tiers of an application',
    description: 'List tiers of an application',
  })
  .input(z.object({ id: z.string() }))
  .output(TierListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGroupsApplicationsIdTiers = os
  .route({
    method: 'POST',
    path: '/groups/applications/{id}/tiers',
    tags: ['Applications'],
    summary: 'Create tier in application',
    description:
      'Create a tier of an application by with specified membership criteria. The membership criteria id defined in terms of\nvirtual machines or ip addresses/subnet. Please refer to API Guide on how to construct membership criteria.',
    successStatus: 201,
  })
  .input(
    z.object({
      id: z.string(),
      group_membership_criteria: z.array(GroupMembershipCriteriaSchema).exactOptional(),
      name: z.string().exactOptional(),
    }),
  )
  .output(TierSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsApplicationsIdTiersTierId = os
  .route({
    method: 'GET',
    path: '/groups/applications/{id}/tiers/{tier-id}',
    tags: ['Applications'],
    summary: 'Show tier details',
    description: 'Show tier details',
  })
  .input(z.object({ id: z.string(), 'tier-id': z.string() }))
  .output(TierSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGroupsApplicationsIdTiersTierId = os
  .route({
    method: 'DELETE',
    path: '/groups/applications/{id}/tiers/{tier-id}',
    tags: ['Applications'],
    summary: 'Delete tier',
    description: 'Delete tier of an application',
    successStatus: 204,
  })
  .input(z.object({ id: z.string(), 'tier-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsTiersTierId = os
  .route({
    method: 'GET',
    path: '/groups/tiers/{tier-id}',
    tags: ['Applications'],
    summary: 'Show tier details',
    description: 'Show tier details',
  })
  .input(z.object({ 'tier-id': z.string() }))
  .output(TierSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
