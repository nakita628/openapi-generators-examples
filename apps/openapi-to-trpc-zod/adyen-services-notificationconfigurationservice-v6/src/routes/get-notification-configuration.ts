import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetNotificationConfigurationRequestSchema,
  GetNotificationConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const getNotificationConfigurationRouter = t.router({
  postGetNotificationConfiguration: t.procedure
    .input(GetNotificationConfigurationRequestSchema)
    .output(GetNotificationConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
