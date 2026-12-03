import { os } from '@orpc/server'
import { type } from 'arktype'
import { AuthInfoSchema, PolicyNameSchema, TestAuthorizationResponseSchema } from '../components'

export const postTestAuthorization = os
  .route({
    method: 'POST',
    path: '/test-authorization',
    description:
      '<p>Tests if a specified principal is authorized to perform an IoT action on a specified resource. Use this to test and debug the authorization behavior of devices that connect to the IoT device gateway.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">TestAuthorization</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'clientId?': type('string'),
      'principal?': type('string').describe(
        'The principal. Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>).',
      ),
      'cognitoIdentityPoolId?': type('string').describe('The Cognito identity pool ID.'),
      authInfos: type(type(AuthInfoSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe(
          'A list of authorization info objects. Simulating authorization will create a response for each <code>authInfo</code> object in the list.',
        ),
      'policyNamesToAdd?': type(PolicyNameSchema)
        .array()
        .describe(
          'When testing custom authorization, the policies specified here are treated as if they are attached to the principal being authorized.',
        ),
      'policyNamesToSkip?': type(PolicyNameSchema)
        .array()
        .describe(
          'When testing custom authorization, the policies specified here are treated as if they are not attached to the principal being authorized.',
        ),
    }),
  )
  .output(TestAuthorizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
