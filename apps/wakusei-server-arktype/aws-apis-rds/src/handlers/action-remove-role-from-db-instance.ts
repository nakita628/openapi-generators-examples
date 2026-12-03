import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionRemoveRoleFromDBInstance = os
  .route({
    method: 'GET',
    path: '/#Action=RemoveRoleFromDBInstance',
    description:
      'Disassociates an Amazon Web Services Identity and Access Management (IAM) role from a DB instance.',
    successDescription: 'Success',
  })
  .input(
    type({
      DBInstanceIdentifier: type('string'),
      RoleArn: type('string'),
      FeatureName: type('string'),
      Action: type("'RemoveRoleFromDBInstance'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRemoveRoleFromDBInstance = os
  .route({
    method: 'POST',
    path: '/#Action=RemoveRoleFromDBInstance',
    description:
      'Disassociates an Amazon Web Services Identity and Access Management (IAM) role from a DB instance.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'RemoveRoleFromDBInstance'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
