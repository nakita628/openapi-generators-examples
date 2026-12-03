import { os } from '@orpc/server'
import { type } from 'arktype'

export const getTaxonomies = os
  .route({
    method: 'GET',
    path: '/taxonomies/',
    tags: ['Taxonomies'],
    summary: 'List all taxonomies',
    description:
      "\nA paginated list of all [bepress disciplines taxonomies](https://www.bepress.com/wp-content/uploads/2016/12/Digital-Commons-Disciplines-taxonomy-2017-01.pdf).\nNote: this API endpoint is under active development, and is subject to change in the future.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\n\nThe `data` key contains an array of up to 10 taxonomies. Each resource in the array is a separate taxonomy object.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nThis request should never return an error.\n#### Filtering\nYou can optionally request that the response only include taxonomies that match your filters by utilizing the `filter` query parameter, e.g. https://api.osf.io/v2/taxonomies/?filter['id']='{taxonomy_id}'.\n\nTaxonomies may be filtered by their `id`, `parents`, and `text`.",
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTaxonomiesTaxonomyId = os
  .route({
    method: 'GET',
    path: '/taxonomies/{taxonomy_id}/',
    tags: ['Taxonomies'],
    summary: 'Retrieve a taxonomy',
    description:
      'Retrieves the details of a taxonomy.\n#### Returns\n\nReturns a JSON object with a `data` key containing the representation of the requested taxonomy, if the request is successful.\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
  })
  .input(type({ taxonomy_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
