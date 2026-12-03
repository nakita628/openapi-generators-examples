import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SendersAddDomainRequestSchema,
  SendersCheckDomainRequestSchema,
  SendersDeleteDomainRequestSchema,
  SendersDomainsRequestSchema,
  SendersDomainsResponseSchema,
  SendersInfoRequestSchema,
  SendersInfoResponseSchema,
  SendersListRequestSchema,
  SendersListResponseSchema,
  SendersSenderDomainSchema,
  SendersTimeSeriesRequestSchema,
  SendersTimeSeriesResponseSchema,
  SendersVerifyDomainRequestSchema,
  SendersVerifyDomainResponseSchema,
} from '../components'

const t = initTRPC.create()

export const sendersRouter = t.router({
  postSendersList: t.procedure
    .input(Schema.toStandardSchemaV1(SendersListRequestSchema))
    .output(Schema.toStandardSchemaV1(SendersListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSendersDomains: t.procedure
    .input(Schema.toStandardSchemaV1(SendersDomainsRequestSchema))
    .output(Schema.toStandardSchemaV1(SendersDomainsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSendersAddDomain: t.procedure
    .input(Schema.toStandardSchemaV1(SendersAddDomainRequestSchema))
    .output(Schema.toStandardSchemaV1(SendersSenderDomainSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSendersCheckDomain: t.procedure
    .input(Schema.toStandardSchemaV1(SendersCheckDomainRequestSchema))
    .output(Schema.toStandardSchemaV1(SendersSenderDomainSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSendersVerifyDomain: t.procedure
    .input(Schema.toStandardSchemaV1(SendersVerifyDomainRequestSchema))
    .output(Schema.toStandardSchemaV1(SendersVerifyDomainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSendersInfo: t.procedure
    .input(Schema.toStandardSchemaV1(SendersInfoRequestSchema))
    .output(Schema.toStandardSchemaV1(SendersInfoResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSendersTimeSeries: t.procedure
    .input(Schema.toStandardSchemaV1(SendersTimeSeriesRequestSchema))
    .output(Schema.toStandardSchemaV1(SendersTimeSeriesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSendersDeleteDomain: t.procedure
    .input(Schema.toStandardSchemaV1(SendersDeleteDomainRequestSchema))
    .output(Schema.toStandardSchemaV1(SendersSenderDomainSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
