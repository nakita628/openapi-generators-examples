import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterSchema, ListImagesResponseSchema } from '../components'

export const postListImages = os
  .route({
    method: 'POST',
    path: '/ListImages',
    description:
      'Returns the list of images that you have access to. Newly created images can take up to two minutes to appear in the ListImages API Results.',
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
            'The owner defines which images you want to list. By default, this request will only show images owned by your account. You can use this field to specify if you want to view images owned by yourself, by Amazon, or those images that have been shared with you by other customers.',
          ),
        ),
      ),
      filters: v.optional(
        v.pipe(
          v.pipe(v.array(FilterSchema), v.minLength(1), v.maxLength(10)),
          v.description(
            '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>osVersion</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
          ),
        ),
      ),
      byName: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Requests a list of images with a specific recipe name.'),
        ),
      ),
      includeDeprecated: v.optional(
        v.pipe(v.boolean(), v.description('Includes deprecated images in the response list.')),
      ),
    }),
  )
  .output(ListImagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
