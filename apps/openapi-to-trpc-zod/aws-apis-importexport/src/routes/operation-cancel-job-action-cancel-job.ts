import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const OperationCancelJobActionCancelJobRouter = t.router({
  getOperationCancelJobActionCancelJob: t.procedure
    .input(
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('CancelJob'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2010-06-01'),
        Signature: z.string(),
        JobId: z
          .string()
          .meta({ description: 'A unique identifier which refers to a particular job.' }),
        APIVersion: z
          .string()
          .meta({ description: 'Specifies the version of the client tool.' })
          .exactOptional(),
        Operation: z.literal('CancelJob'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOperationCancelJobActionCancelJob: t.procedure
    .input(
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('CancelJob'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2010-06-01'),
        Signature: z.string(),
        Operation: z.literal('CancelJob'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
