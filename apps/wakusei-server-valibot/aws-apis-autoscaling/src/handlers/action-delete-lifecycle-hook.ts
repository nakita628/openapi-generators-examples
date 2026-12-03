import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteLifecycleHook = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteLifecycleHook',
    description:
      '<p>Deletes the specified lifecycle hook.</p> <p>If there are any outstanding lifecycle actions, they are completed first (<code>ABANDON</code> for launching instances, <code>CONTINUE</code> for terminating instances).</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      LifecycleHookName: v.pipe(
        v.string(),
        v.regex(/[A-Za-z0-9\-_\/]+/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
      AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      Action: v.literal('DeleteLifecycleHook'),
      Version: v.literal('2011-01-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteLifecycleHook = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteLifecycleHook',
    description:
      '<p>Deletes the specified lifecycle hook.</p> <p>If there are any outstanding lifecycle actions, they are completed first (<code>ABANDON</code> for launching instances, <code>CONTINUE</code> for terminating instances).</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DeleteLifecycleHook'), Version: v.literal('2011-01-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
