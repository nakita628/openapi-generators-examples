import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ActionSchema, DelegateSchema } from '../components'

const t = initTRPC.create()

export const ActionAddPermissionRouter = t.router({
  getActionAddPermission: t.procedure
    .input(
      z.object({
        TopicArn: z.string(),
        Label: z.string(),
        AWSAccountId: z.array(DelegateSchema),
        ActionName: z.array(ActionSchema),
        Action: z.literal('AddPermission'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAddPermission: t.procedure
    .input(z.object({ Action: z.literal('AddPermission'), Version: z.literal('2010-03-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
