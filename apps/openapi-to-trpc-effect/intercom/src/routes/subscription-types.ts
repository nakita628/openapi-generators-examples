import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SubscriptionTypeListSchema, SubscriptionTypeSchema } from '../components'

const t = initTRPC.create()

export const subscriptionTypesRouter = t.router({
  getSubscriptionTypes: t.procedure
    .output(Schema.toStandardSchemaV1(SubscriptionTypeListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSubscriptionTypesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SubscriptionTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
