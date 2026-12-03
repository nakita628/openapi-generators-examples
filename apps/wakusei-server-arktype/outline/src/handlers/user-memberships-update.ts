import { os } from '@orpc/server'
import { type } from 'arktype'
import { MembershipSchema, PolicySchema } from '../components'

export const postUserMembershipsUpdate = os
  .route({
    method: 'POST',
    path: '/userMemberships.update',
    tags: ['UserMemberships'],
    summary: 'Update a document membership',
    description:
      "Update the authenticated user's membership of a shared document, used to reorder documents in the sidebar.",
  })
  .input(
    type({
      id: type('string.uuid').describe('Unique identifier for the membership.'),
      index: type('string').describe(
        'The fractional index to move the document to in the sidebar.',
      ),
    }),
  )
  .output(type({ 'data?': MembershipSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
