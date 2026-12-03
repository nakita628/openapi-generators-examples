import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  LinkOAuthCorrelationIdExchangeRequestSchema,
  LinkOAuthCorrelationIdExchangeResponseSchema,
  LinkTokenCreateRequestSchema,
  LinkTokenCreateResponseSchema,
  LinkTokenGetRequestSchema,
  LinkTokenGetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const linkRouter = t.router({
  postLinkOauthCorrelationIdExchange: t.procedure
    .input(Schema.toStandardSchemaV1(LinkOAuthCorrelationIdExchangeRequestSchema))
    .output(Schema.toStandardSchemaV1(LinkOAuthCorrelationIdExchangeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLinkTokenCreate: t.procedure
    .input(Schema.toStandardSchemaV1(LinkTokenCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(LinkTokenCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLinkTokenGet: t.procedure
    .input(Schema.toStandardSchemaV1(LinkTokenGetRequestSchema))
    .output(Schema.toStandardSchemaV1(LinkTokenGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
