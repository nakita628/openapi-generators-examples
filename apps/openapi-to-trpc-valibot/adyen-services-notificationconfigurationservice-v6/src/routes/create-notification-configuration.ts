import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateNotificationConfigurationRequestSchema,
  GetNotificationConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const createNotificationConfigurationRouter = t.router({
  postCreateNotificationConfiguration: t.procedure
    .input(CreateNotificationConfigurationRequestSchema)
    .output(GetNotificationConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
