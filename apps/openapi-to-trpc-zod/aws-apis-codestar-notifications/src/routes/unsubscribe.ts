import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UnsubscribeResultSchema } from '../components'

const t = initTRPC.create()

export const unsubscribeRouter = t.router({
  postUnsubscribe: t.procedure
    .input(
      z.object({
        Arn: z
          .string()
          .regex(/^arn:aws[^:\s]*:codestar-notifications:[^:\s]+:\d{12}:notificationrule\/(.*\S)?$/)
          .meta({ description: 'The Amazon Resource Name (ARN) of the notification rule.' }),
        TargetAddress: z
          .string()
          .min(1)
          .max(320)
          .meta({
            description: 'The ARN of the Chatbot topic to unsubscribe from the notification rule.',
          }),
      }),
    )
    .output(UnsubscribeResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
