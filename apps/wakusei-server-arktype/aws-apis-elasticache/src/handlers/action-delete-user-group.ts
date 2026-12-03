import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteUserGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteUserGroup',
    description:
      'For Redis engine version 6.0 onwards: Deletes a user group. The user group must first be disassociated from the replication group before it can be deleted. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>. ',
    successDescription: 'Success',
  })
  .input(
    type({
      UserGroupId: type('string'),
      Action: type("'DeleteUserGroup'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteUserGroup = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteUserGroup',
    description:
      'For Redis engine version 6.0 onwards: Deletes a user group. The user group must first be disassociated from the replication group before it can be deleted. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>. ',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteUserGroup'"), Version: type("'2015-02-02'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
