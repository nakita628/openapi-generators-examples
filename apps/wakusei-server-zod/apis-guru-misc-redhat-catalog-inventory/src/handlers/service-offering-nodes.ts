import { os } from '@orpc/server'
import * as z from 'zod'
import { ServiceOfferingNodeSchema, ServiceOfferingNodesCollectionSchema } from '../components'

export const getServiceOfferingNodes = os
  .route({
    method: 'GET',
    path: '/service_offering_nodes',
    tags: ['ServiceOfferingNode'],
    summary: 'List ServiceOfferingNodes',
    description: 'Returns an array of ServiceOfferingNode objects',
    successDescription: 'ServiceOfferingNodes collection',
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
  .output(ServiceOfferingNodesCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServiceOfferingNodesId = os
  .route({
    method: 'GET',
    path: '/service_offering_nodes/{id}',
    tags: ['ServiceOfferingNode'],
    summary: 'Show an existing ServiceOfferingNode',
    description: 'Returns a ServiceOfferingNode object',
    successDescription: 'ServiceOfferingNode info',
  })
  .input(z.object({ id: z.string().regex(/^\d+$/) }))
  .output(ServiceOfferingNodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
