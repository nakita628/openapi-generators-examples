import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { MediaSchema } from './components'

export const contract = {
  get: oc
    .route({
      method: 'GET',
      path: '/',
      summary: 'List and search media items',
      description:
        'Retrieve information about multiple media items with the ability to search and paginate.',
      successDescription: 'Successfully retrieved',
    })
    .input(
      type({
        'order?': type("'ascending' | 'descending'"),
        'page_index?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start_time?': type('string'),
        'end_time?': type('string'),
      }),
    )
    .output(
      type({
        '_embedded?': type({ 'media?': type(MediaSchema).array() }).describe(
          'A collection of media items. See [retrieve a media item](#retrieve-a-media-item) for a description of the returned fields',
        ),
        '_links?': type({
          'first?': type({ 'href?': 'string' }),
          'last?': type({ 'href?': 'string' }),
          'self?': type({ 'href?': 'string' }),
        }),
        'count?': type('number.integer').describe(
          'The total number of records returned by your request.',
        ),
        'page_index?': type('number.integer').describe('The `page_index` used in your request.'),
        'page_size?': type('number.integer').describe(
          'The amount of records returned in this response.',
        ),
      }),
    ),
  deleteId: oc.route({
    method: 'DELETE',
    path: '/:id',
    summary: 'Delete a media item',
    description: 'Delete a previously created media item by ID.',
    successStatus: 204,
    successDescription: 'Successfully deleted',
  }),
  getIdInfo: oc
    .route({
      method: 'GET',
      path: '/:id/info',
      summary: 'Retrieve a media item',
      description: 'Retrieve information about a single media item',
      successDescription: 'Successfully retrieved',
    })
    .output(MediaSchema),
  putIdInfo: oc.route({
    method: 'PUT',
    path: '/:id/info',
    summary: 'Update a media item',
    description: 'Update a previously created media item by ID.',
    successStatus: 204,
    successDescription: 'Successfully updated',
  }),
}
