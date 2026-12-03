import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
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
    z.object({
      user: z
        .object({
          id: z
            .string()
            .meta({ description: 'The ID of the user to exempt.', examples: ['23522323'] }),
        })
        .meta({ description: 'The user to exempt.' }),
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
  .input(z.object({ collaboration_whitelist_exempt_target_id: z.string() }))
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
  .input(z.object({ collaboration_whitelist_exempt_target_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
