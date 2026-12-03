import { os } from '@orpc/server'
import { EnableAddOnRequestSchema, EnableAddOnResultSchema } from '../components'

export const postXAmzTargetLightsail20161128EnableAddOn = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.EnableAddOn',
    description:
      'Enables or modifies an add-on for an Amazon Lightsail resource. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-configuring-automatic-snapshots">Amazon Lightsail Developer Guide</a>.',
    successDescription: 'Success',
  })
  .input(EnableAddOnRequestSchema)
  .output(EnableAddOnResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
