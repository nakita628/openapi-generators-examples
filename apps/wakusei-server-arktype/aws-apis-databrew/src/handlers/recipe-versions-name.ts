import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListRecipeVersionsResponseSchema } from '../components'

export const getRecipeVersionsName = os
  .route({
    method: 'GET',
    path: '/recipeVersions#name',
    description:
      'Lists the versions of a particular DataBrew recipe, except for <code>LATEST_WORKING</code>.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListRecipeVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
