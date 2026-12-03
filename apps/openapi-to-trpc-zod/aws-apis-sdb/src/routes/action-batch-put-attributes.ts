import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ReplaceableItemSchema } from '../components'

const t = initTRPC.create()

export const ActionBatchPutAttributesRouter = t.router({
  getActionBatchPutAttributes: t.procedure
    .input(
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('BatchPutAttributes'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2009-04-15'),
        Signature: z.string(),
        DomainName: z.string(),
        Items: z.array(z.intersection(ReplaceableItemSchema, z.any())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionBatchPutAttributes: t.procedure
    .input(
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('BatchPutAttributes'),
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
