import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LogicalResourceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteStackRouter = t.router({
  getActionDeleteStack: t.procedure
    .input(
      z.object({
        StackName: z.string(),
        RetainResources: z.array(LogicalResourceIdSchema).exactOptional(),
        RoleARN: z.string().min(20).max(2048).exactOptional(),
        ClientRequestToken: z
          .string()
          .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .min(1)
          .max(128)
          .exactOptional(),
        Action: z.literal('DeleteStack'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteStack: t.procedure
    .input(z.object({ Action: z.literal('DeleteStack'), Version: z.literal('2010-05-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
