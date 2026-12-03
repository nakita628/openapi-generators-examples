import { os } from '@orpc/server'
import { type } from 'arktype'

export const getMe = os
  .route({
    method: 'GET',
    path: '/me',
    tags: ['User'],
    summary: 'API Key Owner',
    description:
      'the `/me` Postman API endpoint lets you access information about the authenticated user. You can retrieve the authenticated user\'s username, full name, e-mail address, and any other available information.\n\n> Requires <a href="#authentication">API Key</a> as `X-Api-Key` request header or `apikey` URL query parameter.',
    successDescription: 'Valid Response',
  })
  .output(
    type({
      'operations?': type(
        type({ 'limit?': 'number', 'name?': 'string', 'overage?': 'number', 'usage?': 'number' }),
      ).array(),
      'user?': type({
        'avatar?': 'string',
        'email?': 'string',
        'fullName?': 'string',
        'id?': 'string',
        'isPublic?': 'boolean',
        'username?': 'string',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
