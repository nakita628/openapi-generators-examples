import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      cursor: v.optional(v.string()),
      start_time: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      end_time: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsApplicationsIdTiers = os
  .route({
    method: 'GET',
    path: '/groups/applications/{id}/tiers',
    tags: ['Applications'],
    summary: 'List tiers of an application',
    description: 'List tiers of an application',
  })
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      group_membership_criteria: v.optional(v.array(GroupMembershipCriteriaSchema)),
      name: v.optional(v.string()),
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
  .input(v.object({ id: v.string(), 'tier-id': v.string() }))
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
  .input(v.object({ id: v.string(), 'tier-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGroupsTiersTierId = os
  .route({
    method: 'GET',
    path: '/groups/tiers/{tier-id}',
    tags: ['Applications'],
    summary: 'Show tier details',
    description: 'Show tier details',
  })
  .input(v.object({ 'tier-id': v.string() }))
  .output(TierSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
