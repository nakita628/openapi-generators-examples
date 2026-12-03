import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the membership.' }),
      index: z
        .string()
        .meta({ description: 'The fractional index to move the document to in the sidebar.' }),
    }),
  )
  .output(
    z.object({
      data: MembershipSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
