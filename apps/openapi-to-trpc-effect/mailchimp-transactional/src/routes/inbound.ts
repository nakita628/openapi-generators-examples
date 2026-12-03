import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  InboundAddDomainRequestSchema,
  InboundAddRouteRequestSchema,
  InboundCheckDomainRequestSchema,
  InboundDeleteDomainRequestSchema,
  InboundDeleteRouteRequestSchema,
  InboundDomainSchema,
  InboundDomainsRequestSchema,
  InboundDomainsResponseSchema,
  InboundRouteSchema,
  InboundRoutesRequestSchema,
  InboundRoutesResponseSchema,
  InboundSendRawRequestSchema,
  InboundSendRawResponseSchema,
  InboundUpdateRouteRequestSchema,
} from '../components'

const t = initTRPC.create()

export const inboundRouter = t.router({
  postInboundDomains: t.procedure
    .input(Schema.toStandardSchemaV1(InboundDomainsRequestSchema))
    .output(Schema.toStandardSchemaV1(InboundDomainsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboundAddDomain: t.procedure
    .input(Schema.toStandardSchemaV1(InboundAddDomainRequestSchema))
    .output(Schema.toStandardSchemaV1(InboundDomainSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboundCheckDomain: t.procedure
    .input(Schema.toStandardSchemaV1(InboundCheckDomainRequestSchema))
    .output(Schema.toStandardSchemaV1(InboundDomainSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboundDeleteDomain: t.procedure
    .input(Schema.toStandardSchemaV1(InboundDeleteDomainRequestSchema))
    .output(Schema.toStandardSchemaV1(InboundDomainSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboundRoutes: t.procedure
    .input(Schema.toStandardSchemaV1(InboundRoutesRequestSchema))
    .output(Schema.toStandardSchemaV1(InboundRoutesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboundAddRoute: t.procedure
    .input(Schema.toStandardSchemaV1(InboundAddRouteRequestSchema))
    .output(Schema.toStandardSchemaV1(InboundRouteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboundUpdateRoute: t.procedure
    .input(Schema.toStandardSchemaV1(InboundUpdateRouteRequestSchema))
    .output(Schema.toStandardSchemaV1(InboundRouteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboundDeleteRoute: t.procedure
    .input(Schema.toStandardSchemaV1(InboundDeleteRouteRequestSchema))
    .output(Schema.toStandardSchemaV1(InboundRouteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboundSendRaw: t.procedure
    .input(Schema.toStandardSchemaV1(InboundSendRawRequestSchema))
    .output(Schema.toStandardSchemaV1(InboundSendRawResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
