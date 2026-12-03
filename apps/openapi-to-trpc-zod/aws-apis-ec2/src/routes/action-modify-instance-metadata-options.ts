import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyInstanceMetadataOptionsRouter = t.router({
  getActionModifyInstanceMetadataOptions: t.procedure
    .input(
      z.object({
        InstanceId: z.string(),
        HttpTokens: z.enum(['optional', 'required']).exactOptional(),
        HttpPutResponseHopLimit: z.int().exactOptional(),
        HttpEndpoint: z.enum(['disabled', 'enabled']).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        HttpProtocolIpv6: z.enum(['disabled', 'enabled']).exactOptional(),
        InstanceMetadataTags: z.enum(['disabled', 'enabled']).exactOptional(),
        Action: z.literal('ModifyInstanceMetadataOptions'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyInstanceMetadataOptions: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyInstanceMetadataOptions'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
