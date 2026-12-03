import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const OperationCreateJobActionCreateJobRouter = t.router({
  getOperationCreateJobActionCreateJob: t.procedure
    .input(
      v.object({
        AWSAccessKeyId: v.string(),
        Action: v.literal('CreateJob'),
        SignatureMethod: v.string(),
        SignatureVersion: v.string(),
        Timestamp: v.string(),
        Version: v.literal('2010-06-01'),
        Signature: v.string(),
        JobType: v.pipe(
          v.picklist(['Import', 'Export']),
          v.description('Specifies whether the job to initiate is an import or export job.'),
        ),
        Manifest: v.pipe(v.string(), v.description('The UTF-8 encoded text of the manifest file.')),
        ManifestAddendum: v.optional(v.pipe(v.string(), v.description('For internal use only.'))),
        ValidateOnly: v.pipe(
          v.boolean(),
          v.description(
            'Validate the manifest and parameter values in the request but do not actually create a job.',
          ),
        ),
        APIVersion: v.optional(
          v.pipe(v.string(), v.description('Specifies the version of the client tool.')),
        ),
        Operation: v.literal('CreateJob'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOperationCreateJobActionCreateJob: t.procedure
    .input(
      v.object({
        AWSAccessKeyId: v.string(),
        Action: v.literal('CreateJob'),
        SignatureMethod: v.string(),
        SignatureVersion: v.string(),
        Timestamp: v.string(),
        Version: v.literal('2010-06-01'),
        Signature: v.string(),
        Operation: v.literal('CreateJob'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
