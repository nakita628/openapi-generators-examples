import { os } from '@orpc/server'
import { SessionTokenCreateRequestSchema, SessionTokenCreateResponseSchema } from '../components'

export const postSessionTokenCreate = os
  .route({
    method: 'POST',
    path: '/session/token/create',
    tags: ['plaid'],
    summary: 'Create a Link token for Layer',
    description:
      '`/session/token/create` is used to create a Link token for Layer. The returned Link token is used as a parameter when initializing the Link SDK. For more details, see the [Link flow overview](https://plaid.com/docs/link/#link-flow-overview).',
  })
  .input(SessionTokenCreateRequestSchema)
  .output(SessionTokenCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
