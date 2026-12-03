import { os } from '@orpc/server'
import { ApiKeyResponseSchema } from '../components'

export const postDevFetchApiKey = os
  .route({
    method: 'POST',
    path: '/dev_fetch_api_key',
    tags: ['authentication'],
    summary: 'Fetch an API key (development only)',
    description:
      'For easy testing of mobile apps and other clients and against Zulip\ndevelopment servers, we support fetching a Zulip API key for any user\non the development server without authentication (so that they can\nimplement analogues of the one-click login process available for Zulip\ndevelopment servers on the web).\n\n!!! warn ""\n\n    **Note:** This endpoint is only available on Zulip development\n    servers; for obvious security reasons it will always return an error\n    in a Zulip production server.\n',
    successDescription: 'Success.',
  })
  .output(ApiKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
