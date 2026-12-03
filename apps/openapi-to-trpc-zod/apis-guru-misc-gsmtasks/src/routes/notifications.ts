import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AssigneeProximityEnumSchema,
  BlankEnumSchema,
  EventEnumSchema,
  MethodEnumSchema,
  NotificationSchema,
  NullEnumSchema,
  PaginatedNotificationListSchema,
  RecipientEnumSchema,
  TaskStateEnumSchema,
} from '../components'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  getNotifications: t.procedure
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
        format: z.enum(['json', 'xlsx']).exactOptional(),
        ordering: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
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
    .output(PaginatedNotificationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotifications: t.procedure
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
    .output(NotificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .output(NotificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
