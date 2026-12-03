import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          opt_pretty: v.boolean(),
          opt_fields: v.array(v.string()),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.string(),
          data: CustomFieldRequestSchema,
        }),
      ),
    )
    .output(v.partial(v.object({ data: CustomFieldResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCustomFieldsCustomFieldGid: t.procedure
    .input(
      v.object({
        custom_field_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
      }),
    )
    .output(v.partial(v.object({ data: CustomFieldResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCustomFieldsCustomFieldGid: t.procedure
    .input(
      v.object({
        custom_field_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(CustomFieldRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: CustomFieldResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomFieldsCustomFieldGid: t.procedure
    .input(
      v.object({
        custom_field_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
      }),
    )
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomFieldsCustomFieldGidEnumOptions: t.procedure
    .input(
      v.object({
        custom_field_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.string()),
        data: v.optional(EnumOptionRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: EnumOptionSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomFieldsCustomFieldGidEnumOptionsInsert: t.procedure
    .input(
      v.object({
        custom_field_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(EnumOptionInsertRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: EnumOptionSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
