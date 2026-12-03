import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CssTemplateRestApiGetListSchema,
  CssTemplateRestApiGetSchema,
  CssTemplateRestApiPostSchema,
  CssTemplateRestApiPutSchema,
  RelatedResponseSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const cssTemplateRouter = t.router({
  getCssTemplate: t.procedure
    .output(
      z.object({
        count: z
          .number()
          .meta({ description: 'The total record count on the backend' })
          .exactOptional(),
        description_columns: z
          .object({
            column_name: z
              .string()
              .meta({
                description: 'The description for the column name. Will be translated by babel',
                examples: ['A Nice description for the column'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        ids: z
          .array(z.string())
          .meta({ description: "A list of item ids, useful when you don't know the column id" })
          .exactOptional(),
        label_columns: z
          .object({
            column_name: z
              .string()
              .meta({
                description: 'The label for the column name. Will be translated by babel',
                examples: ['A Nice label for the column'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        list_columns: z
          .array(z.string())
          .meta({ description: 'A list of columns' })
          .exactOptional(),
        list_title: z
          .string()
          .meta({
            description: 'A title to render. Will be translated by babel',
            examples: ['List Items'],
          })
          .exactOptional(),
        order_columns: z
          .array(z.string())
          .meta({ description: 'A list of allowed columns to sort' })
          .exactOptional(),
        result: z
          .array(CssTemplateRestApiGetListSchema)
          .meta({ description: 'The result from the get list query' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCssTemplate: t.procedure
    .input(CssTemplateRestApiPostSchema)
    .output(
      z.object({
        id: z.string().exactOptional(),
        result: CssTemplateRestApiPostSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCssTemplate: t.procedure
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCssTemplateInfo: t.procedure
    .output(
      z.object({
        add_columns: z.object({}).exactOptional(),
        edit_columns: z.object({}).exactOptional(),
        filters: z
          .object({
            column_name: z
              .array(
                z.object({
                  name: z
                    .string()
                    .meta({ description: 'The filter name. Will be translated by babel' })
                    .exactOptional(),
                  operator: z
                    .string()
                    .meta({ description: 'The filter operation key to use on list filters' })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        permissions: z
          .array(z.string())
          .meta({ description: 'The user permissions for this API resource' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCssTemplateRelatedColumnName: t.procedure
    .input(z.object({ column_name: z.string() }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCssTemplatePk: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(
      z.object({
        description_columns: z
          .object({
            column_name: z
              .string()
              .meta({
                description: 'The description for the column name. Will be translated by babel',
                examples: ['A Nice description for the column'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        id: z.string().meta({ description: 'The item id' }).exactOptional(),
        label_columns: z
          .object({
            column_name: z
              .string()
              .meta({
                description: 'The label for the column name. Will be translated by babel',
                examples: ['A Nice label for the column'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        result: CssTemplateRestApiGetSchema.exactOptional(),
        show_columns: z
          .array(z.string())
          .meta({ description: 'A list of columns' })
          .exactOptional(),
        show_title: z
          .string()
          .meta({
            description: 'A title to render. Will be translated by babel',
            examples: ['Show Item Details'],
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCssTemplatePk: t.procedure
    .input(
      z.object({
        pk: z.int(),
        css: z.string().nullable().exactOptional(),
        template_name: z.string().max(250).nullable().exactOptional(),
      }),
    )
    .output(z.object({ result: CssTemplateRestApiPutSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCssTemplatePk: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
