import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EditableTemplateSchema,
  PaginationSchema,
  RenderedTemplateSchema,
  StatusUpdateTemplateInputSchema,
  TemplateSchema,
} from '../components'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplates: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.boolean().default(false).exactOptional(),
        query: z.string().exactOptional(),
        template_type: z.string().default('status_update').exactOptional(),
        sort_by: z
          .enum([
            'name',
            'name:asc',
            'name:desc',
            'created_at',
            'created_at:asc',
            'created_at:desc',
          ])
          .default('created_at:asc')
          .exactOptional(),
      }),
    )
    .output(z.intersection(PaginationSchema, z.object({ templates: z.array(TemplateSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplates: t.procedure
    .input(z.object({ template: EditableTemplateSchema }))
    .output(z.object({ template: TemplateSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ template: TemplateSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTemplatesId: t.procedure
    .input(z.object({ id: z.string(), template: EditableTemplateSchema }))
    .output(z.object({ template: TemplateSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTemplatesIdRender: t.procedure
    .input(z.object({ id: z.string(), body: z.xor([StatusUpdateTemplateInputSchema]) }))
    .output(RenderedTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesFields: t.procedure
    .output(
      z.object({
        fields: z.array(
          z.object({
            data_type: z
              .enum(['boolean', 'integer', 'float', 'string', 'datetime', 'url'])
              .meta({ description: 'The kind of data the template field is allowed to contain.' })
              .exactOptional(),
            default_value: z
              .string()
              .nullable()
              .meta({ description: 'The default value of the template field.' })
              .exactOptional(),
            description: z
              .string()
              .nullable()
              .meta({ description: 'A short description of the template field.' })
              .exactOptional(),
            domain_name: z
              .object({ order: z.int().exactOptional(), summary: z.string().exactOptional() })
              .exactOptional(),
            example: z
              .string()
              .nullable()
              .meta({ description: 'An example value for the template field.' })
              .exactOptional(),
            keyword: z.string().nullable().exactOptional(),
            summary: z
              .string()
              .meta({ description: 'A short summary of the template field.' })
              .exactOptional(),
            type: z
              .enum(['standard_field', 'custom_field'])
              .meta({ description: 'The type of template field.' })
              .exactOptional(),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
