import { os } from '@orpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

export const postUntagResourceArn = os
  .route({
    method: 'POST',
    path: '/untag/{resourceArn}',
    description:
      'Removes a set of key-value pairs from a recovery point, backup plan, or backup vault identified by an Amazon Resource Name (ARN)',
    successDescription: 'Success',
  })
  .input(
    v.object({
      resourceArn: v.string(),
      TagKeyList: v.pipe(
        v.array(StringSchema),
        v.description('A list of keys to identify which key-value tags to remove from a resource.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
