import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { S3StorageSchema } from '../components'

const t = initTRPC.create()

export const ActionBundleInstanceRouter = t.router({
  getActionBundleInstance: t.procedure
    .input(
      v.object({
        InstanceId: v.string(),
        Storage: v.pipe(
          v.partial(
            v.object({
              S3: v.intersect([
                S3StorageSchema,
                v.pipe(v.any(), v.description('An Amazon S3 storage location.')),
              ]),
            }),
          ),
          v.description('Describes the storage location for an instance store-backed AMI.'),
        ),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('BundleInstance'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionBundleInstance: t.procedure
    .input(v.object({ Action: v.literal('BundleInstance'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
