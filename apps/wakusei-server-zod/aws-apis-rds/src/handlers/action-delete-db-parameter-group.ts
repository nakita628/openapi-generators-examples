import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteDBParameterGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteDBParameterGroup',
    description:
      "Deletes a specified DB parameter group. The DB parameter group to be deleted can't be associated with any DB instances.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBParameterGroupName: z.string(),
      Action: z.literal('DeleteDBParameterGroup'),
      Version: z.literal('2014-10-31'),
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
    z.object({ Action: z.literal('DeleteDBParameterGroup'), Version: z.literal('2014-10-31') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
