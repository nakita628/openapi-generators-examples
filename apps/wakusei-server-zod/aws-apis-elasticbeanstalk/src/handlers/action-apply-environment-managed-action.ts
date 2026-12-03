import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionApplyEnvironmentManagedAction = os
  .route({
    method: 'GET',
    path: '/#Action=ApplyEnvironmentManagedAction',
    description:
      'Applies a scheduled managed action immediately. A managed action can be applied only if its status is <code>Scheduled</code>. Get the status and action ID of a managed action with <a>DescribeEnvironmentManagedActions</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      EnvironmentName: z.string().exactOptional(),
      EnvironmentId: z.string().exactOptional(),
      ActionId: z.string(),
      Action: z.literal('ApplyEnvironmentManagedAction'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionApplyEnvironmentManagedAction = os
  .route({
    method: 'POST',
    path: '/#Action=ApplyEnvironmentManagedAction',
    description:
      'Applies a scheduled managed action immediately. A managed action can be applied only if its status is <code>Scheduled</code>. Get the status and action ID of a managed action with <a>DescribeEnvironmentManagedActions</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('ApplyEnvironmentManagedAction'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
