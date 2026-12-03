import { os } from '@orpc/server'
import * as z from 'zod'

export const getClients = os
  .route({ method: 'GET', path: '/clients/', tags: ['clients'] })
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
      format: z.enum(['json', 'xlsx']).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      slug: z.string().exactOptional(),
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

export const postClients = os
  .route({ method: 'POST', path: '/clients/', tags: ['clients'], successStatus: 201 })
  .input(
    z.object({
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: z.url(),
      archived: z.boolean().exactOptional(),
      contact_addresses: z.array(z.record(z.string(), z.any())).meta({ readOnly: true }),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      id: z.uuid().meta({ readOnly: true }),
      name: z.string().max(200),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .meta({ readOnly: true }),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      url: z.url().meta({ readOnly: true }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClientsId = os
  .route({ method: 'GET', path: '/clients/{id}/', tags: ['clients'] })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putClientsId = os
  .route({ method: 'PUT', path: '/clients/{id}/', tags: ['clients'] })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: z.url(),
      archived: z.boolean().exactOptional(),
      contact_addresses: z.array(z.record(z.string(), z.any())).meta({ readOnly: true }),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      name: z.string().max(200),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .meta({ readOnly: true }),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      url: z.url().meta({ readOnly: true }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchClientsId = os
  .route({ method: 'PATCH', path: '/clients/{id}/', tags: ['clients'] })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: z.url().exactOptional(),
      archived: z.boolean().exactOptional(),
      contact_addresses: z
        .array(z.record(z.string(), z.any()))
        .meta({ readOnly: true })
        .exactOptional(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      name: z.string().max(200).exactOptional(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .meta({ readOnly: true })
        .exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
