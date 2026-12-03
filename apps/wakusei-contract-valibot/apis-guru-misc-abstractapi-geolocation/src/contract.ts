import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { InlineResponse200Schema } from './components'

export const contract = {
  getV1: oc
    .route({
      method: 'GET',
      path: '/v1/',
      description: 'Retrieve the location of an IP address',
      successDescription: 'Location of geolocated IP',
    })
    .input(
      v.object({
        api_key: v.string(),
        ip_address: v.optional(v.pipe(v.string(), v.metadata({ examples: ['195.154.25.40'] }))),
        fields: v.optional(v.pipe(v.string(), v.metadata({ examples: ['country,city,timezone'] }))),
      }),
    )
    .output(InlineResponse200Schema),
}
