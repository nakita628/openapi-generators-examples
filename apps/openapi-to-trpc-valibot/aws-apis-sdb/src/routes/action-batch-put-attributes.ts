import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ReplaceableItemSchema } from '../components'

const t = initTRPC.create()

export const ActionBatchPutAttributesRouter = t.router({
  getActionBatchPutAttributes: t.procedure
    .input(
      v.object({
        AWSAccessKeyId: v.string(),
        Action: v.literal('BatchPutAttributes'),
        SignatureMethod: v.string(),
        SignatureVersion: v.string(),
        Timestamp: v.string(),
        Version: v.literal('2009-04-15'),
        Signature: v.string(),
        DomainName: v.string(),
        Items: v.array(v.intersect([ReplaceableItemSchema, v.any()])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionBatchPutAttributes: t.procedure
    .input(
      v.object({
        AWSAccessKeyId: v.string(),
        Action: v.literal('BatchPutAttributes'),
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
