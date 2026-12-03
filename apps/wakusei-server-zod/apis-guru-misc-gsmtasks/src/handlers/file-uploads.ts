import { os } from '@orpc/server'
import * as z from 'zod'
import { BlankEnumSchema, NullEnumSchema, SourceEnumSchema } from '../components'

export const getFileUploads = os
  .route({ method: 'GET', path: '/file_uploads/', tags: ['file_uploads'] })
  .input(
    z.object({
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
      created_by: z.uuid().exactOptional(),
      created_by__in: z.string().exactOptional(),
      cursor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      filename: z.string().exactOptional(),
      filename__icontains: z.string().exactOptional(),
      filename__iexact: z.string().exactOptional(),
      filename__iregex: z.string().exactOptional(),
      filename__istartswith: z.string().exactOptional(),
      filename__search: z.string().exactOptional(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      ordering: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      source: z.enum(['web', 'mobile', 'integration']).exactOptional(),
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

export const postFileUploads = os
  .route({ method: 'POST', path: '/file_uploads/', tags: ['file_uploads'], successStatus: 201 })
  .input(
    z.object({
      format: z.enum(['json', 'xlsx']).exactOptional(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      created_by: z.url().meta({ readOnly: true }),
      file: z.url().meta({ readOnly: true }),
      file_name: z.string().max(100).meta({ writeOnly: true }),
      file_type: z.string().max(100).meta({ writeOnly: true }),
      id: z.uuid().meta({ readOnly: true }),
      s3_signature: z.record(z.string(), z.any()).nullable().meta({ readOnly: true }),
      source: z.xor([SourceEnumSchema, BlankEnumSchema, NullEnumSchema]).nullable().exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      url: z.url().meta({ readOnly: true }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFileUploadsId = os
  .route({ method: 'GET', path: '/file_uploads/{id}/', tags: ['file_uploads'] })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
