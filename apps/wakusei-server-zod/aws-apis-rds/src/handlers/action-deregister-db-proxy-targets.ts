import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

export const getActionDeregisterDBProxyTargets = os
  .route({
    method: 'GET',
    path: '/#Action=DeregisterDBProxyTargets',
    description:
      'Remove the association between one or more <code>DBProxyTarget</code> data structures and a <code>DBProxyTargetGroup</code>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBProxyName: z.string(),
      TargetGroupName: z.string().exactOptional(),
      DBInstanceIdentifiers: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        )
        .exactOptional(),
      DBClusterIdentifiers: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        )
        .exactOptional(),
      Action: z.literal('DeregisterDBProxyTargets'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeregisterDBProxyTargets = os
  .route({
    method: 'POST',
    path: '/#Action=DeregisterDBProxyTargets',
    description:
      'Remove the association between one or more <code>DBProxyTarget</code> data structures and a <code>DBProxyTargetGroup</code>.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DeregisterDBProxyTargets'), Version: z.literal('2014-10-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
