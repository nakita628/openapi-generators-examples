import { os } from '@orpc/server'
import { GetApplicationResponseSchema, ResponseSchema, UpdateAppRequestSchema } from '../components'

export const getApp = os
  .route({
    method: 'GET',
    path: '/app',
    tags: ['Settings'],
    summary: 'Get App Settings',
    description: 'This method returns the application settings',
    successDescription: 'Successful response',
  })
  .output(GetApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApp = os
  .route({
    method: 'PATCH',
    path: '/app',
    tags: ['Settings'],
    summary: 'Update App Settings',
    description: 'This method updates one or more application settings',
    successDescription: 'Successful response',
  })
  .input(UpdateAppRequestSchema)
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
