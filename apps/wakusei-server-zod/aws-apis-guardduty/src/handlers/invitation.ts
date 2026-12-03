import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AccountIdSchema,
  DeclineInvitationsResponseSchema,
  DeleteInvitationsResponseSchema,
  GetInvitationsCountResponseSchema,
  ListInvitationsResponseSchema,
} from '../components'

export const postInvitationDecline = os
  .route({
    method: 'POST',
    path: '/invitation/decline',
    description:
      'Declines invitations sent to the current member account by Amazon Web Services accounts specified by their account IDs.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      accountIds: z
        .array(AccountIdSchema)
        .min(1)
        .max(50)
        .meta({
          description:
            'A list of account IDs of the Amazon Web Services accounts that sent invitations to the current member account that you want to decline invitations from.',
        }),
    }),
  )
  .output(DeclineInvitationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvitationDelete = os
  .route({
    method: 'POST',
    path: '/invitation/delete',
    description:
      'Deletes invitations sent to the current member account by Amazon Web Services accounts specified by their account IDs.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      accountIds: z
        .array(AccountIdSchema)
        .min(1)
        .max(50)
        .meta({
          description:
            'A list of account IDs of the Amazon Web Services accounts that sent invitations to the current member account that you want to delete invitations from.',
        }),
    }),
  )
  .output(DeleteInvitationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvitationCount = os
  .route({
    method: 'GET',
    path: '/invitation/count',
    description:
      'Returns the count of all GuardDuty membership invitations that were sent to the current member account except the currently accepted invitation.',
    successDescription: 'Success',
  })
  .output(GetInvitationsCountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInvitation = os
  .route({
    method: 'GET',
    path: '/invitation',
    description:
      'Lists all GuardDuty membership invitations that were sent to the current Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListInvitationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
