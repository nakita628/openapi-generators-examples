import { os } from '@orpc/server'
import * as z from 'zod'
import { LocationSchema, RouteSchema } from '../components'

export const getRoutes = os
  .route({ method: 'GET', path: '/routes/', tags: ['routes'] })
  .input(
    z.object({
      account: z.string().exactOptional(),
      assignee: z.string().exactOptional(),
      code: z.string().exactOptional(),
      created_at__date: z.iso.date().exactOptional(),
      created_at__date_or_isnull: z.iso.date().exactOptional(),
      created_at__gt: z.string().exactOptional(),
      created_at__gt_or_isnull: z.string().exactOptional(),
      created_at__gte: z.string().exactOptional(),
      created_at__gte_or_isnull: z.string().exactOptional(),
      created_at__lt: z.string().exactOptional(),
      created_at__lt_or_isnull: z.string().exactOptional(),
      created_at__lte: z.string().exactOptional(),
      created_at__lte_or_isnull: z.string().exactOptional(),
      cursor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      ordering: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      updated_at__date: z.iso.date().exactOptional(),
      updated_at__date_or_isnull: z.iso.date().exactOptional(),
      updated_at__gt: z.string().exactOptional(),
      updated_at__gt_or_isnull: z.string().exactOptional(),
      updated_at__gte: z.string().exactOptional(),
      updated_at__gte_or_isnull: z.string().exactOptional(),
      updated_at__lt: z.string().exactOptional(),
      updated_at__lt_or_isnull: z.string().exactOptional(),
      updated_at__lte: z.string().exactOptional(),
      updated_at__lte_or_isnull: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRoutes = os
  .route({ method: 'POST', path: '/routes/', tags: ['routes'], successStatus: 201 })
  .input(RouteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRoutesId = os
  .route({ method: 'GET', path: '/routes/{id}/', tags: ['routes'] })
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRoutesId = os
  .route({ method: 'PUT', path: '/routes/{id}/', tags: ['routes'] })
  .input(
    z.object({
      id: z.uuid(),
      account: z.url(),
      assignee: z.url().exactOptional(),
      code: z.string().max(100),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      description: z.string().exactOptional(),
      end_location: LocationSchema.nullable().exactOptional(),
      end_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      external_id: z.string().max(100).nullable().exactOptional(),
      start_location: LocationSchema.nullable().exactOptional(),
      start_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      url: z.url().meta({ readOnly: true }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRoutesId = os
  .route({
    method: 'DELETE',
    path: '/routes/{id}/',
    tags: ['routes'],
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoutesId = os
  .route({ method: 'PATCH', path: '/routes/{id}/', tags: ['routes'] })
  .input(
    z.object({
      id: z.uuid(),
      account: z.url().exactOptional(),
      assignee: z.url().exactOptional(),
      code: z.string().max(100).exactOptional(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      description: z.string().exactOptional(),
      end_location: LocationSchema.nullable().exactOptional(),
      end_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      external_id: z.string().max(100).nullable().exactOptional(),
      start_location: LocationSchema.nullable().exactOptional(),
      start_time: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
