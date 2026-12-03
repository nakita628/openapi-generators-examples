import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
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
    .input(z.object({ id: z.string() }))
    .output(ResponseOkTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTemplatesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        fields: z.array(
          z.xor([
            z.intersection(DateFieldSchema, z.object({ type: z.literal('date') })),
            z.intersection(TextFieldSchema, z.object({ type: z.literal('text') })),
            z.intersection(ImageFieldSchema, z.object({ type: z.literal('image') })),
            z.intersection(CheckBoxFieldSchema, z.object({ type: z.literal('check') })),
          ]),
        ),
        name: z.string().exactOptional(),
      }),
    )
    .output(ResponseOkTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTemplatesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ResponseOkNoneTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTemplatesIdFile: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ResponseOkHttpUrlSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTemplatesIdFill: t.procedure
    .input(z.object({ id: z.string(), data: z.object({}).default({}).exactOptional() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
