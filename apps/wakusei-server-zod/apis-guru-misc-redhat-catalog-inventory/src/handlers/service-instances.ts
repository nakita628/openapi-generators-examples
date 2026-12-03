import { os } from '@orpc/server'
import * as z from 'zod'
import { ServiceInstanceSchema, ServiceInstancesCollectionSchema } from '../components'

export const getServiceInstances = os
  .route({
    method: 'GET',
    path: '/service_instances',
    tags: ['ServiceInstance'],
    summary: 'List ServiceInstances',
    description: 'Returns an array of ServiceInstance objects',
    successDescription: 'ServiceInstances collection',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .default(100)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      filter: z
        .preprocess((val) => {
          if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
          const out = Object.entries(val).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : val
        }, z.object({}))
        .exactOptional(),
      sort_by: z
        .preprocess((val) => {
          if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
          const out = Object.entries(val).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : val
        }, z.object({}))
        .exactOptional(),
    }),
  )
  .output(ServiceInstancesCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServiceInstancesId = os
  .route({
    method: 'GET',
    path: '/service_instances/{id}',
    tags: ['ServiceInstance'],
    summary: 'Show an existing ServiceInstance',
    description: 'Returns a ServiceInstance object',
    successDescription: 'ServiceInstance info',
  })
  .input(z.object({ id: z.string().regex(/^\d+$/) }))
  .output(ServiceInstanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
