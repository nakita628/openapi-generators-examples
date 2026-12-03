import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionRemoveRoleFromDBInstance = os
  .route({
    method: 'GET',
    path: '/#Action=RemoveRoleFromDBInstance',
    description:
      'Disassociates an Amazon Web Services Identity and Access Management (IAM) role from a DB instance.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBInstanceIdentifier: z.string(),
      RoleArn: z.string(),
      FeatureName: z.string(),
      Action: z.literal('RemoveRoleFromDBInstance'),
      Version: z.literal('2014-10-31'),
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
    z.object({ Action: z.literal('RemoveRoleFromDBInstance'), Version: z.literal('2014-10-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
