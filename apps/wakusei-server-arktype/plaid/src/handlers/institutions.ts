import { os } from '@orpc/server'
import {
  InstitutionsGetByIdRequestSchema,
  InstitutionsGetByIdResponseSchema,
  InstitutionsGetRequestSchema,
  InstitutionsGetResponseSchema,
  InstitutionsSearchRequestSchema,
  InstitutionsSearchResponseSchema,
} from '../components'

export const postInstitutionsGet = os
  .route({
    method: 'POST',
    path: '/institutions/get',
    tags: ['plaid'],
    summary: 'Get details of all supported institutions',
    description:
      "Returns a JSON response containing details on all financial institutions currently supported by Plaid. Because Plaid supports thousands of institutions, results are paginated.\n\nIf there is no overlap between an institution's enabled products and a client's enabled products, then the institution will be filtered out from the response. As a result, the number of institutions returned may not match the count specified in the call.",
  })
  .input(InstitutionsGetRequestSchema)
  .output(InstitutionsGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstitutionsSearch = os
  .route({
    method: 'POST',
    path: '/institutions/search',
    tags: ['plaid'],
    summary: 'Search institutions',
    description:
      'Returns a JSON response containing details for institutions that match the query parameters, up to a maximum of ten institutions per query. Institutions that Plaid does not support for new connections are not included in search results, but can still be retrieved by ID with `/institutions/get_by_id`.\n\nVersioning note: API versions 2019-05-29 and earlier allow use of the `public_key` parameter instead of the `client_id` and `secret` parameters to authenticate to this endpoint. The `public_key` parameter has since been deprecated; all customers are encouraged to use `client_id` and `secret` instead.\n',
  })
  .input(InstitutionsSearchRequestSchema)
  .output(InstitutionsSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstitutionsGetById = os
  .route({
    method: 'POST',
    path: '/institutions/get_by_id',
    tags: ['plaid'],
    summary: 'Get details of an institution',
    description:
      'Returns a JSON response containing details on a specified financial institution.\n\nInstitutions that Plaid does not support for new connections are still returned by this endpoint, so that an `institution_id` stored on an existing Item can still be looked up. These institutions are not returned by `/institutions/get` or `/institutions/search`, and attempting to create a new Item for one of them returns an `INSTITUTION_NO_LONGER_SUPPORTED` error. Use `connection_availability` to tell the two cases apart.\n\nVersioning note: API versions 2019-05-29 and earlier allow use of the `public_key` parameter instead of the `client_id` and `secret` to authenticate to this endpoint. The `public_key` has been deprecated; all customers are encouraged to use `client_id` and `secret` instead.\n',
  })
  .input(InstitutionsGetByIdRequestSchema)
  .output(InstitutionsGetByIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
