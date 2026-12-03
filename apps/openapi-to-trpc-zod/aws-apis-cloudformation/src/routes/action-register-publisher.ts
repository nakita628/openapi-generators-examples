import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionRegisterPublisherRouter = t.router({
  getActionRegisterPublisher: t.procedure
    .input(
      z.object({
        AcceptTermsAndConditions: z.boolean().exactOptional(),
        ConnectionArn: z
          .string()
          .regex(/arn:aws(-[\w]+)*:.+:.+:[0-9]{12}:.+/)
          .min(1)
          .max(256)
          .exactOptional(),
        Action: z.literal('RegisterPublisher'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRegisterPublisher: t.procedure
    .input(z.object({ Action: z.literal('RegisterPublisher'), Version: z.literal('2010-05-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
