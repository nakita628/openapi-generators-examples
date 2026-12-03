import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteClusterParameterGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteClusterParameterGroup',
    description:
      '<p>Deletes a specified Amazon Redshift parameter group.</p> <note> <p>You cannot delete a parameter group if it is associated with a cluster.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ParameterGroupName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      Action: v.literal('DeleteClusterParameterGroup'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteClusterParameterGroup = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteClusterParameterGroup',
    description:
      '<p>Deletes a specified Amazon Redshift parameter group.</p> <note> <p>You cannot delete a parameter group if it is associated with a cluster.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DeleteClusterParameterGroup'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
