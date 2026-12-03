import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteUserGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteUserGroup',
    description:
      'For Redis engine version 6.0 onwards: Deletes a user group. The user group must first be disassociated from the replication group before it can be deleted. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      UserGroupId: z.string(),
      Action: z.literal('DeleteUserGroup'),
      Version: z.literal('2015-02-02'),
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
  .input(z.object({ Action: z.literal('DeleteUserGroup'), Version: z.literal('2015-02-02') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
