import { os } from '@orpc/server'
import { type } from 'arktype'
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
      Action: type("'RegisterDBProxyTargets'"),
      Version: type("'2014-10-31'"),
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
  .input(type({ Action: type("'RegisterDBProxyTargets'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
