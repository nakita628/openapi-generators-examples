import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteLifecycleHook = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteLifecycleHook',
    description:
      '<p>Deletes the specified lifecycle hook.</p> <p>If there are any outstanding lifecycle actions, they are completed first (<code>ABANDON</code> for launching instances, <code>CONTINUE</code> for terminating instances).</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      LifecycleHookName: z
        .string()
        .regex(/[A-Za-z0-9\-_\/]+/)
        .min(1)
        .max(255),
      AutoScalingGroupName: z.string().min(1).max(255),
      Action: z.literal('DeleteLifecycleHook'),
      Version: z.literal('2011-01-01'),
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
  .input(z.object({ Action: z.literal('DeleteLifecycleHook'), Version: z.literal('2011-01-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
