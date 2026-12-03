import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteUserGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteUserGroup',
    description:
      'For Redis engine version 6.0 onwards: Deletes a user group. The user group must first be disassociated from the replication group before it can be deleted. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      UserGroupId: v.string(),
      Action: v.literal('DeleteUserGroup'),
      Version: v.literal('2015-02-02'),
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
  .input(v.object({ Action: v.literal('DeleteUserGroup'), Version: v.literal('2015-02-02') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
