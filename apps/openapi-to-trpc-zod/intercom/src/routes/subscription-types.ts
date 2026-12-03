import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SubscriptionTypeListSchema, SubscriptionTypeSchema } from '../components'

const t = initTRPC.create()

export const subscriptionTypesRouter = t.router({
  getSubscriptionTypes: t.procedure.output(SubscriptionTypeListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSubscriptionTypesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SubscriptionTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
