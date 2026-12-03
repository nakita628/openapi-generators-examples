import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { HookSchema, HookTypeSchema } from '../components'

const t = initTRPC.create()

export const hooksRouter = t.router({
  getHooks: t.procedure
    .input(
      z.object({
        site_id: z.string(),
        form_id: z.string().exactOptional(),
        event: z.string().exactOptional(),
      }),
    )
    .output(z.array(HookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHooks: t.procedure
    .input(
      z.object({
        site_id: z.string(),
        id: z.string().exactOptional(),
        type: z.string().exactOptional(),
        event: z.string().exactOptional(),
        data: z.object({}).exactOptional(),
        created_at: z.string().exactOptional(),
        updated_at: z.string().exactOptional(),
        disabled: z.boolean().exactOptional(),
      }),
    )
    .output(HookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHooksHookId: t.procedure
    .input(z.object({ hook_id: z.string() }))
    .output(HookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putHooksHookId: t.procedure
    .input(
      z.object({
        hook_id: z.string(),
        id: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        type: z.string().exactOptional(),
        event: z.string().exactOptional(),
        data: z.object({}).exactOptional(),
        created_at: z.string().exactOptional(),
        updated_at: z.string().exactOptional(),
        disabled: z.boolean().exactOptional(),
      }),
    )
    .output(HookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHooksHookId: t.procedure.input(z.object({ hook_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postHooksHookIdEnable: t.procedure
    .input(z.object({ hook_id: z.string() }))
    .output(HookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHooksTypes: t.procedure
    .input(z.object({ site_id: z.string().exactOptional() }))
    .output(z.array(HookTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
