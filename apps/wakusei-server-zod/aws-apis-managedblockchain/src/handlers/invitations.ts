import { os } from '@orpc/server'
import * as z from 'zod'
import { ListInvitationsOutputSchema, RejectInvitationOutputSchema } from '../components'

export const getInvitations = os
  .route({
    method: 'GET',
    path: '/invitations',
    description:
      '<p>Returns a list of all invitations for the current Amazon Web Services account.</p> <p>Applies only to Hyperledger Fabric.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      nextToken: z.string().max(128).exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListInvitationsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInvitationsInvitationId = os
  .route({
    method: 'DELETE',
    path: '/invitations/{invitationId}',
    description:
      '<p>Rejects an invitation to join a network. This action can be called by a principal in an Amazon Web Services account that has received an invitation to create a member and join a network.</p> <p>Applies only to Hyperledger Fabric.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ invitationId: z.string().min(1).max(32) }))
  .output(RejectInvitationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
