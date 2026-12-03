import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListNotificationsResponseSchema } from '../components'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  getNotifications: t.procedure
    .input(
      z.object({
        nextToken: z
          .string()
          .regex(/^[A-Za-z0-9+\/=]*$/)
          .min(1)
          .max(1000)
          .exactOptional(),
        maxResults: z
          .int()
          .min(1)
          .max(1000)
          .meta({ description: 'Max results in the page.' })
          .exactOptional(),
      }),
    )
    .output(ListNotificationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
