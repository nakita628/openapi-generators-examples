import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteDBParameterGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteDBParameterGroup',
    description:
      "Deletes a specified DB parameter group. The DB parameter group to be deleted can't be associated with any DB instances.",
    successDescription: 'Success',
  })
  .input(
    type({
      DBParameterGroupName: type('string'),
      Action: type("'DeleteDBParameterGroup'"),
      Version: type("'2014-10-31'"),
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
  .input(type({ Action: type("'DeleteDBParameterGroup'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
