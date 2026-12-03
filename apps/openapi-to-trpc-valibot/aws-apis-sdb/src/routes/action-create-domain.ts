import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionCreateDomainRouter = t.router({
  getActionCreateDomain: t.procedure
    .input(
      v.object({
        AWSAccessKeyId: v.string(),
        Action: v.literal('CreateDomain'),
        SignatureMethod: v.string(),
        SignatureVersion: v.string(),
        Timestamp: v.string(),
        Version: v.literal('2009-04-15'),
        Signature: v.string(),
        DomainName: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDomain: t.procedure
    .input(
      v.object({
        AWSAccessKeyId: v.string(),
        Action: v.literal('CreateDomain'),
        SignatureMethod: v.string(),
        SignatureVersion: v.string(),
        Timestamp: v.string(),
        Version: v.literal('2009-04-15'),
        Signature: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
