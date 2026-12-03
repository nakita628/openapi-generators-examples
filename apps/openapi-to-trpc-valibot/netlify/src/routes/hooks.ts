import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { HookSchema, HookTypeSchema } from '../components'

const t = initTRPC.create()

export const hooksRouter = t.router({
  getHooks: t.procedure
    .input(
      v.object({
        site_id: v.string(),
        form_id: v.optional(v.string()),
        event: v.optional(v.string()),
      }),
    )
    .output(v.array(HookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHooks: t.procedure
    .input(
      v.object({
        site_id: v.string(),
        id: v.optional(v.string()),
        type: v.optional(v.string()),
        event: v.optional(v.string()),
        data: v.optional(v.object({})),
        created_at: v.optional(v.string()),
        updated_at: v.optional(v.string()),
        disabled: v.optional(v.boolean()),
      }),
    )
    .output(HookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHooksHookId: t.procedure
    .input(v.object({ hook_id: v.string() }))
    .output(HookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putHooksHookId: t.procedure
    .input(
      v.object({
        hook_id: v.string(),
        id: v.optional(v.string()),
        site_id: v.optional(v.string()),
        type: v.optional(v.string()),
        event: v.optional(v.string()),
        data: v.optional(v.object({})),
        created_at: v.optional(v.string()),
        updated_at: v.optional(v.string()),
        disabled: v.optional(v.boolean()),
      }),
    )
    .output(HookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHooksHookId: t.procedure.input(v.object({ hook_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postHooksHookIdEnable: t.procedure
    .input(v.object({ hook_id: v.string() }))
    .output(HookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHooksTypes: t.procedure
    .input(v.partial(v.object({ site_id: v.string() })))
    .output(v.array(HookTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
