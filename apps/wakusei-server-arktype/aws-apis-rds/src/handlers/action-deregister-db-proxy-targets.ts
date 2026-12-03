import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      DBProxyName: type('string'),
      'TargetGroupName?': type('string'),
      'DBInstanceIdentifiers?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      'DBClusterIdentifiers?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      Action: type("'DeregisterDBProxyTargets'"),
      Version: type("'2014-10-31'"),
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
  .input(type({ Action: type("'DeregisterDBProxyTargets'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
