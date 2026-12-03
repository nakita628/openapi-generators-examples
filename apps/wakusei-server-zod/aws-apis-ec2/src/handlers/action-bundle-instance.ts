import { os } from '@orpc/server'
import * as z from 'zod'
import { S3StorageSchema } from '../components'

export const getActionBundleInstance = os
  .route({
    method: 'GET',
    path: '/#Action=BundleInstance',
    description:
      '<p>Bundles an Amazon instance store-backed Windows instance.</p> <p>During bundling, only the root device volume (C:\\) is bundled. Data on other instance store volumes is not preserved.</p> <note> <p>This action is not applicable for Linux/Unix instances or Windows instances that are backed by Amazon EBS.</p> </note>',
    successDescription: 'Success',
  })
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
        .meta({ description: 'Describes the storage location for an instance store-backed AMI.' }),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('BundleInstance'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionBundleInstance = os
  .route({
    method: 'POST',
    path: '/#Action=BundleInstance',
    description:
      '<p>Bundles an Amazon instance store-backed Windows instance.</p> <p>During bundling, only the root device volume (C:\\) is bundled. Data on other instance store volumes is not preserved.</p> <note> <p>This action is not applicable for Linux/Unix instances or Windows instances that are backed by Amazon EBS.</p> </note>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('BundleInstance'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
