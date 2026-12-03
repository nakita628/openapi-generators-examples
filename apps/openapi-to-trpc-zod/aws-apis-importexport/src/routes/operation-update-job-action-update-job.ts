import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const OperationUpdateJobActionUpdateJobRouter = t.router({
  getOperationUpdateJobActionUpdateJob: t.procedure
    .input(
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('UpdateJob'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2010-06-01'),
        Signature: z.string(),
        JobId: z
          .string()
          .meta({ description: 'A unique identifier which refers to a particular job.' }),
        Manifest: z.string().meta({ description: 'The UTF-8 encoded text of the manifest file.' }),
        JobType: z
          .enum(['Import', 'Export'])
          .meta({
            description: 'Specifies whether the job to initiate is an import or export job.',
          }),
        ValidateOnly: z
          .boolean()
          .meta({
            description:
              'Validate the manifest and parameter values in the request but do not actually create a job.',
          }),
        APIVersion: z
          .string()
          .meta({ description: 'Specifies the version of the client tool.' })
          .exactOptional(),
        Operation: z.literal('UpdateJob'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOperationUpdateJobActionUpdateJob: t.procedure
    .input(
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('UpdateJob'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2010-06-01'),
        Signature: z.string(),
        Operation: z.literal('UpdateJob'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
