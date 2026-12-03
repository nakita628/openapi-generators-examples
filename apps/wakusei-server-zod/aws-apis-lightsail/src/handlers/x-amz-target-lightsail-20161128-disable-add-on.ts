import { os } from '@orpc/server'
import { DisableAddOnRequestSchema, DisableAddOnResultSchema } from '../components'

export const postXAmzTargetLightsail20161128DisableAddOn = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.DisableAddOn',
    description:
      'Disables an add-on for an Amazon Lightsail resource. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots">Amazon Lightsail Developer Guide</a>.',
    successDescription: 'Success',
  })
  .input(DisableAddOnRequestSchema)
  .output(DisableAddOnResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
