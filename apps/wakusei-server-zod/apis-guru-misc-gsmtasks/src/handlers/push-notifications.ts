import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BlankEnumSchema,
  EventEnumSchema,
  NullEnumSchema,
  PushNotificationStateEnumSchema,
} from '../components'

export const getPushNotifications = os
  .route({ method: 'GET', path: '/push_notifications/', tags: ['push_notifications'] })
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
      event__in: z.string().exactOptional(),
      external_id: z.string().exactOptional(),
      external_id__icontains: z.string().exactOptional(),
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
      id: z.string().exactOptional(),
      message: z.string().exactOptional(),
      message__icontains: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pending_at__date: z.iso.date().exactOptional(),
      pending_at__date_or_isnull: z.iso.date().exactOptional(),
      pending_at__gt: z.string().exactOptional(),
      pending_at__gt_or_isnull: z.string().exactOptional(),
      pending_at__gte: z.string().exactOptional(),
      pending_at__gte_or_isnull: z.string().exactOptional(),
      pending_at__lt: z.string().exactOptional(),
      pending_at__lt_or_isnull: z.string().exactOptional(),
      pending_at__lte: z.string().exactOptional(),
      pending_at__lte_or_isnull: z.string().exactOptional(),
      search: z.string().exactOptional(),
      state: z.enum(['queued', 'pending', 'failed', 'sent']).exactOptional(),
      state__in: z.string().exactOptional(),
      subject: z.string().exactOptional(),
      subject__icontains: z.string().exactOptional(),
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

export const postPushNotifications = os
  .route({
    method: 'POST',
    path: '/push_notifications/',
    tags: ['push_notifications'],
    successStatus: 201,
  })
  .input(
    z.object({
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: z.url(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      error: z.string().nullable().exactOptional(),
      event: z.xor([EventEnumSchema, BlankEnumSchema, NullEnumSchema]).nullable().exactOptional(),
      external_id: z.uuid().nullable().exactOptional(),
      failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      id: z.uuid().meta({ readOnly: true }),
      message: z.string(),
      notification: z.url().meta({ readOnly: true }),
      pending_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      recipient: z.url().meta({ readOnly: true }),
      sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      state: PushNotificationStateEnumSchema.meta({ readOnly: true }),
      subject: z.string().exactOptional(),
      task: z.url().meta({ readOnly: true }),
      url: z.url().meta({ readOnly: true }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPushNotificationsId = os
  .route({ method: 'GET', path: '/push_notifications/{id}/', tags: ['push_notifications'] })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPushNotificationsId = os
  .route({ method: 'PUT', path: '/push_notifications/{id}/', tags: ['push_notifications'] })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: z.url(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      error: z.string().nullable().exactOptional(),
      event: z.xor([EventEnumSchema, BlankEnumSchema, NullEnumSchema]).nullable().exactOptional(),
      external_id: z.uuid().nullable().exactOptional(),
      failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      message: z.string(),
      notification: z.url().meta({ readOnly: true }),
      pending_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      recipient: z.url().meta({ readOnly: true }),
      sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      state: PushNotificationStateEnumSchema.meta({ readOnly: true }),
      subject: z.string().exactOptional(),
      task: z.url().meta({ readOnly: true }),
      url: z.url().meta({ readOnly: true }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePushNotificationsId = os
  .route({
    method: 'DELETE',
    path: '/push_notifications/{id}/',
    tags: ['push_notifications'],
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPushNotificationsId = os
  .route({ method: 'PATCH', path: '/push_notifications/{id}/', tags: ['push_notifications'] })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: z.url().exactOptional(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      error: z.string().nullable().exactOptional(),
      event: z.xor([EventEnumSchema, BlankEnumSchema, NullEnumSchema]).nullable().exactOptional(),
      external_id: z.uuid().nullable().exactOptional(),
      failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      message: z.string().exactOptional(),
      notification: z.url().meta({ readOnly: true }).exactOptional(),
      pending_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      recipient: z.url().meta({ readOnly: true }).exactOptional(),
      sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      state: PushNotificationStateEnumSchema.meta({ readOnly: true }).exactOptional(),
      subject: z.string().exactOptional(),
      task: z.url().meta({ readOnly: true }).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPushNotificationsIdResend = os
  .route({ method: 'POST', path: '/push_notifications/{id}/resend/', tags: ['push_notifications'] })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: z.url(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      error: z.string().nullable().exactOptional(),
      event: z.xor([EventEnumSchema, BlankEnumSchema, NullEnumSchema]).nullable().exactOptional(),
      external_id: z.uuid().nullable().exactOptional(),
      failed_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      message: z.string(),
      notification: z.url().meta({ readOnly: true }),
      pending_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      recipient: z.url().meta({ readOnly: true }),
      sent_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      state: PushNotificationStateEnumSchema.meta({ readOnly: true }),
      subject: z.string().exactOptional(),
      task: z.url().meta({ readOnly: true }),
      url: z.url().meta({ readOnly: true }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
