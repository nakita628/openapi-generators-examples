import { os } from '@orpc/server'
import { type } from 'arktype'

export const getViewOnlyLinksLinkId = os
  .route({
    method: 'GET',
    path: '/view_only_links/{link_id}/',
    tags: ['View Only Links'],
    summary: 'Retrieve a view only link',
    description:
      'Retrieves details about a specific view only link.\n#### Permissions\nOnly project administrators may retrieve the details of a view only link. Attempting to retrieve a view only link without appropriate permissions will result in a 403 Forbidden response.\n#### Returns\nReturns a JSON object with a `data` key containing the representation of the requested view only link, if the request is successful.\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.',
  })
  .input(type({ link_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getViewOnlyLinksLinkIdNodes = os
  .route({
    method: 'GET',
    path: '/view_only_links/{link_id}/nodes/',
    tags: ['View Only Links'],
    summary: 'List all nodes',
    description:
      "\nThe list of nodes which this view only link gives read-only access to.\n#### Permissions\nOnly project administrators may retrieve the nodes of a view only link. Attempting to retrieve a view only link without appropriate permissions will result in a 403 Forbidden response.\n#### Returns\nReturns a JSON object containing `data` and `links` keys.\nThe `data` key contains an array of up to 10 nodes. Each resource in the array is a separate node object and contains the full representation of the node, meaning additional requests to a node's detail view are not necessary.\n\nThe `links` key contains a dictionary of links that can be used for [pagination](#tag/Pagination).\n\nIf the request is unsuccessful, an `errors` key containing information about the failure will be returned. Refer to the [list of error codes](#tag/Errors-and-Error-Codes) to understand why this request may have failed.",
  })
  .input(type({ link_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
