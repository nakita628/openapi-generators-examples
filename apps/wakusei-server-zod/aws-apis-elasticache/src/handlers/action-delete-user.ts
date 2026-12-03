import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteUser = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteUser',
    description:
      'For Redis engine version 6.0 onwards: Deletes a user. The user will be removed from all user groups and in turn removed from all replication groups. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      UserId: z
        .string()
        .regex(/[a-zA-Z][a-zA-Z0-9\-]*/)
        .min(1),
      Action: z.literal('DeleteUser'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteUser = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteUser',
    description:
      'For Redis engine version 6.0 onwards: Deletes a user. The user will be removed from all user groups and in turn removed from all replication groups. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>. ',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeleteUser'), Version: z.literal('2015-02-02') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
