import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionModifyInstanceMetadataOptions = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyInstanceMetadataOptions',
    description:
      'Modify the instance metadata parameters on a running or stopped instance. When you modify the parameters on a stopped instance, they are applied when the instance is started. When you modify the parameters on a running instance, the API responds with a state of “pending”. After the parameter modifications are successfully applied to the instance, the state of the modifications changes from “pending” to “applied” in subsequent describe-instances API calls. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-metadata.html">Instance metadata and user data</a> in the <i>Amazon EC2 User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.string(),
      HttpTokens: v.optional(v.picklist(['optional', 'required'])),
      HttpPutResponseHopLimit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      HttpEndpoint: v.optional(v.picklist(['disabled', 'enabled'])),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      HttpProtocolIpv6: v.optional(v.picklist(['disabled', 'enabled'])),
      InstanceMetadataTags: v.optional(v.picklist(['disabled', 'enabled'])),
      Action: v.literal('ModifyInstanceMetadataOptions'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyInstanceMetadataOptions = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyInstanceMetadataOptions',
    description:
      'Modify the instance metadata parameters on a running or stopped instance. When you modify the parameters on a stopped instance, they are applied when the instance is started. When you modify the parameters on a running instance, the API responds with a state of “pending”. After the parameter modifications are successfully applied to the instance, the state of the modifications changes from “pending” to “applied” in subsequent describe-instances API calls. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-metadata.html">Instance metadata and user data</a> in the <i>Amazon EC2 User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('ModifyInstanceMetadataOptions'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
