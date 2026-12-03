import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteDBParameterGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteDBParameterGroup',
    description:
      "Deletes a specified DB parameter group. The DB parameter group to be deleted can't be associated with any DB instances.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      DBParameterGroupName: v.string(),
      Action: v.literal('DeleteDBParameterGroup'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteDBParameterGroup = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteDBParameterGroup',
    description:
      "Deletes a specified DB parameter group. The DB parameter group to be deleted can't be associated with any DB instances.",
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('DeleteDBParameterGroup'), Version: v.literal('2014-10-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
