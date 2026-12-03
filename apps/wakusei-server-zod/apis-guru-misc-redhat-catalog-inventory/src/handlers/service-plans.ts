import { os } from '@orpc/server'
import * as z from 'zod'
import { ServicePlanSchema, ServicePlansCollectionSchema } from '../components'

export const getServicePlans = os
  .route({
    method: 'GET',
    path: '/service_plans',
    tags: ['ServicePlan'],
    summary: 'List ServicePlans',
    description: 'Returns an array of ServicePlan objects',
    successDescription: 'ServicePlans collection',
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
  .output(ServicePlansCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServicePlansId = os
  .route({
    method: 'GET',
    path: '/service_plans/{id}',
    tags: ['ServicePlan'],
    summary: 'Show an existing ServicePlan',
    description: 'Returns a ServicePlan object',
    successDescription: 'ServicePlan info',
  })
  .input(z.object({ id: z.string().regex(/^\d+$/) }))
  .output(ServicePlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
