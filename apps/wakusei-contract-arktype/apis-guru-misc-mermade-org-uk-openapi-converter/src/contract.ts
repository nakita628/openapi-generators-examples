import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { ValidationResultSchema } from './components'

export const contract = {
  getBadge: oc
    .route({
      method: 'GET',
      path: '/badge',
      tags: ['validation'],
      summary: "Return a redirect to a badge svg file depending on a source definition's validity",
    })
    .input(type({ url: type('string.url') })),
  getConvert: oc
    .route({
      method: 'GET',
      path: '/convert',
      tags: ['conversion'],
      summary: 'Convert a Swagger 2.0 definition to OpenAPI 3.0.x from a URL',
      successDescription: 'default',
    })
    .input(type({ url: type('string.url') }))
    .output(type('unknown')),
  postConvert: oc
    .route({
      method: 'POST',
      path: '/convert',
      tags: ['conversion'],
      summary: 'Convert a Swagger 2.0 definition passed in the body to OpenAPI 3.0.x ',
      successDescription: 'default',
    })
    .output(type('unknown')),
  getStatus: oc
    .route({
      method: 'GET',
      path: '/status',
      tags: ['metadata'],
      summary: 'Get the status of the API',
      successDescription: 'default',
    })
    .output(type('unknown')),
  getValidate: oc
    .route({
      method: 'GET',
      path: '/validate',
      tags: ['validation'],
      summary: 'Validate an OpenAPI 3.0.x definition',
      successDescription: 'default',
    })
    .input(type({ url: type('string.url') }))
    .output(ValidationResultSchema),
  postValidate: oc
    .route({
      method: 'POST',
      path: '/validate',
      tags: ['validation'],
      summary: 'Validate an OpenAPI 3.0.x definition supplied in the body of the request',
      successDescription: 'default',
    })
    .output(ValidationResultSchema),
}
