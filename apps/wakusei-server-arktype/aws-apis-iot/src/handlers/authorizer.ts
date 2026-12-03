import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateAuthorizerResponseSchema,
  DeleteAuthorizerResponseSchema,
  DescribeAuthorizerResponseSchema,
  HttpHeadersSchema,
  HttpQueryStringSchema,
  KeyValueSchema,
  MqttClientIdSchema,
  MqttPasswordSchema,
  MqttUsernameSchema,
  ServerNameSchema,
  TagSchema,
  TestInvokeAuthorizerResponseSchema,
  UpdateAuthorizerResponseSchema,
} from '../components'

export const getAuthorizerAuthorizerName = os
  .route({
    method: 'GET',
    path: '/authorizer/{authorizerName}',
    description:
      '<p>Describes an authorizer.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeAuthorizer</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      authorizerName: type('string')
        .and(/[\w=,@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  )
  .output(DescribeAuthorizerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthorizerAuthorizerName = os
  .route({
    method: 'POST',
    path: '/authorizer/{authorizerName}',
    description:
      '<p>Creates an authorizer.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateAuthorizer</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      authorizerName: type('string')
        .and(/[\w=,@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      authorizerFunctionArn: type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe("The ARN of the authorizer's Lambda function."),
      'tokenKeyName?': type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name of the token key used to extract the token from the HTTP headers.'),
      'tokenSigningPublicKeys?': type({ '[string]': KeyValueSchema }).describe(
        'The public keys used to verify the digital signature returned by your custom authentication service.',
      ),
      'status?': type("'ACTIVE' | 'INACTIVE'").describe(
        'The status of the create authorizer request.',
      ),
      'tags?': type(TagSchema)
        .array()
        .describe(
          '<p>Metadata which can be used to manage the custom authorizer.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
        ),
      'signingDisabled?': type('boolean').describe(
        'Specifies whether IoT validates the token signature in an authorization request.',
      ),
      'enableCachingForHttp?': type('boolean').describe(
        '<p>When <code>true</code>, the result from the authorizer’s Lambda function is cached for clients that use persistent HTTP connections. The results are cached for the time specified by the Lambda function in <code>refreshAfterInSeconds</code>. This value does not affect authorization of clients that use MQTT connections.</p> <p>The default value is <code>false</code>.</p>',
      ),
    }),
  )
  .output(CreateAuthorizerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAuthorizerAuthorizerName = os
  .route({
    method: 'PUT',
    path: '/authorizer/{authorizerName}',
    description:
      '<p>Updates an authorizer.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateAuthorizer</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      authorizerName: type('string')
        .and(/[\w=,@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'authorizerFunctionArn?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe("The ARN of the authorizer's Lambda function."),
      'tokenKeyName?': type('string')
        .and(/[a-zA-Z0-9_-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The key used to extract the token from the HTTP headers. '),
      'tokenSigningPublicKeys?': type({ '[string]': KeyValueSchema }).describe(
        'The public keys used to verify the token signature.',
      ),
      'status?': type("'ACTIVE' | 'INACTIVE'").describe(
        'The status of the update authorizer request.',
      ),
      'enableCachingForHttp?': type('boolean').describe(
        'When <code>true</code>, the result from the authorizer’s Lambda function is cached for the time specified in <code>refreshAfterInSeconds</code>. The cached result is used while the device reuses the same HTTP connection.',
      ),
    }),
  )
  .output(UpdateAuthorizerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthorizerAuthorizerName = os
  .route({
    method: 'DELETE',
    path: '/authorizer/{authorizerName}',
    description:
      '<p>Deletes an authorizer.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteAuthorizer</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      authorizerName: type('string')
        .and(/[\w=,@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  )
  .output(DeleteAuthorizerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthorizerAuthorizerNameTest = os
  .route({
    method: 'POST',
    path: '/authorizer/{authorizerName}/test',
    description:
      '<p>Tests a custom authorization behavior by invoking a specified custom authorizer. Use this to test and debug the custom authorization behavior of devices that connect to the IoT device gateway.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">TestInvokeAuthorizer</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      authorizerName: type('string')
        .and(/[\w=,@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'token?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 6144 || ctx.mustBe('at most 6144 characters'))
        .describe('The token returned by your custom authentication service.'),
      'tokenSignature?': type('string')
        .and(/[A-Za-z0-9+\/]+={0,2}/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2560 || ctx.mustBe('at most 2560 characters'))
        .describe(
          "The signature made with the token and your custom authentication service's private key. This value must be Base-64-encoded.",
        ),
      'httpContext?': type({
        'headers?': type(HttpHeadersSchema).and(
          type('unknown').describe('The header keys and values in an HTTP authorization request.'),
        ),
        'queryString?': type(HttpQueryStringSchema).and(
          type('unknown').describe(
            'The query string keys and values in an HTTP authorization request.',
          ),
        ),
      }).describe('Specifies the HTTP context to use for the test authorizer request.'),
      'mqttContext?': type({
        'username?': type(MqttUsernameSchema).and(
          type('unknown').describe(
            'The value of the <code>username</code> key in an MQTT authorization request.',
          ),
        ),
        'password?': type(MqttPasswordSchema).and(
          type('unknown').describe(
            'The value of the <code>password</code> key in an MQTT authorization request.',
          ),
        ),
        'clientId?': type(MqttClientIdSchema).and(
          type('unknown').describe(
            'The value of the <code>clientId</code> key in an MQTT authorization request.',
          ),
        ),
      }).describe('Specifies the MQTT context to use for the test authorizer request'),
      'tlsContext?': type({
        'serverName?': type(ServerNameSchema).and(
          type('unknown').describe(
            'The value of the <code>serverName</code> key in a TLS authorization request.',
          ),
        ),
      }).describe('Specifies the TLS context to use for the test authorizer request.'),
    }),
  )
  .output(TestInvokeAuthorizerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
