import { os } from '@orpc/server'
import { type } from 'arktype'

export const getProvidersJson = os
  .route({
    method: 'GET',
    path: '/providers.json',
    tags: ['APIs'],
    summary: 'List all providers',
    description: 'List all the providers in the directory\n',
  })
  .output(
    type({
      'data?': type(
        type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
      ).and(type('unknown[] >= 1')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
