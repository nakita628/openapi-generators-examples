import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ stream: type('string') }))
  .output(
    type(JsonSuccessBaseSchema).and(
      type({
        'result?': 'unknown',
        'msg?': 'unknown',
        'ignored_parameters_unsupported?': 'unknown',
        'stream_id?': type('number.integer').describe('The ID of the given channel.\n'),
        '+': 'reject',
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
