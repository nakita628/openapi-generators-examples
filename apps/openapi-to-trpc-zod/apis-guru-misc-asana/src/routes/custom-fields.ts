import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CustomFieldRequestSchema,
  CustomFieldResponseSchema,
  EmptyResponseSchema,
  EnumOptionInsertRequestSchema,
  EnumOptionRequestSchema,
  EnumOptionSchema,
} from '../components'

const t = initTRPC.create()

export const customFieldsRouter = t.router({
  postCustomFields: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.string().exactOptional(),
        data: CustomFieldRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CustomFieldResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomFieldsCustomFieldGid: t.procedure
    .input(
      z.object({
        custom_field_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ data: CustomFieldResponseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomFieldsCustomFieldGid: t.procedure
    .input(
      z.object({
        custom_field_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        data: CustomFieldRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: CustomFieldResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomFieldsCustomFieldGid: t.procedure
    .input(
      z.object({
        custom_field_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomFieldsCustomFieldGidEnumOptions: t.procedure
    .input(
      z.object({
        custom_field_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.string().exactOptional(),
        data: EnumOptionRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EnumOptionSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomFieldsCustomFieldGidEnumOptionsInsert: t.procedure
    .input(
      z.object({
        custom_field_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        data: EnumOptionInsertRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: EnumOptionSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
