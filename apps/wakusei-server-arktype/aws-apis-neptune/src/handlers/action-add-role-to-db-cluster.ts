import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionAddRoleToDBCluster = os
  .route({
    method: 'GET',
    path: '/#Action=AddRoleToDBCluster',
    description:
      'Associates an Identity and Access Management (IAM) role with an Neptune DB cluster.',
    successDescription: 'Success',
  })
  .input(
    type({
      DBClusterIdentifier: type('string'),
      RoleArn: type('string'),
      'FeatureName?': type('string'),
      Action: type("'AddRoleToDBCluster'"),
      Version: type("'2014-10-31'"),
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
  .input(type({ Action: type("'AddRoleToDBCluster'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
