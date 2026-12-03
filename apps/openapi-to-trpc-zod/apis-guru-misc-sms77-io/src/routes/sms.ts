import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const smsRouter = t.router({
  postSms: t.procedure
    .input(
      z.object({
        text: z.string(),
        to: z.string(),
        from: z.string().exactOptional(),
        foreign_id: z
          .string()
          .regex(/^[A-Z|a-z|0-9|.|\-|_|@]+/)
          .exactOptional(),
        label: z
          .string()
          .regex(/^[A-Z|a-z|0-9|.|\-|_|@]+/)
          .exactOptional(),
        udh: z.string().exactOptional(),
        delay: z.string().exactOptional(),
        debug: z
          .union([z.literal(1), z.literal(0)])
          .default(0)
          .exactOptional(),
        no_reload: z
          .union([z.literal(1), z.literal(0)])
          .default(0)
          .exactOptional(),
        unicode: z
          .union([z.literal(1), z.literal(0)])
          .default(0)
          .exactOptional(),
        flash: z
          .union([z.literal(1), z.literal(0)])
          .default(0)
          .exactOptional(),
        utf8: z
          .union([z.literal(1), z.literal(0)])
          .default(0)
          .exactOptional(),
        details: z
          .union([z.literal(1), z.literal(0)])
          .default(0)
          .exactOptional(),
        return_msg_id: z
          .union([z.literal(1), z.literal(0)])
          .default(0)
          .exactOptional(),
        json: z
          .union([z.literal(1), z.literal(0)])
          .default(0)
          .exactOptional(),
        performance_tracking: z
          .union([z.literal(1), z.literal(0)])
          .default(0)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        balance: z.float32().exactOptional(),
        debug: z.string().exactOptional(),
        messages: z
          .array(
            z.object({
              encoding: z.string().exactOptional(),
              error: z.string().exactOptional(),
              error_text: z.string().exactOptional(),
              id: z.string().exactOptional(),
              messages: z.array(z.string()).exactOptional(),
              parts: z.int().exactOptional(),
              price: z.int().exactOptional(),
              recipient: z.string().exactOptional(),
              sender: z.string().exactOptional(),
              success: z.boolean().exactOptional(),
              text: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        sms_type: z.enum(['economy', 'direct']).exactOptional(),
        success: z.string().exactOptional(),
        total_price: z.float32().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
