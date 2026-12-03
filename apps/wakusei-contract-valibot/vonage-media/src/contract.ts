import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        order: v.optional(
          v.pipe(
            v.optional(v.picklist(['ascending', 'descending']), 'descending'),
            v.metadata({ examples: ['ascending'] }),
          ),
        ),
        page_index: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ examples: [1], default: 0 }),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '20',
            ),
            v.metadata({ examples: [50], default: 20 }),
          ),
        ),
        start_time: v.optional(
          v.pipe(
            v.optional(v.string(), '1 week ago'),
            v.metadata({ examples: ['2020-01-01T14:00:00.000Z'] }),
          ),
        ),
        end_time: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2020-01-01T14:00:00.000Z'] })),
        ),
      }),
    )
    .output(
      v.object({
        _embedded: v.optional(
          v.pipe(
            v.partial(v.object({ media: v.array(MediaSchema) })),
            v.description(
              'A collection of media items. See [retrieve a media item](#retrieve-a-media-item) for a description of the returned fields',
            ),
          ),
        ),
        _links: v.optional(
          v.partial(
            v.object({
              first: v.object({
                href: v.pipe(
                  v.optional(v.string(), ''),
                  v.metadata({
                    examples: ['/v3/media?page_size=20&account_id=abcd1234&order=descending'],
                  }),
                ),
              }),
              last: v.object({
                href: v.pipe(
                  v.optional(v.string(), ''),
                  v.metadata({
                    examples: ['/v3/media?page_size=20&account_id=abcd1234&order=descending'],
                  }),
                ),
              }),
              self: v.object({
                href: v.pipe(
                  v.optional(v.string(), ''),
                  v.metadata({
                    examples: ['/v3/media?page_size=20&account_id=abcd1234&order=descending'],
                  }),
                ),
              }),
            }),
          ),
        ),
        count: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.description('The total number of records returned by your request.'),
          v.metadata({ examples: [1] }),
        ),
        page_index: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.description('The `page_index` used in your request.'),
          v.metadata({ examples: [0] }),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.description('The amount of records returned in this response.'),
          v.metadata({ examples: [20] }),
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
