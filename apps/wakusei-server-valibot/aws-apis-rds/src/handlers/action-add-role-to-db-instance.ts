import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionAddRoleToDBInstance = os
  .route({
    method: 'GET',
    path: '/#Action=AddRoleToDBInstance',
    description:
      "<p>Associates an Amazon Web Services Identity and Access Management (IAM) role with a DB instance.</p> <note> <p>To add a role to a DB instance, the status of the DB instance must be <code>available</code>.</p> </note> <p>This command doesn't apply to RDS Custom.</p>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      DBInstanceIdentifier: v.string(),
      RoleArn: v.string(),
      FeatureName: v.string(),
      Action: v.literal('AddRoleToDBInstance'),
      Version: v.literal('2014-10-31'),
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
  .input(v.object({ Action: v.literal('AddRoleToDBInstance'), Version: v.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
