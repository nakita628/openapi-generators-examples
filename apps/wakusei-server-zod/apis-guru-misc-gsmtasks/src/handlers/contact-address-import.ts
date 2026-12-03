import { os } from '@orpc/server'
import * as z from 'zod'
import { TasksBackgroundImportStateEnumSchema } from '../components'

export const getContactAddressImport = os
  .route({ method: 'GET', path: '/contact_address_import/', tags: ['contact_address_import'] })
  .input(
    z.object({
      account: z.string().exactOptional(),
      completed_at__date: z.iso.date().exactOptional(),
      completed_at__date_or_isnull: z.iso.date().exactOptional(),
      completed_at__gt: z.string().exactOptional(),
      completed_at__gt_or_isnull: z.string().exactOptional(),
      completed_at__gte: z.string().exactOptional(),
      completed_at__gte_or_isnull: z.string().exactOptional(),
      completed_at__lt: z.string().exactOptional(),
      completed_at__lt_or_isnull: z.string().exactOptional(),
      completed_at__lte: z.string().exactOptional(),
      completed_at__lte_or_isnull: z.string().exactOptional(),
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
      failed_at__date: z.iso.date().exactOptional(),
      failed_at__date_or_isnull: z.iso.date().exactOptional(),
      failed_at__gt: z.string().exactOptional(),
      failed_at__gt_or_isnull: z.string().exactOptional(),
      failed_at__gte: z.string().exactOptional(),
      failed_at__gte_or_isnull: z.string().exactOptional(),
      failed_at__lt: z.string().exactOptional(),
      failed_at__lt_or_isnull: z.string().exactOptional(),
      failed_at__lte: z.string().exactOptional(),
      failed_at__lte_or_isnull: z.string().exactOptional(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      started_at__date: z.iso.date().exactOptional(),
      started_at__date_or_isnull: z.iso.date().exactOptional(),
      started_at__gt: z.string().exactOptional(),
      started_at__gt_or_isnull: z.string().exactOptional(),
      started_at__gte: z.string().exactOptional(),
      started_at__gte_or_isnull: z.string().exactOptional(),
      started_at__lt: z.string().exactOptional(),
      started_at__lt_or_isnull: z.string().exactOptional(),
      started_at__lte: z.string().exactOptional(),
      started_at__lte_or_isnull: z.string().exactOptional(),
      state: z.enum(['pending', 'started', 'completed', 'failed']).exactOptional(),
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

export const postContactAddressImport = os
  .route({
    method: 'POST',
    path: '/contact_address_import/',
    tags: ['contact_address_import'],
    successStatus: 201,
  })
  .input(
    z.object({
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: z.url(),
      celery_task_id: z.string().meta({ readOnly: true }),
      completed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      contact_addresses_created: z.array(z.url()).meta({ readOnly: true }),
      contact_addresses_data: z.array(z.record(z.string(), z.any())).meta({ writeOnly: true }),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      created_by: z.url().meta({ readOnly: true }),
      errors: z.record(z.string(), z.any()).meta({ readOnly: true }),
      failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      id: z.uuid().meta({ readOnly: true }),
      started_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      state: TasksBackgroundImportStateEnumSchema.meta({ readOnly: true }),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      url: z.url().meta({ readOnly: true }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactAddressImportId = os
  .route({ method: 'GET', path: '/contact_address_import/{id}/', tags: ['contact_address_import'] })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
