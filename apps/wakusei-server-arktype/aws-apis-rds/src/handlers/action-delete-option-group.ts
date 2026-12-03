import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteOptionGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteOptionGroup',
    description: 'Deletes an existing option group.',
    successDescription: 'Success',
  })
  .input(
    type({
      OptionGroupName: type('string'),
      Action: type("'DeleteOptionGroup'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteOptionGroup = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteOptionGroup',
    description: 'Deletes an existing option group.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteOptionGroup'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
