import { initTRPC, TRPCError } from '@trpc/server'
import {
  TestNotificationConfigurationRequestSchema,
  TestNotificationConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const testNotificationConfigurationRouter = t.router({
  postTestNotificationConfiguration: t.procedure
    .input(TestNotificationConfigurationRequestSchema)
    .output(TestNotificationConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
