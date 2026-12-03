import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AssigneeProximityEnumSchema,
  BlankEnumSchema,
  EventEnumSchema,
  MethodEnumSchema,
  NullEnumSchema,
  RecipientEnumSchema,
  TaskStateEnumSchema,
} from '../components'

export const getNotifications = os
  .route({ method: 'GET', path: '/notifications/', tags: ['notifications'] })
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
      event: z
        .enum([
          'create',
          'assign',
          'unassign',
          'reject',
          'accept',
          'unaccept',
          'transit',
          'activate',
          'complete',
          'fail',
          'cancel',
          'assignee_near',
          'assignee_away',
          'updated',
        ])
        .exactOptional(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      ordering: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      recipient: z.enum(['account', 'assignee', 'orderer', 'contact', 'client']).exactOptional(),
      search: z.string().exactOptional(),
      sent_at__date: z.iso.date().exactOptional(),
      sent_at__date_or_isnull: z.iso.date().exactOptional(),
      sent_at__gt: z.string().exactOptional(),
      sent_at__gt_or_isnull: z.string().exactOptional(),
      sent_at__gte: z.string().exactOptional(),
      sent_at__gte_or_isnull: z.string().exactOptional(),
      sent_at__lt: z.string().exactOptional(),
      sent_at__lt_or_isnull: z.string().exactOptional(),
      sent_at__lte: z.string().exactOptional(),
      sent_at__lte_or_isnull: z.string().exactOptional(),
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
      via_app: z.string().exactOptional(),
      via_email: z.string().exactOptional(),
      via_sms: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNotifications = os
  .route({ method: 'POST', path: '/notifications/', tags: ['notifications'], successStatus: 201 })
  .input(
    z.object({
      format: z.enum(['json', 'xlsx']).exactOptional(),
      add_tracking_link: z.boolean().exactOptional(),
      assignee_proximity: z
        .xor([AssigneeProximityEnumSchema, BlankEnumSchema, NullEnumSchema])
        .nullable()
        .exactOptional(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      emails: z.array(z.email()).nullable().exactOptional(),
      event: z.xor([EventEnumSchema, BlankEnumSchema, NullEnumSchema]).nullable().exactOptional(),
      id: z.uuid().meta({ readOnly: true }),
      message: z.string().exactOptional(),
      method: MethodEnumSchema.meta({ readOnly: true }),
      phones: z.array(z.string().max(128)).exactOptional(),
      recipient: z
        .xor([RecipientEnumSchema, BlankEnumSchema, NullEnumSchema])
        .nullable()
        .exactOptional(),
      sent_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      sms_count: z.int().meta({ readOnly: true }),
      state: z
        .xor([TaskStateEnumSchema, BlankEnumSchema, NullEnumSchema])
        .nullable()
        .exactOptional(),
      task: z.url(),
      template: z.url().nullable().exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      url: z.url().meta({ readOnly: true }),
      via_app: z.boolean().meta({ readOnly: true }),
      via_email: z.boolean().meta({ readOnly: true }),
      via_sms: z.boolean().meta({ readOnly: true }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNotificationsId = os
  .route({ method: 'GET', path: '/notifications/{id}/', tags: ['notifications'] })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
