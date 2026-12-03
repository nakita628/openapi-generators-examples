import { os } from '@orpc/server'
import { type } from 'arktype'
import { DevicePinnerSchema } from '../components'

export const getDevicePinnersDevicePinnerId = os
  .route({
    method: 'GET',
    path: '/device_pinners/{device_pinner_id}',
    tags: ['Device pinners'],
    summary: 'Get device pin',
    description: 'Retrieves information about an individual device pin.',
    successDescription: 'Returns information about a single device pin.',
  })
  .input(type({ device_pinner_id: type('string') }))
  .output(DevicePinnerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDevicePinnersDevicePinnerId = os
  .route({
    method: 'DELETE',
    path: '/device_pinners/{device_pinner_id}',
    tags: ['Device pinners'],
    summary: 'Remove device pin',
    description: 'Deletes an individual device pin.',
    successStatus: 204,
    successDescription: 'Returns an empty response when the pin has been deleted.',
  })
  .input(type({ device_pinner_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
