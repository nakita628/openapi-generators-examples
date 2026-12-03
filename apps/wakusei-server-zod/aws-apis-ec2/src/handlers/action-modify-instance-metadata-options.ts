import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionModifyInstanceMetadataOptions = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyInstanceMetadataOptions',
    description:
      'Modify the instance metadata parameters on a running or stopped instance. When you modify the parameters on a stopped instance, they are applied when the instance is started. When you modify the parameters on a running instance, the API responds with a state of “pending”. After the parameter modifications are successfully applied to the instance, the state of the modifications changes from “pending” to “applied” in subsequent describe-instances API calls. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-metadata.html">Instance metadata and user data</a> in the <i>Amazon EC2 User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      InstanceId: z.string(),
      HttpTokens: z.enum(['optional', 'required']).exactOptional(),
      HttpPutResponseHopLimit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      HttpEndpoint: z.enum(['disabled', 'enabled']).exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      HttpProtocolIpv6: z.enum(['disabled', 'enabled']).exactOptional(),
      InstanceMetadataTags: z.enum(['disabled', 'enabled']).exactOptional(),
      Action: z.literal('ModifyInstanceMetadataOptions'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('ModifyInstanceMetadataOptions'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
