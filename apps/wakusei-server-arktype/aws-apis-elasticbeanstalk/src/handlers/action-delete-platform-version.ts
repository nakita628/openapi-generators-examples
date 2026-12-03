import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeletePlatformVersion = os
  .route({
    method: 'GET',
    path: '/#Action=DeletePlatformVersion',
    description: 'Deletes the specified version of a custom platform.',
    successDescription: 'Success',
  })
  .input(
    type({
      'PlatformArn?': type('string'),
      Action: type("'DeletePlatformVersion'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeletePlatformVersion = os
  .route({
    method: 'POST',
    path: '/#Action=DeletePlatformVersion',
    description: 'Deletes the specified version of a custom platform.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeletePlatformVersion'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
