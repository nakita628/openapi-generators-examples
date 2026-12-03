import { os } from '@orpc/server'
import { type } from 'arktype'
import { DocumentSchema, MembershipSchema, PaginationSchema, PolicySchema } from '../components'

export const postUserMembershipsList = os
  .route({
    method: 'POST',
    path: '/userMemberships.list',
    tags: ['UserMemberships'],
    summary: 'List document memberships',
    description:
      'List the documents that have been shared directly with the authenticated user, along with the associated membership records.',
  })
  .input(PaginationSchema)
  .output(
    type({
      'data?': type({
        'memberships?': type(MembershipSchema).array(),
        'documents?': type(DocumentSchema).array(),
      }),
      'pagination?': PaginationSchema,
      'policies?': type(PolicySchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
