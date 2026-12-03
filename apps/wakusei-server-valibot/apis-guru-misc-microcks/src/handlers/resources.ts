import { os } from '@orpc/server'
import * as v from 'valibot'
import { ResourceSchema } from '../components'

export const getResourcesServiceServiceId = os
  .route({
    method: 'GET',
    path: '/resources/service/{serviceId}',
    summary: 'Get Resources by Service',
    successDescription: 'List the resources attached to a Service or API',
  })
  .input(v.object({ serviceId: v.string() }))
  .output(v.array(ResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesName = os
  .route({
    method: 'GET',
    path: '/resources/{name}',
    summary: 'Get Resource',
    successDescription: 'Retrieve the resource having this name',
  })
  .input(v.object({ name: v.string() }))
  .output(ResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
