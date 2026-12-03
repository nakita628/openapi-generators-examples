import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDomainMetadataRouter = t.router({
  getActionDomainMetadata: t.procedure
    .input(
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('DomainMetadata'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2009-04-15'),
        Signature: z.string(),
        DomainName: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDomainMetadata: t.procedure
    .input(
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('DomainMetadata'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2009-04-15'),
        Signature: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
