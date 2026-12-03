import { os } from '@orpc/server'
import * as v from 'valibot'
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
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('BundleInstance'),
      Version: v.literal('2016-11-15'),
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
  .input(v.object({ Action: v.literal('BundleInstance'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
