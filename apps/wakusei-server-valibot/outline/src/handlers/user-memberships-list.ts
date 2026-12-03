import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        data: v.partial(
          v.object({ memberships: v.array(MembershipSchema), documents: v.array(DocumentSchema) }),
        ),
        pagination: PaginationSchema,
        policies: v.array(PolicySchema),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
