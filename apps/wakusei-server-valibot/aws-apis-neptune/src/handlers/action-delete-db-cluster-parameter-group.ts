import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteDBClusterParameterGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteDBClusterParameterGroup',
    description:
      "Deletes a specified DB cluster parameter group. The DB cluster parameter group to be deleted can't be associated with any DB clusters.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      DBClusterParameterGroupName: v.string(),
      Action: v.literal('DeleteDBClusterParameterGroup'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteDBClusterParameterGroup = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteDBClusterParameterGroup',
    description:
      "Deletes a specified DB cluster parameter group. The DB cluster parameter group to be deleted can't be associated with any DB clusters.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DeleteDBClusterParameterGroup'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
