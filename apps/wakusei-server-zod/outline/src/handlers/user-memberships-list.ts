import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      data: z
        .object({
          memberships: z.array(MembershipSchema).exactOptional(),
          documents: z.array(DocumentSchema).exactOptional(),
        })
        .exactOptional(),
      pagination: PaginationSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
