import { os } from '@orpc/server'
import { type } from 'arktype'

export const getBlockTypeOauthAuthorize = os
  .route({ method: 'GET', path: '/{blockType}/oauth/authorize' })
  .input(
    type({
      blockType: type('string'),
      'clientId?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'state?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
