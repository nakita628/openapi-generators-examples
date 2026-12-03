import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ stream: v.string() }))
  .output(
    v.intersect([
      JsonSuccessBaseSchema,
      v.pipe(
        v.partial(
          v.strictObject({
            result: v.any(),
            msg: v.any(),
            ignored_parameters_unsupported: v.any(),
            stream_id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The ID of the given channel.\n'),
            ),
          }),
        ),
        v.metadata({ examples: [{ msg: '', result: 'success', stream_id: 15 }] }),
      ),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
