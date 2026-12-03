import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteClusterSubnetGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteClusterSubnetGroup',
    description: 'Deletes the specified cluster subnet group.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ClusterSubnetGroupName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      Action: v.literal('DeleteClusterSubnetGroup'),
      Version: v.literal('2012-12-01'),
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
    v.object({ Action: v.literal('DeleteClusterSubnetGroup'), Version: v.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
