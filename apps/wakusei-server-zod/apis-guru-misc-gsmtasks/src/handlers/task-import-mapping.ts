import { os } from '@orpc/server'
import * as z from 'zod'
import { ImportMappingLineSchema } from '../components'

export const getTaskImportMapping = os
  .route({ method: 'GET', path: '/task_import_mapping/', tags: ['task_import_mapping'] })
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
      field_names__contained_by: z.string().exactOptional(),
      field_names__contains: z.string().exactOptional(),
      field_names__isnull: z.stringbool().exactOptional(),
      field_names__overlap: z.string().exactOptional(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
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

export const postTaskImportMapping = os
  .route({
    method: 'POST',
    path: '/task_import_mapping/',
    tags: ['task_import_mapping'],
    successStatus: 201,
  })
  .input(
    z.object({
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: z.url(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      field_names: z.array(z.string()).meta({ writeOnly: true }),
      id: z.uuid().meta({ readOnly: true }),
      lines: z.array(ImportMappingLineSchema),
      url: z.url().meta({ readOnly: true }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTaskImportMappingId = os
  .route({ method: 'GET', path: '/task_import_mapping/{id}/', tags: ['task_import_mapping'] })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
