import { os } from '@orpc/server'
import { type } from 'arktype'
import { UserValidationSchema } from '../components'

export const getValidateNameName = os
  .route({
    method: 'GET',
    path: '/validate/name/{name}',
    tags: ['util'],
    successDescription: 'Validation info about the requested user',
  })
  .input(type({ name: type('string') }))
  .output(UserValidationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getValidateUuidUuid = os
  .route({
    method: 'GET',
    path: '/validate/uuid/{uuid}',
    tags: ['util'],
    successDescription: 'Validation info about the requested user',
  })
  .input(type({ uuid: type('string') }))
  .output(UserValidationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
