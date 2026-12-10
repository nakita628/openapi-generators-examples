import { os } from '@orpc/server'
import * as z from 'zod'
import { ResourceSchema } from '../components'

export const getResourcesName = os
  .route({
    method: 'GET',
    path: '/resources/{name}',
    summary: 'Get Resource',
    successDescription: 'Retrieve the resource having this name',
  })
  .input(z.object({ name: z.string() }))
  .output(ResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesServiceServiceId = os
  .route({
    method: 'GET',
    path: '/resources/service/{serviceId}',
    summary: 'Get Resources by Service',
    successDescription: 'List the resources attached to a Service or API',
  })
  .input(z.object({ serviceId: z.string() }))
  .output(z.array(ResourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
