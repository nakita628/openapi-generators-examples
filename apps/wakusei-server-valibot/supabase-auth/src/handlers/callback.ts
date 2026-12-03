import { os } from '@orpc/server'

export const getCallback = os
  .route({
    method: 'GET',
    path: '/callback',
    tags: ['oauth-client'],
    summary: 'Redirects OAuth flow errors to the frontend app.',
    description:
      'When an OAuth sign-in flow fails for any reason, the error message needs to be delivered to the frontend app requesting the flow. This callback delivers the errors as `error` and `error_description` query params. Usually this request is not called directly.\n',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCallback = os
  .route({
    method: 'POST',
    path: '/callback',
    tags: ['oauth-client'],
    summary: 'Redirects OAuth flow errors to the frontend app.',
    description:
      'When an OAuth sign-in flow fails for any reason, the error message needs to be delivered to the frontend app requesting the flow. This callback delivers the errors as `error` and `error_description` query params. Usually this request is not called directly.\n',
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
