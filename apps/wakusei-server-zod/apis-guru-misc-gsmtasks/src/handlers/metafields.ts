import { os } from '@orpc/server'
import * as z from 'zod'
import { ValueTypeEnumSchema } from '../components'

export const getMetafields = os
  .route({ method: 'GET', path: '/metafields/', tags: ['metafields'] })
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
      is_editable: z.string().exactOptional(),
      is_editable_assignee: z.string().exactOptional(),
      is_persistent: z.string().exactOptional(),
      is_required: z.string().exactOptional(),
      is_searchable: z.string().exactOptional(),
      key: z.string().exactOptional(),
      label: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      show_in_detail_view: z.string().exactOptional(),
      show_in_list_view: z.string().exactOptional(),
      show_in_mobile_app: z.string().exactOptional(),
      show_in_pod: z.string().exactOptional(),
      show_when_task_type_assignment: z.string().exactOptional(),
      show_when_task_type_drop_off: z.string().exactOptional(),
      show_when_task_type_pick_up: z.string().exactOptional(),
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
      value_type: z.enum(['string', 'integer', 'decimal', 'choice']).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMetafields = os
  .route({ method: 'POST', path: '/metafields/', tags: ['metafields'], successStatus: 201 })
  .input(
    z.object({
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: z.url(),
      choices: z.array(z.string().max(100)).nullable().exactOptional(),
      choices_url: z.url().max(200).nullable().exactOptional(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      field_name: z.string().meta({ readOnly: true }),
      id: z.uuid().meta({ readOnly: true }),
      is_editable: z.boolean().meta({ description: 'Editable by manager' }).exactOptional(),
      is_editable_assignee: z
        .boolean()
        .meta({ description: 'Editable by assignee' })
        .exactOptional(),
      is_persistent: z
        .boolean()
        .meta({ description: 'Metadata, that will be copied to on recurrence.' })
        .exactOptional(),
      is_required: z.boolean().exactOptional(),
      is_searchable: z.boolean().exactOptional(),
      key: z
        .string()
        .regex(/[a-z0-9]+$/)
        .max(20),
      label: z.string().max(40).exactOptional(),
      namespace: z
        .string()
        .regex(/[a-z0-9]+$/)
        .max(20)
        .default('gsmtasks')
        .exactOptional(),
      ordering: z.int().min(0).max(2147483647).exactOptional(),
      show_in_detail_view: z.boolean().exactOptional(),
      show_in_list_view: z.boolean().exactOptional(),
      show_in_mobile_app: z.boolean().exactOptional(),
      show_in_pod: z.boolean().exactOptional(),
      show_when_task_type_assignment: z.boolean().exactOptional(),
      show_when_task_type_drop_off: z.boolean().exactOptional(),
      show_when_task_type_pick_up: z.boolean().exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      url: z.url().meta({ readOnly: true }),
      value_type: ValueTypeEnumSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetafieldsId = os
  .route({ method: 'GET', path: '/metafields/{id}/', tags: ['metafields'] })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMetafieldsId = os
  .route({ method: 'PUT', path: '/metafields/{id}/', tags: ['metafields'] })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: z.url(),
      choices: z.array(z.string().max(100)).nullable().exactOptional(),
      choices_url: z.url().max(200).nullable().exactOptional(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      field_name: z.string().meta({ readOnly: true }),
      is_editable: z.boolean().meta({ description: 'Editable by manager' }).exactOptional(),
      is_editable_assignee: z
        .boolean()
        .meta({ description: 'Editable by assignee' })
        .exactOptional(),
      is_persistent: z
        .boolean()
        .meta({ description: 'Metadata, that will be copied to on recurrence.' })
        .exactOptional(),
      is_required: z.boolean().exactOptional(),
      is_searchable: z.boolean().exactOptional(),
      key: z
        .string()
        .regex(/[a-z0-9]+$/)
        .max(20),
      label: z.string().max(40).exactOptional(),
      namespace: z
        .string()
        .regex(/[a-z0-9]+$/)
        .max(20)
        .default('gsmtasks')
        .exactOptional(),
      ordering: z.int().min(0).max(2147483647).exactOptional(),
      show_in_detail_view: z.boolean().exactOptional(),
      show_in_list_view: z.boolean().exactOptional(),
      show_in_mobile_app: z.boolean().exactOptional(),
      show_in_pod: z.boolean().exactOptional(),
      show_when_task_type_assignment: z.boolean().exactOptional(),
      show_when_task_type_drop_off: z.boolean().exactOptional(),
      show_when_task_type_pick_up: z.boolean().exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      url: z.url().meta({ readOnly: true }),
      value_type: ValueTypeEnumSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMetafieldsId = os
  .route({
    method: 'DELETE',
    path: '/metafields/{id}/',
    tags: ['metafields'],
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMetafieldsId = os
  .route({ method: 'PATCH', path: '/metafields/{id}/', tags: ['metafields'] })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: z.url().exactOptional(),
      choices: z.array(z.string().max(100)).nullable().exactOptional(),
      choices_url: z.url().max(200).nullable().exactOptional(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      field_name: z.string().meta({ readOnly: true }).exactOptional(),
      is_editable: z.boolean().meta({ description: 'Editable by manager' }).exactOptional(),
      is_editable_assignee: z
        .boolean()
        .meta({ description: 'Editable by assignee' })
        .exactOptional(),
      is_persistent: z
        .boolean()
        .meta({ description: 'Metadata, that will be copied to on recurrence.' })
        .exactOptional(),
      is_required: z.boolean().exactOptional(),
      is_searchable: z.boolean().exactOptional(),
      key: z
        .string()
        .regex(/[a-z0-9]+$/)
        .max(20)
        .exactOptional(),
      label: z.string().max(40).exactOptional(),
      namespace: z
        .string()
        .regex(/[a-z0-9]+$/)
        .max(20)
        .default('gsmtasks')
        .exactOptional(),
      ordering: z.int().min(0).max(2147483647).exactOptional(),
      show_in_detail_view: z.boolean().exactOptional(),
      show_in_list_view: z.boolean().exactOptional(),
      show_in_mobile_app: z.boolean().exactOptional(),
      show_in_pod: z.boolean().exactOptional(),
      show_when_task_type_assignment: z.boolean().exactOptional(),
      show_when_task_type_drop_off: z.boolean().exactOptional(),
      show_when_task_type_pick_up: z.boolean().exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      value_type: ValueTypeEnumSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
