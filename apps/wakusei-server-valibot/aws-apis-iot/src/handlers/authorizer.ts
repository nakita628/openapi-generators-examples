import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      authorizerName: v.pipe(
        v.string(),
        v.regex(/[\w=,@-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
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
    v.object({
      authorizerName: v.pipe(
        v.string(),
        v.regex(/[\w=,@-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      authorizerFunctionArn: v.pipe(
        v.pipe(v.string(), v.regex(/[\s\S]*/), v.maxCodePoints(2048)),
        v.description("The ARN of the authorizer's Lambda function."),
      ),
      tokenKeyName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            'The name of the token key used to extract the token from the HTTP headers.',
          ),
        ),
      ),
      tokenSigningPublicKeys: v.optional(
        v.pipe(
          v.record(v.string(), KeyValueSchema),
          v.description(
            'The public keys used to verify the digital signature returned by your custom authentication service.',
          ),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.picklist(['ACTIVE', 'INACTIVE']),
          v.description('The status of the create authorizer request.'),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.array(TagSchema),
          v.description(
            '<p>Metadata which can be used to manage the custom authorizer.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
          ),
        ),
      ),
      signingDisabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Specifies whether IoT validates the token signature in an authorization request.',
          ),
        ),
      ),
      enableCachingForHttp: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            '<p>When <code>true</code>, the result from the authorizer’s Lambda function is cached for clients that use persistent HTTP connections. The results are cached for the time specified by the Lambda function in <code>refreshAfterInSeconds</code>. This value does not affect authorization of clients that use MQTT connections.</p> <p>The default value is <code>false</code>.</p>',
          ),
        ),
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
    v.object({
      authorizerName: v.pipe(
        v.string(),
        v.regex(/[\w=,@-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      authorizerFunctionArn: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.maxCodePoints(2048)),
          v.description("The ARN of the authorizer's Lambda function."),
        ),
      ),
      tokenKeyName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The key used to extract the token from the HTTP headers. '),
        ),
      ),
      tokenSigningPublicKeys: v.optional(
        v.pipe(
          v.record(v.string(), KeyValueSchema),
          v.description('The public keys used to verify the token signature.'),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.picklist(['ACTIVE', 'INACTIVE']),
          v.description('The status of the update authorizer request.'),
        ),
      ),
      enableCachingForHttp: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'When <code>true</code>, the result from the authorizer’s Lambda function is cached for the time specified in <code>refreshAfterInSeconds</code>. The cached result is used while the device reuses the same HTTP connection.',
          ),
        ),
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
    v.object({
      authorizerName: v.pipe(
        v.string(),
        v.regex(/[\w=,@-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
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
    v.object({
      authorizerName: v.pipe(
        v.string(),
        v.regex(/[\w=,@-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      token: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(6144)),
          v.description('The token returned by your custom authentication service.'),
        ),
      ),
      tokenSignature: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9+\/]+={0,2}/),
            v.minCodePoints(1),
            v.maxCodePoints(2560),
          ),
          v.description(
            "The signature made with the token and your custom authentication service's private key. This value must be Base-64-encoded.",
          ),
        ),
      ),
      httpContext: v.optional(
        v.pipe(
          v.partial(
            v.object({
              headers: v.intersect([
                HttpHeadersSchema,
                v.pipe(
                  v.any(),
                  v.description('The header keys and values in an HTTP authorization request.'),
                ),
              ]),
              queryString: v.intersect([
                HttpQueryStringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The query string keys and values in an HTTP authorization request.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Specifies the HTTP context to use for the test authorizer request.'),
        ),
      ),
      mqttContext: v.optional(
        v.pipe(
          v.partial(
            v.object({
              username: v.intersect([
                MqttUsernameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The value of the <code>username</code> key in an MQTT authorization request.',
                  ),
                ),
              ]),
              password: v.intersect([
                MqttPasswordSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The value of the <code>password</code> key in an MQTT authorization request.',
                  ),
                ),
              ]),
              clientId: v.intersect([
                MqttClientIdSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The value of the <code>clientId</code> key in an MQTT authorization request.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Specifies the MQTT context to use for the test authorizer request'),
        ),
      ),
      tlsContext: v.optional(
        v.pipe(
          v.partial(
            v.object({
              serverName: v.intersect([
                ServerNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The value of the <code>serverName</code> key in a TLS authorization request.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Specifies the TLS context to use for the test authorizer request.'),
        ),
      ),
    }),
  )
  .output(TestInvokeAuthorizerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
