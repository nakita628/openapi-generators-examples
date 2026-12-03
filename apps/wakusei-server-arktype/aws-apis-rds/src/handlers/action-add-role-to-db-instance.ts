import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionAddRoleToDBInstance = os
  .route({
    method: 'GET',
    path: '/#Action=AddRoleToDBInstance',
    description:
      "<p>Associates an Amazon Web Services Identity and Access Management (IAM) role with a DB instance.</p> <note> <p>To add a role to a DB instance, the status of the DB instance must be <code>available</code>.</p> </note> <p>This command doesn't apply to RDS Custom.</p>",
    successDescription: 'Success',
  })
  .input(
    type({
      DBInstanceIdentifier: type('string'),
      RoleArn: type('string'),
      FeatureName: type('string'),
      Action: type("'AddRoleToDBInstance'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAddRoleToDBInstance = os
  .route({
    method: 'POST',
    path: '/#Action=AddRoleToDBInstance',
    description:
      "<p>Associates an Amazon Web Services Identity and Access Management (IAM) role with a DB instance.</p> <note> <p>To add a role to a DB instance, the status of the DB instance must be <code>available</code>.</p> </note> <p>This command doesn't apply to RDS Custom.</p>",
    successDescription: 'Success',
  })
  .input(type({ Action: type("'AddRoleToDBInstance'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
