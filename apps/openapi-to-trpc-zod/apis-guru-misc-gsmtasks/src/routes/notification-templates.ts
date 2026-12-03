import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BlankEnumSchema,
  EventEnumSchema,
  NotificationTemplateSchema,
  NullEnumSchema,
  PaginatedNotificationTemplateListSchema,
  RecipientEnumSchema,
  RenderRequestSchema,
  TaskCategoryEnumSchema,
  TaskStateEnumSchema,
} from '../components'

const t = initTRPC.create()

export const notificationTemplatesRouter = t.router({
  getNotificationTemplates: t.procedure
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
        is_active: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
        recipient: z.enum(['account', 'assignee', 'orderer', 'contact', 'client']).exactOptional(),
        search: z.string().exactOptional(),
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
    .output(PaginatedNotificationTemplateListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationTemplates: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        account: z.url(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        email_reply_to: z.email().max(254).exactOptional(),
        emails: z.array(z.email().max(254)).exactOptional(),
        event: z.xor([EventEnumSchema, BlankEnumSchema]).exactOptional(),
        id: z.uuid().meta({ readOnly: true }),
        is_active: z.boolean().exactOptional(),
        message: z.string(),
        name: z.string().max(100),
        phones: z.array(z.string().max(128)).exactOptional(),
        recipient: z
          .xor([RecipientEnumSchema, BlankEnumSchema, NullEnumSchema])
          .nullable()
          .exactOptional(),
        scheduled_time_change: z.boolean().exactOptional(),
        state: z.xor([TaskStateEnumSchema, BlankEnumSchema]).exactOptional(),
        task_category: z
          .xor([TaskCategoryEnumSchema, BlankEnumSchema, NullEnumSchema])
          .nullable()
          .exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
        via_app: z.boolean().exactOptional(),
        via_email: z.boolean().exactOptional(),
        via_sms: z.boolean().exactOptional(),
      }),
    )
    .output(NotificationTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationTemplatesId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .output(NotificationTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationTemplatesId: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
        account: z.url(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        email_reply_to: z.email().max(254).exactOptional(),
        emails: z.array(z.email().max(254)).exactOptional(),
        event: z.xor([EventEnumSchema, BlankEnumSchema]).exactOptional(),
        is_active: z.boolean().exactOptional(),
        message: z.string(),
        name: z.string().max(100),
        phones: z.array(z.string().max(128)).exactOptional(),
        recipient: z
          .xor([RecipientEnumSchema, BlankEnumSchema, NullEnumSchema])
          .nullable()
          .exactOptional(),
        scheduled_time_change: z.boolean().exactOptional(),
        state: z.xor([TaskStateEnumSchema, BlankEnumSchema]).exactOptional(),
        task_category: z
          .xor([TaskCategoryEnumSchema, BlankEnumSchema, NullEnumSchema])
          .nullable()
          .exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
        via_app: z.boolean().exactOptional(),
        via_email: z.boolean().exactOptional(),
        via_sms: z.boolean().exactOptional(),
      }),
    )
    .output(NotificationTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationTemplatesId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNotificationTemplatesId: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
        account: z.url().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        email_reply_to: z.email().max(254).exactOptional(),
        emails: z.array(z.email().max(254)).exactOptional(),
        event: z.xor([EventEnumSchema, BlankEnumSchema]).exactOptional(),
        is_active: z.boolean().exactOptional(),
        message: z.string().exactOptional(),
        name: z.string().max(100).exactOptional(),
        phones: z.array(z.string().max(128)).exactOptional(),
        recipient: z
          .xor([RecipientEnumSchema, BlankEnumSchema, NullEnumSchema])
          .nullable()
          .exactOptional(),
        scheduled_time_change: z.boolean().exactOptional(),
        state: z.xor([TaskStateEnumSchema, BlankEnumSchema]).exactOptional(),
        task_category: z
          .xor([TaskCategoryEnumSchema, BlankEnumSchema, NullEnumSchema])
          .nullable()
          .exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        via_app: z.boolean().exactOptional(),
        via_email: z.boolean().exactOptional(),
        via_sms: z.boolean().exactOptional(),
      }),
    )
    .output(NotificationTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationTemplatesIdRender: t.procedure
    .input(
      z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid(), task: z.url() }),
    )
    .output(RenderRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
