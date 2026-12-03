import { os } from '@orpc/server'
import { type } from 'arktype'

export const postSessions = os
  .route({
    method: 'POST',
    path: '/sessions/',
    tags: ['Session Management'],
    summary: 'Update Order Configuration',
    description:
      'Updates the Order Configuration. You should use this route every time you edit a configuration value',
  })
  .input(
    type({
      public: type({
        customSessionKeys: type({
          value: type('string').describe('Order Configuration criteria'),
        }).describe('Contains every schema criteria. This is a serialized JSON object'),
      }).describe('Object to register session criteria'),
    }).describe(''),
  )
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
