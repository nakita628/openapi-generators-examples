import { os } from '@orpc/server'
import { UserCreateRequestSchema, UserCreateResponseSchema } from '../components'

export const postUserCreate = os
  .route({
    method: 'POST',
    path: '/user/create',
    tags: ['plaid'],
    summary: 'Create user',
    description:
      "This endpoint should be called for each of your end users before they begin a Plaid income flow. This provides you a single token to access all income data associated with the user. You should only create one per end user.\n\nIf you call the endpoint multiple times with the same `client_user_id`, the first creation call will succeed and the rest will fail with an error message indicating that the user has been created for the given `client_user_id`.\n\nEnsure that you store the `user_token` along with your user's identifier in your database, as it is not possible to retrieve a previously created `user_token`.",
  })
  .input(UserCreateRequestSchema)
  .output(UserCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
