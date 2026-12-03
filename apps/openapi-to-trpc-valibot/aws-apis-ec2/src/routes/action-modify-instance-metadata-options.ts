import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyInstanceMetadataOptionsRouter = t.router({
  getActionModifyInstanceMetadataOptions: t.procedure
    .input(
      v.object({
        InstanceId: v.string(),
        HttpTokens: v.optional(v.picklist(['optional', 'required'])),
        HttpPutResponseHopLimit: v.optional(v.pipe(v.number(), v.integer())),
        HttpEndpoint: v.optional(v.picklist(['disabled', 'enabled'])),
        DryRun: v.optional(v.boolean()),
        HttpProtocolIpv6: v.optional(v.picklist(['disabled', 'enabled'])),
        InstanceMetadataTags: v.optional(v.picklist(['disabled', 'enabled'])),
        Action: v.literal('ModifyInstanceMetadataOptions'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyInstanceMetadataOptions: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyInstanceMetadataOptions'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
