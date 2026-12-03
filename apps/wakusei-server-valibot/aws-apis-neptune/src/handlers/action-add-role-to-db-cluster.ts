import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionAddRoleToDBCluster = os
  .route({
    method: 'GET',
    path: '/#Action=AddRoleToDBCluster',
    description:
      'Associates an Identity and Access Management (IAM) role with an Neptune DB cluster.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DBClusterIdentifier: v.string(),
      RoleArn: v.string(),
      FeatureName: v.optional(v.string()),
      Action: v.literal('AddRoleToDBCluster'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAddRoleToDBCluster = os
  .route({
    method: 'POST',
    path: '/#Action=AddRoleToDBCluster',
    description:
      'Associates an Identity and Access Management (IAM) role with an Neptune DB cluster.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('AddRoleToDBCluster'), Version: v.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
