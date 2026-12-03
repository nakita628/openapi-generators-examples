import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MediaSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .input(
      z.object({
        order: z
          .enum(['ascending', 'descending'])
          .default('descending')
          .meta({ examples: ['ascending'] })
          .exactOptional(),
        page_index: z
          .int()
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
        page_size: z
          .int()
          .default(20)
          .meta({ examples: [50] })
          .exactOptional(),
        start_time: z
          .string()
          .default('1 week ago')
          .meta({ examples: ['2020-01-01T14:00:00.000Z'] })
          .exactOptional(),
        end_time: z
          .string()
          .meta({ examples: ['2020-01-01T14:00:00.000Z'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        _embedded: z
          .object({ media: z.array(MediaSchema).exactOptional() })
          .meta({
            description:
              'A collection of media items. See [retrieve a media item](#retrieve-a-media-item) for a description of the returned fields',
          })
          .exactOptional(),
        _links: z
          .object({
            first: z
              .object({
                href: z
                  .string()
                  .default('')
                  .meta({
                    examples: ['/v3/media?page_size=20&account_id=abcd1234&order=descending'],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            last: z
              .object({
                href: z
                  .string()
                  .default('')
                  .meta({
                    examples: ['/v3/media?page_size=20&account_id=abcd1234&order=descending'],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            self: z
              .object({
                href: z
                  .string()
                  .default('')
                  .meta({
                    examples: ['/v3/media?page_size=20&account_id=abcd1234&order=descending'],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        count: z
          .int()
          .default(0)
          .meta({
            description: 'The total number of records returned by your request.',
            examples: [1],
          })
          .exactOptional(),
        page_index: z
          .int()
          .default(0)
          .meta({ description: 'The `page_index` used in your request.', examples: [0] })
          .exactOptional(),
        page_size: z
          .int()
          .default(0)
          .meta({ description: 'The amount of records returned in this response.', examples: [20] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
