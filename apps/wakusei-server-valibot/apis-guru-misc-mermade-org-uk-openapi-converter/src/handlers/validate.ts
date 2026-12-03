import { os } from '@orpc/server'
import * as v from 'valibot'
import { ValidationResultSchema } from '../components'

export const getValidate = os
  .route({
    method: 'GET',
    path: '/validate',
    tags: ['validation'],
    summary: 'Validate an OpenAPI 3.0.x definition',
    successDescription: 'default',
  })
  .input(v.object({ url: v.pipe(v.string(), v.url()) }))
  .output(ValidationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postValidate = os
  .route({
    method: 'POST',
    path: '/validate',
    tags: ['validation'],
    summary: 'Validate an OpenAPI 3.0.x definition supplied in the body of the request',
    successDescription: 'default',
  })
  .output(ValidationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
