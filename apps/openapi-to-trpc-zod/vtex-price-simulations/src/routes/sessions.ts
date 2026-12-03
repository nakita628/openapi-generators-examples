import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const sessionsRouter = t.router({
  postSessions: t.procedure
    .input(
      z
        .object({
          public: z
            .object({
              customSessionKeys: z
                .object({
                  value: z
                    .string()
                    .default('')
                    .meta({ description: 'Order Configuration criteria' }),
                })
                .default({ value: '{"state":"ES","orderType":"res"}' })
                .meta({
                  description: 'Contains every schema criteria. This is a serialized JSON object',
                }),
            })
            .meta({ description: 'Object to register session criteria' }),
        })
        .meta({ description: '' }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
