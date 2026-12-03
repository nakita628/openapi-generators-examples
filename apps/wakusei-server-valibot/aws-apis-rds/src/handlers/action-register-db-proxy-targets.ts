import { os } from '@orpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

export const getActionRegisterDBProxyTargets = os
  .route({
    method: 'GET',
    path: '/#Action=RegisterDBProxyTargets',
    description:
      'Associate one or more <code>DBProxyTarget</code> data structures with a <code>DBProxyTargetGroup</code>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DBProxyName: v.string(),
      TargetGroupName: v.optional(v.string()),
      DBInstanceIdentifiers: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StringSchema),
        ),
      ),
      DBClusterIdentifiers: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StringSchema),
        ),
      ),
      Action: v.literal('RegisterDBProxyTargets'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRegisterDBProxyTargets = os
  .route({
    method: 'POST',
    path: '/#Action=RegisterDBProxyTargets',
    description:
      'Associate one or more <code>DBProxyTarget</code> data structures with a <code>DBProxyTargetGroup</code>.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('RegisterDBProxyTargets'), Version: v.literal('2014-10-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
