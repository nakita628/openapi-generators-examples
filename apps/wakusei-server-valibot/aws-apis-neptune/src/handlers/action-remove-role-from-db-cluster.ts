import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionRemoveRoleFromDBCluster = os
  .route({
    method: 'GET',
    path: '/#Action=RemoveRoleFromDBCluster',
    description: 'Disassociates an Identity and Access Management (IAM) role from a DB cluster.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DBClusterIdentifier: v.string(),
      RoleArn: v.string(),
      FeatureName: v.optional(v.string()),
      Action: v.literal('RemoveRoleFromDBCluster'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRemoveRoleFromDBCluster = os
  .route({
    method: 'POST',
    path: '/#Action=RemoveRoleFromDBCluster',
    description: 'Disassociates an Identity and Access Management (IAM) role from a DB cluster.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('RemoveRoleFromDBCluster'), Version: v.literal('2014-10-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
