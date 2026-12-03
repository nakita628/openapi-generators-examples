import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FormRuleSchema, PaginatedFormRuleListSchema } from '../components'

const t = initTRPC.create()

export const formrulesRouter = t.router({
  getFormrules: t.procedure
    .input(
      z.object({
        account: z.string().exactOptional(),
        cursor: z.int().exactOptional(),
        format: z.enum(['json', 'xlsx']).exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedFormRuleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFormrules: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        account: z.url(),
        edit_url: z.url().max(200),
        id: z.uuid().meta({ readOnly: true }),
        is_active: z.boolean().exactOptional(),
        name: z.string().max(50),
        pdf_url: z.url().max(200).nullable().exactOptional(),
        rules: z.record(z.string(), z.any()),
        url: z.url().meta({ readOnly: true }),
        view_url: z.url().max(200).nullable().exactOptional(),
      }),
    )
    .output(FormRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFormrulesId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .output(FormRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFormrulesId: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
        account: z.url(),
        edit_url: z.url().max(200),
        is_active: z.boolean().exactOptional(),
        name: z.string().max(50),
        pdf_url: z.url().max(200).nullable().exactOptional(),
        rules: z.record(z.string(), z.any()),
        url: z.url().meta({ readOnly: true }),
        view_url: z.url().max(200).nullable().exactOptional(),
      }),
    )
    .output(FormRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFormrulesId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFormrulesId: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        id: z.uuid(),
        account: z.url().exactOptional(),
        edit_url: z.url().max(200).exactOptional(),
        is_active: z.boolean().exactOptional(),
        name: z.string().max(50).exactOptional(),
        pdf_url: z.url().max(200).nullable().exactOptional(),
        rules: z.record(z.string(), z.any()).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        view_url: z.url().max(200).nullable().exactOptional(),
      }),
    )
    .output(FormRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
