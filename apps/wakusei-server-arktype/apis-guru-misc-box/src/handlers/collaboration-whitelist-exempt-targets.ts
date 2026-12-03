import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'marker?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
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
    type({
      user: type({ id: type('string').describe('The ID of the user to exempt.') }).describe(
        'The user to exempt.',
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
  .input(type({ collaboration_whitelist_exempt_target_id: type('string') }))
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
  .input(type({ collaboration_whitelist_exempt_target_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
