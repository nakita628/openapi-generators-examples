import { os } from '@orpc/server'
import * as z from 'zod'
import { BlankEnumSchema, NullEnumSchema, SourceEnumSchema } from '../components'

export const getDocuments = os
  .route({ method: 'GET', path: '/documents/', tags: ['documents'] })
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
      mimetype: z.string().exactOptional(),
      order: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      source: z.enum(['web', 'mobile', 'integration']).exactOptional(),
      task: z.string().exactOptional(),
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

export const postDocuments = os
  .route({ method: 'POST', path: '/documents/', tags: ['documents'], successStatus: 201 })
  .input(
    z.object({
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: z.url().exactOptional(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      created_by: z.url().meta({ readOnly: true }),
      description: z.string().exactOptional(),
      external_id: z.string().max(100).nullable().exactOptional(),
      file: z.url().meta({ readOnly: true }),
      file_name: z.string().meta({ readOnly: true }),
      file_upload: z.url().nullable().meta({ writeOnly: true }).exactOptional(),
      id: z.uuid().meta({ readOnly: true }),
      mimetype: z.string().meta({ readOnly: true }),
      order: z.url().nullable().exactOptional(),
      source: z.xor([SourceEnumSchema, BlankEnumSchema, NullEnumSchema]).nullable().exactOptional(),
      task: z.url().nullable().exactOptional(),
      thumbnail: z.url().meta({ readOnly: true }),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      url: z.url().meta({ readOnly: true }),
      visible_to_client: z.boolean().exactOptional(),
      visible_to_worker: z.boolean().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDocumentsBatchDelete = os
  .route({
    method: 'POST',
    path: '/documents/batch_delete/',
    tags: ['documents'],
    description: 'Available from version 2.4.2',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    z.object({
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: z.url(),
      documents: z.array(z.url()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsId = os
  .route({ method: 'GET', path: '/documents/{id}/', tags: ['documents'] })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDocumentsId = os
  .route({
    method: 'DELETE',
    path: '/documents/{id}/',
    tags: ['documents'],
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
