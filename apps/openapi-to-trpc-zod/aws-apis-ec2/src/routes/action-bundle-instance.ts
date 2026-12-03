import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { S3StorageSchema } from '../components'

const t = initTRPC.create()

export const ActionBundleInstanceRouter = t.router({
  getActionBundleInstance: t.procedure
    .input(
      z.object({
        InstanceId: z.string(),
        Storage: z
          .object({
            S3: z
              .intersection(
                S3StorageSchema,
                z.any().meta({ description: 'An Amazon S3 storage location.' }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Describes the storage location for an instance store-backed AMI.',
          }),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('BundleInstance'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionBundleInstance: t.procedure
    .input(z.object({ Action: z.literal('BundleInstance'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
