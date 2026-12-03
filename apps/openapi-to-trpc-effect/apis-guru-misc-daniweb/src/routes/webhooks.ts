import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  EndpointDeleteWebhooksIDSchema,
  EndpointGetWebhooksSchema,
  EndpointPostWebhooksSchema,
} from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooks: t.procedure
    .output(Schema.toStandardSchemaV1(EndpointGetWebhooksSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooks: t.procedure
    .output(Schema.toStandardSchemaV1(EndpointPostWebhooksSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointDeleteWebhooksIDSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
