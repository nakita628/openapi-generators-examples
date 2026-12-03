import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      filterBy: z
        .object({
          health: z
            .intersection(StreamHealthSchema, z.any().meta({ description: 'The stream’s health.' }))
            .exactOptional(),
        })
        .meta({ description: 'Object specifying the stream attribute on which to filter.' })
        .exactOptional(),
    }),
  )
  .output(ListStreamsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
