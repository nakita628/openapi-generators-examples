import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionRemoveRoleFromDBInstance = os
  .route({
    method: 'GET',
    path: '/#Action=RemoveRoleFromDBInstance',
    description:
      'Disassociates an Amazon Web Services Identity and Access Management (IAM) role from a DB instance.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DBInstanceIdentifier: v.string(),
      RoleArn: v.string(),
      FeatureName: v.string(),
      Action: v.literal('RemoveRoleFromDBInstance'),
      Version: v.literal('2014-10-31'),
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
  .input(
    v.object({ Action: v.literal('RemoveRoleFromDBInstance'), Version: v.literal('2014-10-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
