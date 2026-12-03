import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        total: v.optional(v.boolean(), false),
        query: v.optional(v.string()),
        template_type: v.optional(v.string(), 'status_update'),
        sort_by: v.optional(
          v.picklist([
            'name',
            'name:asc',
            'name:desc',
            'created_at',
            'created_at:asc',
            'created_at:desc',
          ]),
          'created_at:asc',
        ),
      }),
    )
    .output(v.intersect([PaginationSchema, v.object({ templates: v.array(TemplateSchema) })]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplates: t.procedure
    .input(v.object({ template: EditableTemplateSchema }))
    .output(v.object({ template: TemplateSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({ template: TemplateSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTemplatesId: t.procedure
    .input(v.object({ id: v.string(), template: EditableTemplateSchema }))
    .output(v.object({ template: TemplateSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTemplatesIdRender: t.procedure
    .input(v.object({ id: v.string(), body: v.union([StatusUpdateTemplateInputSchema]) }))
    .output(RenderedTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesFields: t.procedure
    .output(
      v.object({
        fields: v.array(
          v.partial(
            v.object({
              data_type: v.pipe(
                v.picklist(['boolean', 'integer', 'float', 'string', 'datetime', 'url']),
                v.description('The kind of data the template field is allowed to contain.'),
              ),
              default_value: v.pipe(
                v.nullable(v.string()),
                v.description('The default value of the template field.'),
              ),
              description: v.pipe(
                v.nullable(v.string()),
                v.description('A short description of the template field.'),
              ),
              domain_name: v.partial(
                v.object({ order: v.pipe(v.number(), v.integer()), summary: v.string() }),
              ),
              example: v.pipe(
                v.nullable(v.string()),
                v.description('An example value for the template field.'),
              ),
              keyword: v.nullable(v.string()),
              summary: v.pipe(v.string(), v.description('A short summary of the template field.')),
              type: v.pipe(
                v.picklist(['standard_field', 'custom_field']),
                v.description('The type of template field.'),
              ),
            }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
