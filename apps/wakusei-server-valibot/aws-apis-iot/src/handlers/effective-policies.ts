import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      thingName: v.optional(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
      ),
      principal: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The principal. Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>).',
          ),
        ),
      ),
      cognitoIdentityPoolId: v.optional(
        v.pipe(v.string(), v.description('The Cognito identity pool ID.')),
      ),
    }),
  )
  .output(GetEffectivePoliciesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
