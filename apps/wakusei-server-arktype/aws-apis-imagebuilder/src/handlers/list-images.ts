import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'owner?': type("'Self' | 'Shared' | 'Amazon' | 'ThirdParty'").describe(
        'The owner defines which images you want to list. By default, this request will only show images owned by your account. You can use this field to specify if you want to view images owned by yourself, by Amazon, or those images that have been shared with you by other customers.',
      ),
      'filters?': type(type(FilterSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe(
          '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>osVersion</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
        ),
      'byName?': type('boolean').describe('Requests a list of images with a specific recipe name.'),
      'includeDeprecated?': type('boolean').describe(
        'Includes deprecated images in the response list.',
      ),
    }),
  )
  .output(ListImagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
