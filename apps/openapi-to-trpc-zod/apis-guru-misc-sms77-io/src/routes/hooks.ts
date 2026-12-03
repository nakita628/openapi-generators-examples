import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const hooksRouter = t.router({
  getHooks: t.procedure
    .input(z.object({ action: z.literal('read') }))
    .output(
      z.object({
        hooks: z
          .array(
            z.object({
              created: z.string().exactOptional(),
              event_type: z.string().exactOptional(),
              id: z.string().exactOptional(),
              request_method: z.string().exactOptional(),
              target_url: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHooks: t.procedure
    .input(
      z.object({
        action: z.enum(['subscribe', 'unsubscribe']),
        id: z.int().exactOptional(),
        target_url: z.string().exactOptional(),
        event_type: z.enum(['all', 'sms_mo', 'dlr', 'voice_status']).exactOptional(),
        request_method: z.enum(['POST', 'JSON', 'GET']).default('POST').exactOptional(),
      }),
    )
    .output(z.object({ id: z.int().exactOptional(), success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
