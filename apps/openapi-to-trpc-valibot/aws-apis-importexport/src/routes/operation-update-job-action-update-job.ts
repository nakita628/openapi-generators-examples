import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const OperationUpdateJobActionUpdateJobRouter = t.router({
  getOperationUpdateJobActionUpdateJob: t.procedure
    .input(
      v.object({
        AWSAccessKeyId: v.string(),
        Action: v.literal('UpdateJob'),
        SignatureMethod: v.string(),
        SignatureVersion: v.string(),
        Timestamp: v.string(),
        Version: v.literal('2010-06-01'),
        Signature: v.string(),
        JobId: v.pipe(
          v.string(),
          v.description('A unique identifier which refers to a particular job.'),
        ),
        Manifest: v.pipe(v.string(), v.description('The UTF-8 encoded text of the manifest file.')),
        JobType: v.pipe(
          v.picklist(['Import', 'Export']),
          v.description('Specifies whether the job to initiate is an import or export job.'),
        ),
        ValidateOnly: v.pipe(
          v.boolean(),
          v.description(
            'Validate the manifest and parameter values in the request but do not actually create a job.',
          ),
        ),
        APIVersion: v.optional(
          v.pipe(v.string(), v.description('Specifies the version of the client tool.')),
        ),
        Operation: v.literal('UpdateJob'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOperationUpdateJobActionUpdateJob: t.procedure
    .input(
      v.object({
        AWSAccessKeyId: v.string(),
        Action: v.literal('UpdateJob'),
        SignatureMethod: v.string(),
        SignatureVersion: v.string(),
        Timestamp: v.string(),
        Version: v.literal('2010-06-01'),
        Signature: v.string(),
        Operation: v.literal('UpdateJob'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
