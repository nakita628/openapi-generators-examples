import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetStreamKeyResponseSchema } from '../components'

export const postGetStreamKey = os
  .route({
    method: 'POST',
    path: '/GetStreamKey',
    description: 'Gets stream-key information for a specified ARN.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      arn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:stream-key\/[a-zA-Z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        v.description('ARN for the stream key to be retrieved.'),
      ),
    }),
  )
  .output(GetStreamKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
