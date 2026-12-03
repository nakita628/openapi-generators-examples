import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, ListImageRecipesResponseSchema } from '../components'

export const postListImageRecipes = os
  .route({
    method: 'POST',
    path: '/ListImageRecipes',
    description: 'Returns a list of image recipes.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      owner: z
        .enum(['Self', 'Shared', 'Amazon', 'ThirdParty'])
        .meta({
          description:
            'The owner defines which image recipes you want to list. By default, this request will only show image recipes owned by your account. You can use this field to specify if you want to view image recipes owned by yourself, by Amazon, or those image recipes that have been shared with you by other customers.',
        })
        .exactOptional(),
      filters: z
        .array(FilterSchema)
        .min(1)
        .max(10)
        .meta({
          description:
            '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>parentImage</code> </p> </li> <li> <p> <code>platform</code> </p> </li> </ul>',
        })
        .exactOptional(),
    }),
  )
  .output(ListImageRecipesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
