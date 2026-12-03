import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { ValidationResultSchema } from './components'

export const contract = {
  getBadge: oc
    .route({
      method: 'GET',
      path: '/badge',
      tags: ['validation'],
      summary: "Return a redirect to a badge svg file depending on a source definition's validity",
    })
    .input(v.object({ url: v.pipe(v.string(), v.url()) })),
  getConvert: oc
    .route({
      method: 'GET',
      path: '/convert',
      tags: ['conversion'],
      summary: 'Convert a Swagger 2.0 definition to OpenAPI 3.0.x from a URL',
      successDescription: 'default',
    })
    .input(v.object({ url: v.pipe(v.string(), v.url()) }))
    .output(v.any()),
  postConvert: oc
    .route({
      method: 'POST',
      path: '/convert',
      tags: ['conversion'],
      summary: 'Convert a Swagger 2.0 definition passed in the body to OpenAPI 3.0.x ',
      successDescription: 'default',
    })
    .output(v.any()),
  getStatus: oc
    .route({
      method: 'GET',
      path: '/status',
      tags: ['metadata'],
      summary: 'Get the status of the API',
      successDescription: 'default',
    })
    .output(v.any()),
  getValidate: oc
    .route({
      method: 'GET',
      path: '/validate',
      tags: ['validation'],
      summary: 'Validate an OpenAPI 3.0.x definition',
      successDescription: 'default',
    })
    .input(v.object({ url: v.pipe(v.string(), v.url()) }))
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
