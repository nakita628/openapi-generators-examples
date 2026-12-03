import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MediaSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .input(
      v.object({
        order: v.pipe(
          v.optional(v.picklist(['ascending', 'descending']), 'descending'),
          v.metadata({ examples: ['ascending'] }),
        ),
        page_index: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 0),
          v.metadata({ examples: [1] }),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 20),
          v.metadata({ examples: [50] }),
        ),
        start_time: v.pipe(
          v.optional(v.string(), '1 week ago'),
          v.metadata({ examples: ['2020-01-01T14:00:00.000Z'] }),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
