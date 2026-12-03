import { os } from '@orpc/server'
import { RequestSchema, ResponseSchema } from '../components'

export const post = os
  .route({
    method: 'POST',
    path: '/',
    tags: ['Main'],
    summary: 'Geolocate a given IP address',
    successDescription: 'Successful IP geolocation',
  })
  .input(RequestSchema)
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
