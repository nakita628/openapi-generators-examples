import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetNotificationConfigurationResponseSchema,
  UpdateNotificationConfigurationRequestSchema,
} from '../components'

const t = initTRPC.create()

export const updateNotificationConfigurationRouter = t.router({
  postUpdateNotificationConfiguration: t.procedure
    .input(UpdateNotificationConfigurationRequestSchema)
    .output(GetNotificationConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
