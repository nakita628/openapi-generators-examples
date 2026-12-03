import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NewTemplateSchema, TemplateSchema } from '../components'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplates: t.procedure
    .input(z.object({ no_body: z.boolean() }))
    .output(z.object({ data: z.array(TemplateSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplates: t.procedure
    .input(NewTemplateSchema)
    .output(z.object({ data: TemplateSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesId: t.procedure
    .input(z.object({ id: z.int(), no_body: z.boolean().exactOptional() }))
    .output(z.object({ data: TemplateSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTemplatesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z.string().meta({ description: 'Name of the template' }).exactOptional(),
        type: z
          .enum(['campaign', 'campaign_visual', 'tx'])
          .meta({ description: 'Type of the template' })
          .exactOptional(),
        subject: z
          .string()
          .meta({ description: 'Subject line for the template (only for tx)' })
          .exactOptional(),
        body_source: z
          .string()
          .meta({
            description: 'JSON source for the email-builder template (only for campaign_visual)',
          })
          .exactOptional(),
        body: z.string().meta({ description: 'HTML body of the template' }).exactOptional(),
      }),
    )
    .output(z.object({ data: TemplateSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.object({ data: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesPreview: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTemplatesIdPreview: t.procedure.input(z.object({ id: z.int() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putTemplatesIdDefault: t.procedure
    .input(z.object({ id: z.int() }))
    .output(TemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
