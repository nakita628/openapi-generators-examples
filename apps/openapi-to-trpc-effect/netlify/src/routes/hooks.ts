import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { HookSchema, HookTypeSchema } from '../components'

const t = initTRPC.create()

export const hooksRouter = t.router({
  getHooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          form_id: Schema.optionalKey(Schema.String),
          event: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(HookSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          site_id: Schema.String,
          id: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          event: Schema.optionalKey(Schema.String),
          data: Schema.optionalKey(Schema.Struct({})),
          created_at: Schema.optionalKey(Schema.String),
          updated_at: Schema.optionalKey(Schema.String),
          disabled: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHooksHookId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hook_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(HookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putHooksHookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hook_id: Schema.String,
          id: Schema.optionalKey(Schema.String),
          site_id: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          event: Schema.optionalKey(Schema.String),
          data: Schema.optionalKey(Schema.Struct({})),
          created_at: Schema.optionalKey(Schema.String),
          updated_at: Schema.optionalKey(Schema.String),
          disabled: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHooksHookId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hook_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHooksHookIdEnable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ hook_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(HookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHooksTypes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ site_id: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(HookTypeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
