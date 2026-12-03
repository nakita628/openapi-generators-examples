import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      InstanceId: type('string'),
      Storage: type({
        'S3?': type(S3StorageSchema).and(
          type('unknown').describe('An Amazon S3 storage location.'),
        ),
      }).describe('Describes the storage location for an instance store-backed AMI.'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'BundleInstance'"),
      Version: type("'2016-11-15'"),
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
  .input(type({ Action: type("'BundleInstance'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
