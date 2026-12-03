import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionAddRoleToDBInstance = os
  .route({
    method: 'GET',
    path: '/#Action=AddRoleToDBInstance',
    description:
      "<p>Associates an Amazon Web Services Identity and Access Management (IAM) role with a DB instance.</p> <note> <p>To add a role to a DB instance, the status of the DB instance must be <code>available</code>.</p> </note> <p>This command doesn't apply to RDS Custom.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBInstanceIdentifier: z.string(),
      RoleArn: z.string(),
      FeatureName: z.string(),
      Action: z.literal('AddRoleToDBInstance'),
      Version: z.literal('2014-10-31'),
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
  .input(z.object({ Action: z.literal('AddRoleToDBInstance'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
