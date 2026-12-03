import { os } from '@orpc/server'
import * as z from 'zod'

export const getTaskForms = os
  .route({ method: 'GET', path: '/task_forms/', tags: ['task_forms'] })
  .input(
    z.object({
      completed: z.string().exactOptional(),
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

export const postTaskForms = os
  .route({ method: 'POST', path: '/task_forms/', tags: ['task_forms'], successStatus: 201 })
  .input(
    z.object({
      format: z.enum(['json', 'xlsx']).exactOptional(),
      completed: z.boolean().exactOptional(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      edit_url: z.url().max(200),
      id: z.uuid().meta({ readOnly: true }),
      link: z.url().meta({ readOnly: true }),
      name: z.string().max(50),
      pdf_url: z.url().max(200).exactOptional(),
      task: z.url(),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      url: z.url().meta({ readOnly: true }),
      view_url: z.url().max(200).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTaskFormsId = os
  .route({ method: 'GET', path: '/task_forms/{id}/', tags: ['task_forms'] })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTaskFormsId = os
  .route({ method: 'PUT', path: '/task_forms/{id}/', tags: ['task_forms'] })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      completed: z.boolean().exactOptional(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      edit_url: z.url().max(200),
      link: z.url().meta({ readOnly: true }),
      name: z.string().max(50),
      pdf_url: z.url().max(200).exactOptional(),
      task: z.url(),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      url: z.url().meta({ readOnly: true }),
      view_url: z.url().max(200).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTaskFormsId = os
  .route({
    method: 'DELETE',
    path: '/task_forms/{id}/',
    tags: ['task_forms'],
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTaskFormsId = os
  .route({ method: 'PATCH', path: '/task_forms/{id}/', tags: ['task_forms'] })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      completed: z.boolean().exactOptional(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      edit_url: z.url().max(200).exactOptional(),
      link: z.url().meta({ readOnly: true }).exactOptional(),
      name: z.string().max(50).exactOptional(),
      pdf_url: z.url().max(200).exactOptional(),
      task: z.url().exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      view_url: z.url().max(200).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
