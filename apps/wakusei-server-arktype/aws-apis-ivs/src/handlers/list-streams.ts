import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'filterBy?': type({
        'health?': type(StreamHealthSchema).and(type('unknown').describe('The stream’s health.')),
      }).describe('Object specifying the stream attribute on which to filter.'),
    }),
  )
  .output(ListStreamsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
