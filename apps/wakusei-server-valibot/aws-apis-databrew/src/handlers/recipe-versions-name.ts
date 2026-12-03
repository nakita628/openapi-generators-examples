import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      nextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000))),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListRecipeVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
