import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionRemoveRoleFromDBCluster = os
  .route({
    method: 'GET',
    path: '/#Action=RemoveRoleFromDBCluster',
    description: 'Disassociates an Identity and Access Management (IAM) role from a DB cluster.',
    successDescription: 'Success',
  })
  .input(
    type({
      DBClusterIdentifier: type('string'),
      RoleArn: type('string'),
      'FeatureName?': type('string'),
      Action: type("'RemoveRoleFromDBCluster'"),
      Version: type("'2014-10-31'"),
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
  .input(type({ Action: type("'RemoveRoleFromDBCluster'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
