import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaginatedTaskFormListSchema, TaskFormSchema } from '../components'

const t = initTRPC.create()

export const taskFormsRouter = t.router({
  getTaskForms: t.procedure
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
        cursor: z.int().exactOptional(),
        format: z.enum(['json', 'xlsx']).exactOptional(),
        page_size: z.int().exactOptional(),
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
    .output(PaginatedTaskFormListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTaskForms: t.procedure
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
    .output(TaskFormSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaskFormsId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .output(TaskFormSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTaskFormsId: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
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
    .output(TaskFormSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTaskFormsId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTaskFormsId: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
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
    .output(TaskFormSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
