import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionRemoveRoleFromDBCluster = os
  .route({
    method: 'GET',
    path: '/#Action=RemoveRoleFromDBCluster',
    description: 'Disassociates an Identity and Access Management (IAM) role from a DB cluster.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBClusterIdentifier: z.string(),
      RoleArn: z.string(),
      FeatureName: z.string().exactOptional(),
      Action: z.literal('RemoveRoleFromDBCluster'),
      Version: z.literal('2014-10-31'),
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
    z.object({ Action: z.literal('RemoveRoleFromDBCluster'), Version: z.literal('2014-10-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
