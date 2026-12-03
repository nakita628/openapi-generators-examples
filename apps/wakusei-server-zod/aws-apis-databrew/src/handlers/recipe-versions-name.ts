import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      nextToken: z.string().min(1).max(2000).exactOptional(),
      name: z.string().min(1).max(255),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListRecipeVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
