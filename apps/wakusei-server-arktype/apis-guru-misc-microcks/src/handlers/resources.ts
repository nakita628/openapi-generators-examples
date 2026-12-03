import { os } from '@orpc/server'
import { type } from 'arktype'
import { ResourceSchema } from '../components'

export const getResourcesServiceServiceId = os
  .route({
    method: 'GET',
    path: '/resources/service/{serviceId}',
    summary: 'Get Resources by Service',
    successDescription: 'List the resources attached to a Service or API',
  })
  .input(type({ serviceId: type('string') }))
  .output(type(ResourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesName = os
  .route({
    method: 'GET',
    path: '/resources/{name}',
    summary: 'Get Resource',
    successDescription: 'Retrieve the resource having this name',
  })
  .input(type({ name: type('string') }))
  .output(ResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
