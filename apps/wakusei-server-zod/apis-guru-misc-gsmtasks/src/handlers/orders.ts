import { os } from '@orpc/server'
import * as z from 'zod'
import { NestedContactSchema, OrderSerializerV2Schema, TaskSerializerV2Schema } from '../components'

export const getOrders = os
  .route({ method: 'GET', path: '/orders/', tags: ['orders'] })
  .input(
    z.object({
      account: z.string().exactOptional(),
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
      external_id: z.string().exactOptional(),
      id: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      reference: z.string().exactOptional(),
      search: z.string().exactOptional(),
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

export const postOrders = os
  .route({ method: 'POST', path: '/orders/', tags: ['orders'], successStatus: 201 })
  .input(OrderSerializerV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrdersId = os
  .route({ method: 'GET', path: '/orders/{id}/', tags: ['orders'] })
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrdersId = os
  .route({ method: 'PUT', path: '/orders/{id}/', tags: ['orders'] })
  .input(
    z.object({
      id: z.uuid(),
      account: z.url(),
      auto_assign: z.boolean().exactOptional(),
      client: z.url().exactOptional(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      created_by: z.url().meta({ readOnly: true }),
      description: z.string().exactOptional(),
      documents: z.array(z.url()).meta({ readOnly: true }),
      external_id: z.string().max(100).nullable().exactOptional(),
      orderer: NestedContactSchema.exactOptional(),
      reference: z.string().max(100).exactOptional(),
      tasks: z.array(z.url()).exactOptional(),
      tasks_data: z.array(TaskSerializerV2Schema).meta({ writeOnly: true }).exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      url: z.url().meta({ readOnly: true }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrdersId = os
  .route({ method: 'PATCH', path: '/orders/{id}/', tags: ['orders'] })
  .input(
    z.object({
      id: z.uuid(),
      account: z.url().exactOptional(),
      auto_assign: z.boolean().exactOptional(),
      client: z.url().exactOptional(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      created_by: z.url().meta({ readOnly: true }).exactOptional(),
      description: z.string().exactOptional(),
      documents: z.array(z.url()).meta({ readOnly: true }).exactOptional(),
      external_id: z.string().max(100).nullable().exactOptional(),
      orderer: NestedContactSchema.exactOptional(),
      reference: z.string().max(100).exactOptional(),
      tasks: z.array(z.url()).exactOptional(),
      tasks_data: z.array(TaskSerializerV2Schema).meta({ writeOnly: true }).exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
