import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ActionSchema, DelegateSchema } from '../components'

const t = initTRPC.create()

export const ActionAddPermissionRouter = t.router({
  getActionAddPermission: t.procedure
    .input(
      v.object({
        TopicArn: v.string(),
        Label: v.string(),
        AWSAccountId: v.array(DelegateSchema),
        ActionName: v.array(ActionSchema),
        Action: v.literal('AddPermission'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAddPermission: t.procedure
    .input(v.object({ Action: v.literal('AddPermission'), Version: v.literal('2010-03-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
