import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, ListContainerRecipesResponseSchema } from '../components'

export const postListContainerRecipes = os
  .route({
    method: 'POST',
    path: '/ListContainerRecipes',
    description: 'Returns a list of container recipes.',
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
            'Returns container recipes belonging to the specified owner, that have been shared with you. You can omit this field to return container recipes belonging to your account.',
        })
        .exactOptional(),
      filters: z
        .array(FilterSchema)
        .min(1)
        .max(10)
        .meta({
          description:
            '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>containerType</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>parentImage</code> </p> </li> <li> <p> <code>platform</code> </p> </li> </ul>',
        })
        .exactOptional(),
    }),
  )
  .output(ListContainerRecipesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
