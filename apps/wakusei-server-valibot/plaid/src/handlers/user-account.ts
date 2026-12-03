import { os } from '@orpc/server'
import {
  UserAccountSessionEventSendRequestSchema,
  UserAccountSessionEventSendResponseSchema,
  UserAccountSessionGetRequestSchema,
  UserAccountSessionGetResponseSchema,
} from '../components'

export const postUserAccountSessionGet = os
  .route({
    method: 'POST',
    path: '/user_account/session/get',
    tags: ['plaid'],
    summary: 'Retrieve User Account',
    description:
      'This endpoint returns user permissioned account data, including identity and Item access tokens, for use with [Plaid Layer](https://plaid.com/docs/layer). Note that end users are permitted to edit the prefilled identity data in the Link flow before sharing it with you; you should treat any identity data returned by this endpoint as user-submitted, unverified data. For a verification layer, you can add [Identity Verification](https://plaid.com/docs/identity-verification/) to your flow, or check the submitted identity data against bank account data from linked accounts using [Identity Match](https://plaid.com/docs/identity/#identity-match).',
    successDescription: 'success',
  })
  .input(UserAccountSessionGetRequestSchema)
  .output(UserAccountSessionGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserAccountSessionEventSend = os
  .route({
    method: 'POST',
    path: '/user_account/session/event/send',
    tags: ['plaid'],
    summary: 'Send User Account Session Event',
    description:
      'This endpoint allows sending client-specific events related to Layer sessions for analytics and tracking purposes.',
    successDescription: 'success',
  })
  .input(UserAccountSessionEventSendRequestSchema)
  .output(UserAccountSessionEventSendResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
