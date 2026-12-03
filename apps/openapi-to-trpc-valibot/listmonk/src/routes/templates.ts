import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NewTemplateSchema, TemplateSchema } from '../components'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplates: t.procedure
    .input(v.object({ no_body: v.boolean() }))
    .output(v.partial(v.object({ data: v.array(TemplateSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplates: t.procedure
    .input(NewTemplateSchema)
    .output(v.partial(v.object({ data: TemplateSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), no_body: v.optional(v.boolean()) }))
    .output(v.partial(v.object({ data: TemplateSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTemplatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.optional(v.pipe(v.string(), v.description('Name of the template'))),
        type: v.optional(
          v.pipe(
            v.picklist(['campaign', 'campaign_visual', 'tx']),
            v.description('Type of the template'),
          ),
        ),
        subject: v.optional(
          v.pipe(v.string(), v.description('Subject line for the template (only for tx)')),
        ),
        body_source: v.optional(
          v.pipe(
            v.string(),
            v.description('JSON source for the email-builder template (only for campaign_visual)'),
          ),
        ),
        body: v.optional(v.pipe(v.string(), v.description('HTML body of the template'))),
      }),
    )
    .output(v.partial(v.object({ data: TemplateSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ data: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesPreview: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTemplatesIdPreview: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTemplatesIdDefault: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(TemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
