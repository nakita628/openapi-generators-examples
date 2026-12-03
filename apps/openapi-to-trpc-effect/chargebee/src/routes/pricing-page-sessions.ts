import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PricingPageSessionSchema } from '../components'

const t = initTRPC.create()

export const pricingPageSessionsRouter = t.router({
  postPricingPageSessionsCreateForExistingSubscription: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pricing_page_session: PricingPageSessionSchema.annotate({
            description: 'Resource object representing pricing_page_session\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPricingPageSessionsCreateForNewSubscription: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pricing_page_session: PricingPageSessionSchema.annotate({
            description: 'Resource object representing pricing_page_session\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
