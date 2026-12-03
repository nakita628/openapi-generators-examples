import { os } from '@orpc/server'
import { type } from 'arktype'
import { NextPageSchema, ReactionCompactSchema } from '../components'

export const getReactions = os
  .route({
    method: 'GET',
    path: '/reactions',
    tags: ['Reactions'],
    summary: 'Get reactions with an emoji base on an object.',
    description: 'Returns the reactions with a specified emoji base character on the object.',
    successDescription: "Successfully retrieved the specified object's reactions.",
  })
  .input(
    type({
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string'),
      target: type('string'),
      emoji_base: type('string'),
    }),
  )
  .output(type({ 'data?': type(ReactionCompactSchema).array(), 'next_page?': NextPageSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
