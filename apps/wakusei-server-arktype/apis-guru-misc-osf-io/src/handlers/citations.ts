import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCitationsStyles = os
  .route({
    method: 'GET',
    path: '/citations/styles/',
    tags: ['Citations'],
    summary: 'List all citation styles',
    description:
      '\nA paginated list of all standard citation styles available for rendering citations.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of 10 citation styles. Each resource in the array is a separate citation syle and contains the full representation of the citation style object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nThis request should never return an error.\n#### Filtering\nYou can optionally request that the response only include citation styles that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/citations/styles/?filter[title]=open.\n\nCitation styles may be filtered by their `id`, `title`, `short-title`, and `summary`.\n#### Errors\nThis request should never return an error.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCitationsStylesStyleId = os
  .route({
    method: 'GET',
    path: '/citations/styles/{style_id}/',
    tags: ['Citations'],
    summary: 'Retrieve a citation style',
    description:
      'Retrieves the details of a citation style.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested citation style, if the request is successful.\n#### Errors\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
  })
  .input(type({ style_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
