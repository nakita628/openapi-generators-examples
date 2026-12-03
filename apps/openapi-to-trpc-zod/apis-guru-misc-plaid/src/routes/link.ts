import { initTRPC, TRPCError } from '@trpc/server'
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
    .input(LinkOAuthCorrelationIdExchangeRequestSchema)
    .output(LinkOAuthCorrelationIdExchangeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLinkTokenCreate: t.procedure
    .input(LinkTokenCreateRequestSchema)
    .output(LinkTokenCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLinkTokenGet: t.procedure
    .input(LinkTokenGetRequestSchema)
    .output(LinkTokenGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
