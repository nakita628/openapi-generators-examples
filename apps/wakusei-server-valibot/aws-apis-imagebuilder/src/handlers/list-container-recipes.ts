import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterSchema, ListContainerRecipesResponseSchema } from '../components'

export const postListContainerRecipes = os
  .route({
    method: 'POST',
    path: '/ListContainerRecipes',
    description: 'Returns a list of container recipes.',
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
            'Returns container recipes belonging to the specified owner, that have been shared with you. You can omit this field to return container recipes belonging to your account.',
          ),
        ),
      ),
      filters: v.optional(
        v.pipe(
          v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(10)),
          v.description(
            '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>containerType</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>parentImage</code> </p> </li> <li> <p> <code>platform</code> </p> </li> </ul>',
          ),
        ),
      ),
    }),
  )
  .output(ListContainerRecipesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
