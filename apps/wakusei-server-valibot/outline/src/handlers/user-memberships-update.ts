import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the membership.'),
      ),
      index: v.pipe(
        v.string(),
        v.description('The fractional index to move the document to in the sidebar.'),
      ),
    }),
  )
  .output(v.partial(v.object({ data: MembershipSchema, policies: v.array(PolicySchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
