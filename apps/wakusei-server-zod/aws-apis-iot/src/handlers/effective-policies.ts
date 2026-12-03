import { os } from '@orpc/server'
import * as z from 'zod'
import { GetEffectivePoliciesResponseSchema } from '../components'

export const postEffectivePolicies = os
  .route({
    method: 'POST',
    path: '/effective-policies',
    description:
      '<p>Gets a list of the policies that have an effect on the authorization behavior of the specified device when it connects to the IoT device gateway.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetEffectivePolicies</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      thingName: z
        .string()
        .regex(/[a-zA-Z0-9:_-]+/)
        .min(1)
        .max(128)
        .exactOptional(),
      principal: z
        .string()
        .meta({
          description:
            'The principal. Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>).',
        })
        .exactOptional(),
      cognitoIdentityPoolId: z
        .string()
        .meta({ description: 'The Cognito identity pool ID.' })
        .exactOptional(),
    }),
  )
  .output(GetEffectivePoliciesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
