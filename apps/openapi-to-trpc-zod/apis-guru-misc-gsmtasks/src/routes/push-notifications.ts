import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BlankEnumSchema,
  EventEnumSchema,
  NullEnumSchema,
  PaginatedPushNotificationListSchema,
  PushNotificationSchema,
  PushNotificationStateEnumSchema,
} from '../components'

const t = initTRPC.create()

export const pushNotificationsRouter = t.router({
  getPushNotifications: t.procedure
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
        cursor: z.int().exactOptional(),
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
        page_size: z.int().exactOptional(),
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
    .output(PaginatedPushNotificationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPushNotifications: t.procedure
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
    .output(PushNotificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPushNotificationsId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .output(PushNotificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPushNotificationsId: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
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
    .output(PushNotificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePushNotificationsId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPushNotificationsId: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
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
    .output(PushNotificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPushNotificationsIdResend: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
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
    .output(PushNotificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
