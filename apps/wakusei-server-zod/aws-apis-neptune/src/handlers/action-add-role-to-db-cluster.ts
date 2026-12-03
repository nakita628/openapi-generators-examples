import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionAddRoleToDBCluster = os
  .route({
    method: 'GET',
    path: '/#Action=AddRoleToDBCluster',
    description:
      'Associates an Identity and Access Management (IAM) role with an Neptune DB cluster.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBClusterIdentifier: z.string(),
      RoleArn: z.string(),
      FeatureName: z.string().exactOptional(),
      Action: z.literal('AddRoleToDBCluster'),
      Version: z.literal('2014-10-31'),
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
  .input(z.object({ Action: z.literal('AddRoleToDBCluster'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
