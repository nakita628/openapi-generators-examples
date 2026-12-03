import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CollaborationAllowlistExemptTargetSchema,
  CollaborationAllowlistExemptTargetsSchema,
} from '../components'

export const getCollaborationWhitelistExemptTargets = os
  .route({
    method: 'GET',
    path: '/collaboration_whitelist_exempt_targets',
    tags: ['Domain restrictions (User exemptions)'],
    summary: 'List users exempt from collaboration domain restrictions',
    description:
      'Returns a list of users who have been exempt from the collaboration\ndomain restrictions.',
    successDescription: 'Returns a collection of user exemptions.',
  })
  .input(
    v.object({
      marker: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
    }),
  )
  .output(CollaborationAllowlistExemptTargetsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCollaborationWhitelistExemptTargets = os
  .route({
    method: 'POST',
    path: '/collaboration_whitelist_exempt_targets',
    tags: ['Domain restrictions (User exemptions)'],
    summary: 'Create user exemption from collaboration domain restrictions',
    description:
      'Exempts a user from the restrictions set out by the allowed list of domains\nfor collaborations.',
    successDescription: 'Returns a new exemption entry.',
  })
  .input(
    v.object({
      user: v.pipe(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('The ID of the user to exempt.'),
            v.metadata({ examples: ['23522323'] }),
          ),
        }),
        v.description('The user to exempt.'),
      ),
    }),
  )
  .output(CollaborationAllowlistExemptTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetId = os
  .route({
    method: 'GET',
    path: '/collaboration_whitelist_exempt_targets/{collaboration_whitelist_exempt_target_id}',
    tags: ['Domain restrictions (User exemptions)'],
    summary: 'Get user exempt from collaboration domain restrictions',
    description: 'Returns a users who has been exempt from the collaboration\ndomain restrictions.',
    successDescription: "Returns the user's exempted from the list of collaboration domains.",
  })
  .input(v.object({ collaboration_whitelist_exempt_target_id: v.string() }))
  .output(CollaborationAllowlistExemptTargetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetId = os
  .route({
    method: 'DELETE',
    path: '/collaboration_whitelist_exempt_targets/{collaboration_whitelist_exempt_target_id}',
    tags: ['Domain restrictions (User exemptions)'],
    summary: 'Remove user from list of users exempt from domain restrictions',
    description:
      "Removes a user's exemption from the restrictions set out by the allowed list\nof domains for collaborations.",
    successStatus: 204,
    successDescription: 'A blank response is returned if the exemption was\nsuccessfully deleted.',
  })
  .input(v.object({ collaboration_whitelist_exempt_target_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
