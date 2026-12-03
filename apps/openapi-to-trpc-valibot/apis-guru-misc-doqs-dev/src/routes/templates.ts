import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CheckBoxFieldSchema,
  DateFieldSchema,
  ImageFieldSchema,
  ResponseOkHttpUrlSchema,
  ResponseOkListAppsApiRoutesTemplatesTemplateSchema,
  ResponseOkNoneTypeSchema,
  ResponseOkTemplateSchema,
  TextFieldSchema,
} from '../components'

const t = initTRPC.create()

export const templatesRouter = t.router({
  getTemplates: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      }),
    )
    .output(ResponseOkListAppsApiRoutesTemplatesTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplates: t.procedure.output(ResponseOkTemplateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTemplatesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ResponseOkTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTemplatesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        fields: v.array(
          v.union([
            v.intersect([DateFieldSchema, v.object({ type: v.literal('date') })]),
            v.intersect([TextFieldSchema, v.object({ type: v.literal('text') })]),
            v.intersect([ImageFieldSchema, v.object({ type: v.literal('image') })]),
            v.intersect([CheckBoxFieldSchema, v.object({ type: v.literal('check') })]),
          ]),
        ),
        name: v.optional(v.string()),
      }),
    )
    .output(ResponseOkTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ResponseOkNoneTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesIdFile: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ResponseOkHttpUrlSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesIdFill: t.procedure
    .input(v.object({ id: v.string(), data: v.optional(v.object({}), {}) }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
