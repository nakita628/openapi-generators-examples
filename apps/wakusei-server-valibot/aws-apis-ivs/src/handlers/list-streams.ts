import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListStreamsResponseSchema, StreamHealthSchema } from '../components'

export const postListStreams = os
  .route({
    method: 'POST',
    path: '/ListStreams',
    description:
      'Gets summary information about live streams in your account, in the Amazon Web Services region where the API request is processed.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      filterBy: v.optional(
        v.pipe(
          v.partial(
            v.object({
              health: v.intersect([
                StreamHealthSchema,
                v.pipe(v.any(), v.description('The stream’s health.')),
              ]),
            }),
          ),
          v.description('Object specifying the stream attribute on which to filter.'),
        ),
      ),
    }),
  )
  .output(ListStreamsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
