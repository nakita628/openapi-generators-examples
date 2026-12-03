import { oc } from '@orpc/contract'
import { RequestSchema, ResponseSchema } from './components'

export const contract = {
  post: oc
    .route({
      method: 'POST',
      path: '/',
      tags: ['Main'],
      summary: 'Geolocate a given IP address',
      successDescription: 'Successful IP geolocation',
    })
    .input(RequestSchema)
    .output(ResponseSchema),
}
