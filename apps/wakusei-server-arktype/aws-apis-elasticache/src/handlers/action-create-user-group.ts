import { os } from '@orpc/server'
import { type } from 'arktype'
import { TagSchema, UserIdSchema } from '../components'

export const getActionCreateUserGroup = os
  .route({
    method: 'GET',
    path: '/#Action=CreateUserGroup',
    description:
      'For Redis engine version 6.0 onwards: Creates a Redis user group. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a> ',
    successDescription: 'Success',
  })
  .input(
    type({
      UserGroupId: type('string'),
      Engine: type('string').and(/[a-zA-Z]*/),
      'UserIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(UserIdSchema).array()).and(type('unknown[] >= 1')),
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      Action: type("'CreateUserGroup'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateUserGroup = os
  .route({
    method: 'POST',
    path: '/#Action=CreateUserGroup',
    description:
      'For Redis engine version 6.0 onwards: Creates a Redis user group. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a> ',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CreateUserGroup'"), Version: type("'2015-02-02'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
