import { initTRPC, TRPCError } from '@trpc/server'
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
    .input(IPsListRequestSchema)
    .output(IPsListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpsInfo: t.procedure
    .input(IPsInfoRequestSchema)
    .output(IPSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpsProvision: t.procedure
    .input(IPsProvisionRequestSchema)
    .output(IPsProvisionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpsStartWarmup: t.procedure
    .input(IPsStartWarmupRequestSchema)
    .output(IPSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpsCancelWarmup: t.procedure
    .input(IPsCancelWarmupRequestSchema)
    .output(IPSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpsSetPool: t.procedure
    .input(IPsSetPoolRequestSchema)
    .output(IPSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpsDelete: t.procedure
    .input(IPsDeleteRequestSchema)
    .output(IPsDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpsListPools: t.procedure
    .input(IPsListPoolsRequestSchema)
    .output(IPsListPoolsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpsPoolInfo: t.procedure
    .input(IPsPoolInfoRequestSchema)
    .output(IPsPoolSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpsCreatePool: t.procedure
    .input(IPsCreatePoolRequestSchema)
    .output(IPsPoolSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpsDeletePool: t.procedure
    .input(IPsDeletePoolRequestSchema)
    .output(IPsDeletePoolResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpsCheckCustomDns: t.procedure
    .input(IPsCheckCustomDnsRequestSchema)
    .output(IPsCheckCustomDnsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpsSetCustomDns: t.procedure
    .input(IPsSetCustomDnsRequestSchema)
    .output(IPSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
