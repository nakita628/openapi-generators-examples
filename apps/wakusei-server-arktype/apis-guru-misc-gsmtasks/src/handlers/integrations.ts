import { os } from '@orpc/server'
import { type } from 'arktype'

export const postIntegrations = os
  .route({ method: 'POST', path: '/integrations/', tags: ['integrations'], successStatus: 201 })
  .input(
    type({
      'format?': type("'json' | 'xlsx'"),
      account: type('string.url'),
      id: type('string.uuid'),
      name: type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'notes?': type('string'),
      user: type('string.url'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
