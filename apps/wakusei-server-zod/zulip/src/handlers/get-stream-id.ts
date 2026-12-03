import { os } from '@orpc/server'
import * as z from 'zod'
import { JsonSuccessBaseSchema } from '../components'

export const getGetStreamId = os
  .route({
    method: 'GET',
    path: '/get_stream_id',
    tags: ['channels'],
    summary: 'Get channel ID',
    description: 'Get the unique ID of a given channel.\n',
    successDescription: 'Success.',
  })
  .input(z.object({ stream: z.string() }))
  .output(
    z.intersection(
      JsonSuccessBaseSchema,
      z
        .strictObject({
          result: z.any().exactOptional(),
          msg: z.any().exactOptional(),
          ignored_parameters_unsupported: z.any().exactOptional(),
          stream_id: z
            .int()
            .meta({ description: 'The ID of the given channel.\n' })
            .exactOptional(),
        })
        .meta({ examples: [{ msg: '', result: 'success', stream_id: 15 }] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
