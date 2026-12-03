import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  IPSchema,
  IPsCancelWarmupRequestSchema,
  IPsCheckCustomDnsRequestSchema,
  IPsCheckCustomDnsResponseSchema,
  IPsCreatePoolRequestSchema,
  IPsDeletePoolRequestSchema,
  IPsDeletePoolResponseSchema,
  IPsDeleteRequestSchema,
  IPsDeleteResponseSchema,
  IPsInfoRequestSchema,
  IPsListPoolsRequestSchema,
  IPsListPoolsResponseSchema,
  IPsListRequestSchema,
  IPsListResponseSchema,
  IPsPoolInfoRequestSchema,
  IPsPoolSchema,
  IPsProvisionRequestSchema,
  IPsProvisionResponseSchema,
  IPsSetCustomDnsRequestSchema,
  IPsSetPoolRequestSchema,
  IPsStartWarmupRequestSchema,
} from '../components'

const t = initTRPC.create()

export const ipsRouter = t.router({
  postIpsList: t.procedure
    .input(Schema.toStandardSchemaV1(IPsListRequestSchema))
    .output(Schema.toStandardSchemaV1(IPsListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpsInfo: t.procedure
    .input(Schema.toStandardSchemaV1(IPsInfoRequestSchema))
    .output(Schema.toStandardSchemaV1(IPSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpsProvision: t.procedure
    .input(Schema.toStandardSchemaV1(IPsProvisionRequestSchema))
    .output(Schema.toStandardSchemaV1(IPsProvisionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpsStartWarmup: t.procedure
    .input(Schema.toStandardSchemaV1(IPsStartWarmupRequestSchema))
    .output(Schema.toStandardSchemaV1(IPSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpsCancelWarmup: t.procedure
    .input(Schema.toStandardSchemaV1(IPsCancelWarmupRequestSchema))
    .output(Schema.toStandardSchemaV1(IPSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpsSetPool: t.procedure
    .input(Schema.toStandardSchemaV1(IPsSetPoolRequestSchema))
    .output(Schema.toStandardSchemaV1(IPSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpsDelete: t.procedure
    .input(Schema.toStandardSchemaV1(IPsDeleteRequestSchema))
    .output(Schema.toStandardSchemaV1(IPsDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpsListPools: t.procedure
    .input(Schema.toStandardSchemaV1(IPsListPoolsRequestSchema))
    .output(Schema.toStandardSchemaV1(IPsListPoolsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpsPoolInfo: t.procedure
    .input(Schema.toStandardSchemaV1(IPsPoolInfoRequestSchema))
    .output(Schema.toStandardSchemaV1(IPsPoolSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpsCreatePool: t.procedure
    .input(Schema.toStandardSchemaV1(IPsCreatePoolRequestSchema))
    .output(Schema.toStandardSchemaV1(IPsPoolSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpsDeletePool: t.procedure
    .input(Schema.toStandardSchemaV1(IPsDeletePoolRequestSchema))
    .output(Schema.toStandardSchemaV1(IPsDeletePoolResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpsCheckCustomDns: t.procedure
    .input(Schema.toStandardSchemaV1(IPsCheckCustomDnsRequestSchema))
    .output(Schema.toStandardSchemaV1(IPsCheckCustomDnsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpsSetCustomDns: t.procedure
    .input(Schema.toStandardSchemaV1(IPsSetCustomDnsRequestSchema))
    .output(Schema.toStandardSchemaV1(IPSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
