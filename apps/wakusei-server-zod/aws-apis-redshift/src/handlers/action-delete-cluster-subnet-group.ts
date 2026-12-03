import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteClusterSubnetGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteClusterSubnetGroup',
    description: 'Deletes the specified cluster subnet group.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClusterSubnetGroupName: z.string().max(2147483647),
      Action: z.literal('DeleteClusterSubnetGroup'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteClusterSubnetGroup = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteClusterSubnetGroup',
    description: 'Deletes the specified cluster subnet group.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DeleteClusterSubnetGroup'), Version: z.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
