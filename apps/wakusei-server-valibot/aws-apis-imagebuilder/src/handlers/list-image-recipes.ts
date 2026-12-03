import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterSchema, ListImageRecipesResponseSchema } from '../components'

export const postListImageRecipes = os
  .route({
    method: 'POST',
    path: '/ListImageRecipes',
    description: 'Returns a list of image recipes.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      owner: v.optional(
        v.pipe(
          v.picklist(['Self', 'Shared', 'Amazon', 'ThirdParty']),
          v.description(
            'The owner defines which image recipes you want to list. By default, this request will only show image recipes owned by your account. You can use this field to specify if you want to view image recipes owned by yourself, by Amazon, or those image recipes that have been shared with you by other customers.',
          ),
        ),
      ),
      filters: v.optional(
        v.pipe(
          v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(10)),
          v.description(
            '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>parentImage</code> </p> </li> <li> <p> <code>platform</code> </p> </li> </ul>',
          ),
        ),
      ),
    }),
  )
  .output(ListImageRecipesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
