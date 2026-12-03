import { os } from '@orpc/server'
import { type } from 'arktype'
import { ApiKeySchema } from '../components'

export const postApiKeysCreate = os
  .route({
    method: 'POST',
    path: '/apiKeys.create',
    tags: ['ApiKeys'],
    summary: 'Create an API key',
    description:
      'Create a new personal API key for the authenticated user. The full key `value` is only returned in this response and cannot be retrieved again, so it should be stored securely.',
  })
  .input(
    type({
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('A name to identify the API key.'),
      'expiresAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('An optional date and time when the key should expire.'),
      'scope?': type('string[]').describe(
        'An optional list of scopes to restrict which endpoints the key can access.',
      ),
    }),
  )
  .output(type({ 'data?': ApiKeySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
