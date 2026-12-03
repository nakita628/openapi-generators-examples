import { os } from '@orpc/server'
import * as z from 'zod'
import { ExportModelEnumSchema } from '../components'

export const getExports = os
  .route({ method: 'GET', path: '/exports/', tags: ['exports'] })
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

export const postExports = os
  .route({ method: 'POST', path: '/exports/', tags: ['exports'], successStatus: 201 })
  .input(
    z.object({
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: z.url(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      export_model: ExportModelEnumSchema,
      field_names: z.array(z.string().max(100)).nullable().exactOptional(),
      id: z.uuid().meta({ readOnly: true }),
      link: z.url().meta({ readOnly: true }),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      url: z.url().meta({ readOnly: true }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportsId = os
  .route({ method: 'GET', path: '/exports/{id}/', tags: ['exports'] })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExportsId = os
  .route({ method: 'PUT', path: '/exports/{id}/', tags: ['exports'] })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: z.url(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      export_model: ExportModelEnumSchema,
      field_names: z.array(z.string().max(100)).nullable().exactOptional(),
      link: z.url().meta({ readOnly: true }),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      url: z.url().meta({ readOnly: true }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExportsId = os
  .route({
    method: 'DELETE',
    path: '/exports/{id}/',
    tags: ['exports'],
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExportsId = os
  .route({ method: 'PATCH', path: '/exports/{id}/', tags: ['exports'] })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: z.url().exactOptional(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      export_model: ExportModelEnumSchema.exactOptional(),
      field_names: z.array(z.string().max(100)).nullable().exactOptional(),
      link: z.url().meta({ readOnly: true }).exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
