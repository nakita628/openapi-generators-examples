import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AnnotationLayerRestApiGetListSchema,
  AnnotationLayerRestApiGetSchema,
  AnnotationLayerRestApiPostSchema,
  AnnotationLayerRestApiPutSchema,
  AnnotationRestApiGetListSchema,
  AnnotationRestApiGetSchema,
  AnnotationRestApiPostSchema,
  AnnotationRestApiPutSchema,
  RelatedResponseSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const annotationLayerRouter = t.router({
  getAnnotationLayer: t.procedure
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
          .array(AnnotationLayerRestApiGetListSchema)
          .meta({ description: 'The result from the get list query' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnnotationLayer: t.procedure
    .input(AnnotationLayerRestApiPostSchema)
    .output(
      z.object({
        id: z.number().exactOptional(),
        result: AnnotationLayerRestApiPostSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAnnotationLayer: t.procedure
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnotationLayerInfo: t.procedure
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
  getAnnotationLayerRelatedColumnName: t.procedure
    .input(z.object({ column_name: z.string() }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnotationLayerPk: t.procedure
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
        result: AnnotationLayerRestApiGetSchema.exactOptional(),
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
  putAnnotationLayerPk: t.procedure
    .input(
      z.object({
        pk: z.int(),
        descr: z
          .string()
          .meta({ description: 'Give a description for this annotation layer' })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .max(250)
          .meta({ description: 'The annotation layer name' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z.number().exactOptional(),
        result: AnnotationLayerRestApiPutSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAnnotationLayerPk: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnotationLayerPkAnnotation: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(
      z.object({
        count: z
          .number()
          .meta({ description: 'The total record count on the backend' })
          .exactOptional(),
        ids: z.array(z.string()).meta({ description: 'A list of annotation ids' }).exactOptional(),
        result: z
          .array(AnnotationRestApiGetListSchema)
          .meta({ description: 'The result from the get list query' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnnotationLayerPkAnnotation: t.procedure
    .input(
      z.object({
        pk: z.int(),
        end_dttm: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The annotation end date time' })
          .exactOptional(),
        json_metadata: z.string().nullable().meta({ description: 'JSON metadata' }).exactOptional(),
        long_descr: z
          .string()
          .nullable()
          .meta({ description: 'A long description' })
          .exactOptional(),
        short_descr: z
          .string()
          .min(1)
          .max(500)
          .meta({ description: 'A short description' })
          .exactOptional(),
        start_dttm: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The annotation start date time' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z.number().exactOptional(),
        result: AnnotationRestApiPostSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAnnotationLayerPkAnnotation: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnotationLayerPkAnnotationAnnotationId: t.procedure
    .input(z.object({ pk: z.int(), annotation_id: z.int() }))
    .output(
      z.object({
        id: z.string().meta({ description: 'The item id' }).exactOptional(),
        result: AnnotationRestApiGetSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAnnotationLayerPkAnnotationAnnotationId: t.procedure
    .input(
      z.object({
        pk: z.int(),
        annotation_id: z.int(),
        end_dttm: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The annotation end date time' })
          .exactOptional(),
        json_metadata: z.string().meta({ description: 'JSON metadata' }).exactOptional(),
        long_descr: z.string().meta({ description: 'A long description' }).exactOptional(),
        short_descr: z
          .string()
          .min(1)
          .max(500)
          .meta({ description: 'A short description' })
          .exactOptional(),
        start_dttm: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The annotation start date time' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z.number().exactOptional(),
        result: AnnotationRestApiPutSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAnnotationLayerPkAnnotationAnnotationId: t.procedure
    .input(z.object({ pk: z.int(), annotation_id: z.int() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
