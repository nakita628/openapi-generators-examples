import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionApplyEnvironmentManagedAction = os
  .route({
    method: 'GET',
    path: '/#Action=ApplyEnvironmentManagedAction',
    description:
      'Applies a scheduled managed action immediately. A managed action can be applied only if its status is <code>Scheduled</code>. Get the status and action ID of a managed action with <a>DescribeEnvironmentManagedActions</a>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      EnvironmentName: v.optional(v.string()),
      EnvironmentId: v.optional(v.string()),
      ActionId: v.string(),
      Action: v.literal('ApplyEnvironmentManagedAction'),
      Version: v.literal('2010-12-01'),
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
    v.object({
      Action: v.literal('ApplyEnvironmentManagedAction'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
