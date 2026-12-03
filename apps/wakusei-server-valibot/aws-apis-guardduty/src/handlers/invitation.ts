import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      accountIds: v.pipe(
        v.pipe(v.array(AccountIdSchema), v.minLength(1), v.maxLength(50)),
        v.description(
          'A list of account IDs of the Amazon Web Services accounts that sent invitations to the current member account that you want to decline invitations from.',
        ),
      ),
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
    v.object({
      accountIds: v.pipe(
        v.pipe(v.array(AccountIdSchema), v.minLength(1), v.maxLength(50)),
        v.description(
          'A list of account IDs of the Amazon Web Services accounts that sent invitations to the current member account that you want to delete invitations from.',
        ),
      ),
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
    v.object({
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
      ),
      nextToken: v.optional(v.string()),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListInvitationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
