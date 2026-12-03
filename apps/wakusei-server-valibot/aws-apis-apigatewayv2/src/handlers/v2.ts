import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ArnSchema,
  BooleanSchema,
  CorsHeaderListSchema,
  CorsMethodListSchema,
  CorsOriginListSchema,
  CreateApiMappingResponseSchema,
  CreateApiResponseSchema,
  CreateAuthorizerResponseSchema,
  CreateDeploymentResponseSchema,
  CreateDomainNameResponseSchema,
  CreateIntegrationResponseResponseSchema,
  CreateIntegrationResultSchema,
  CreateModelResponseSchema,
  CreateRouteResponseResponseSchema,
  CreateRouteResultSchema,
  CreateStageResponseSchema,
  CreateVpcLinkResponseSchema,
  DeleteVpcLinkResponseSchema,
  DomainNameConfigurationSchema,
  DoubleSchema,
  ExportApiResponseSchema,
  GetApiMappingResponseSchema,
  GetApiMappingsResponseSchema,
  GetApiResponseSchema,
  GetApisResponseSchema,
  GetAuthorizerResponseSchema,
  GetAuthorizersResponseSchema,
  GetDeploymentResponseSchema,
  GetDeploymentsResponseSchema,
  GetDomainNameResponseSchema,
  GetDomainNamesResponseSchema,
  GetIntegrationResponseResponseSchema,
  GetIntegrationResponsesResponseSchema,
  GetIntegrationResultSchema,
  GetIntegrationsResponseSchema,
  GetModelResponseSchema,
  GetModelTemplateResponseSchema,
  GetModelsResponseSchema,
  GetRouteResponseResponseSchema,
  GetRouteResponsesResponseSchema,
  GetRouteResultSchema,
  GetRoutesResponseSchema,
  GetStageResponseSchema,
  GetStagesResponseSchema,
  GetTagsResponseSchema,
  GetVpcLinkResponseSchema,
  GetVpcLinksResponseSchema,
  ImportApiResponseSchema,
  IntegerSchema,
  IntegerWithLengthBetweenMinus1And86400Schema,
  IntegrationParametersSchema,
  ListOfStringSchema,
  LoggingLevelSchema,
  ParameterConstraintsSchema,
  ReimportApiResponseSchema,
  RouteSettingsSchema,
  StringSchema,
  StringWithLengthBetween0And2048Schema,
  StringWithLengthBetween0And32KSchema,
  StringWithLengthBetween1And1024Schema,
  StringWithLengthBetween1And128Schema,
  StringWithLengthBetween1And1600Schema,
  StringWithLengthBetween1And512Schema,
  StringWithLengthBetween1And64Schema,
  TagResourceResponseSchema,
  UpdateApiMappingResponseSchema,
  UpdateApiResponseSchema,
  UpdateAuthorizerResponseSchema,
  UpdateDeploymentResponseSchema,
  UpdateDomainNameResponseSchema,
  UpdateIntegrationResponseResponseSchema,
  UpdateIntegrationResultSchema,
  UpdateModelResponseSchema,
  UpdateRouteResponseResponseSchema,
  UpdateRouteResultSchema,
  UpdateStageResponseSchema,
  UpdateVpcLinkResponseSchema,
  UriWithLengthBetween1And2048Schema,
} from '../components'

export const getV2Apis = os
  .route({
    method: 'GET',
    path: '/v2/apis',
    description: 'Gets a collection of Api resources.',
    successDescription: 'Success',
  })
  .input(v.object({ maxResults: v.optional(v.string()), nextToken: v.optional(v.string()) }))
  .output(GetApisResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2Apis = os
  .route({
    method: 'POST',
    path: '/v2/apis',
    description: 'Creates an Api resource.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      apiKeySelectionExpression: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          ),
        ),
      ),
      corsConfiguration: v.optional(
        v.pipe(
          v.partial(
            v.object({
              AllowCredentials: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Specifies whether credentials are included in the CORS request. Supported only for HTTP APIs.',
                  ),
                ),
              ]),
              AllowHeaders: v.intersect([
                CorsHeaderListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Represents a collection of allowed headers. Supported only for HTTP APIs.',
                  ),
                ),
              ]),
              AllowMethods: v.intersect([
                CorsMethodListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Represents a collection of allowed HTTP methods. Supported only for HTTP APIs.',
                  ),
                ),
              ]),
              AllowOrigins: v.intersect([
                CorsOriginListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Represents a collection of allowed origins. Supported only for HTTP APIs.',
                  ),
                ),
              ]),
              ExposeHeaders: v.intersect([
                CorsHeaderListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Represents a collection of exposed headers. Supported only for HTTP APIs.',
                  ),
                ),
              ]),
              MaxAge: v.intersect([
                IntegerWithLengthBetweenMinus1And86400Schema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The number of seconds that the browser should cache preflight request results. Supported only for HTTP APIs.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Represents a CORS configuration. Supported only for HTTP APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html">Configuring CORS</a> for more information.',
          ),
        ),
      ),
      credentialsArn: v.optional(
        v.pipe(v.string(), v.description('Represents an Amazon Resource Name (ARN).')),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [0-1024].')),
      ),
      disableSchemaValidation: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
          ),
        ),
      ),
      disableExecuteApiEndpoint: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
          ),
        ),
      ),
      name: v.pipe(v.string(), v.description('A string with a length between [1-128].')),
      protocolType: v.pipe(
        v.picklist(['WEBSOCKET', 'HTTP']),
        v.description('Represents a protocol type.'),
      ),
      routeKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
          ),
        ),
      ),
      routeSelectionExpression: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          ),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), StringWithLengthBetween1And1600Schema),
          v.description('Represents a collection of tags associated with the resource.'),
        ),
      ),
      target: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representation of a URI with a length between [1-2048].'),
        ),
      ),
      version: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [1-64].')),
      ),
    }),
  )
  .output(CreateApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2Apis = os
  .route({
    method: 'PUT',
    path: '/v2/apis',
    description: 'Imports an API.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      basepath: v.optional(v.string()),
      failOnWarnings: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      body: v.pipe(
        v.string(),
        v.description('The OpenAPI definition. Supported only for HTTP APIs.'),
      ),
    }),
  )
  .output(ImportApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2DomainnamesDomainNameApimappings = os
  .route({
    method: 'GET',
    path: '/v2/domainnames/{domainName}/apimappings',
    description: 'Gets API mappings.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      domainName: v.string(),
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
    }),
  )
  .output(GetApiMappingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2DomainnamesDomainNameApimappings = os
  .route({
    method: 'POST',
    path: '/v2/domainnames/{domainName}/apimappings',
    description: 'Creates an API mapping.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      domainName: v.string(),
      apiId: v.pipe(v.string(), v.description('The identifier.')),
      apiMappingKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
          ),
        ),
      ),
      stage: v.pipe(v.string(), v.description('A string with a length between [1-128].')),
    }),
  )
  .output(CreateApiMappingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ApisApiIdAuthorizers = os
  .route({
    method: 'GET',
    path: '/v2/apis/{apiId}/authorizers',
    description: 'Gets the Authorizers for an API.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      apiId: v.string(),
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
    }),
  )
  .output(GetAuthorizersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ApisApiIdAuthorizers = os
  .route({
    method: 'POST',
    path: '/v2/apis/{apiId}/authorizers',
    description: 'Creates an Authorizer for an API.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      apiId: v.string(),
      authorizerCredentialsArn: v.optional(
        v.pipe(v.string(), v.description('Represents an Amazon Resource Name (ARN).')),
      ),
      authorizerPayloadFormatVersion: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [1-64].')),
      ),
      authorizerResultTtlInSeconds: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(3600)),
          v.description('An integer with a value between [0-3600].'),
        ),
      ),
      authorizerType: v.pipe(
        v.picklist(['REQUEST', 'JWT']),
        v.description(
          'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
        ),
      ),
      authorizerUri: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representation of a URI with a length between [1-2048].'),
        ),
      ),
      enableSimpleResponses: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Specifies whether a Lambda authorizer returns a response in a simple format. By default, a Lambda authorizer must return an IAM policy. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
          ),
        ),
      ),
      identitySource: v.pipe(
        v.array(StringSchema),
        v.description(
          'The identity source for which authorization is requested. For the REQUEST authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an Auth header, a Name query string parameter are defined as identity sources, this value is $method.request.header.Auth, $method.request.querystring.Name. These parameters will be used to derive the authorization caching key and to perform runtime validation of the REQUEST authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional.',
        ),
      ),
      identityValidationExpression: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [0-1024].')),
      ),
      jwtConfiguration: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Audience: v.intersect([
                ListOfStringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A list of the intended recipients of the JWT. A valid JWT must provide an aud that matches at least one entry in this list. See <a href="https://tools.ietf.org/html/rfc7519#section-4.1.3">RFC 7519</a>. Supported only for HTTP APIs.',
                  ),
                ),
              ]),
              Issuer: v.intersect([
                UriWithLengthBetween1And2048Schema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The base domain of the identity provider that issues JSON Web Tokens. For example, an Amazon Cognito user pool has the following format: https://cognito-idp.<replaceable>{region}</replaceable>.amazonaws.com/<replaceable>{userPoolId}</replaceable>\n               . Required for the JWT authorizer type. Supported only for HTTP APIs.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
          ),
        ),
      ),
      name: v.pipe(v.string(), v.description('A string with a length between [1-128].')),
    }),
  )
  .output(CreateAuthorizerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ApisApiIdDeployments = os
  .route({
    method: 'GET',
    path: '/v2/apis/{apiId}/deployments',
    description: 'Gets the Deployments for an API.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      apiId: v.string(),
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
    }),
  )
  .output(GetDeploymentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ApisApiIdDeployments = os
  .route({
    method: 'POST',
    path: '/v2/apis/{apiId}/deployments',
    description: 'Creates a Deployment for an API.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      apiId: v.string(),
      description: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [0-1024].')),
      ),
      stageName: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [1-128].')),
      ),
    }),
  )
  .output(CreateDeploymentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Domainnames = os
  .route({
    method: 'GET',
    path: '/v2/domainnames',
    description: 'Gets the domain names for an AWS account.',
    successDescription: 'Success',
  })
  .input(v.object({ maxResults: v.optional(v.string()), nextToken: v.optional(v.string()) }))
  .output(GetDomainNamesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2Domainnames = os
  .route({
    method: 'POST',
    path: '/v2/domainnames',
    description: 'Creates a domain name.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      domainName: v.pipe(v.string(), v.description('A string with a length between [1-512].')),
      domainNameConfigurations: v.optional(
        v.pipe(
          v.array(DomainNameConfigurationSchema),
          v.description('The domain name configurations.'),
        ),
      ),
      mutualTlsAuthentication: v.optional(
        v.pipe(
          v.partial(
            v.object({
              TruststoreUri: v.intersect([
                UriWithLengthBetween1And2048Schema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example, s3://<replaceable>bucket-name</replaceable>/<replaceable>key-name</replaceable>. The truststore can contain certificates from public or private certificate authorities. To update the truststore, upload a new version to S3, and then update your custom domain name to use the new version. To update the truststore, you must have permissions to access the S3 object.',
                  ),
                ),
              ]),
              TruststoreVersion: v.intersect([
                StringWithLengthBetween1And64Schema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The version of the S3 object that contains your truststore. To specify a version, you must have versioning enabled for the S3 bucket.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The mutual TLS authentication configuration for a custom domain name.'),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), StringWithLengthBetween1And1600Schema),
          v.description('Represents a collection of tags associated with the resource.'),
        ),
      ),
    }),
  )
  .output(CreateDomainNameResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ApisApiIdIntegrations = os
  .route({
    method: 'GET',
    path: '/v2/apis/{apiId}/integrations',
    description: 'Gets the Integrations for an API.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      apiId: v.string(),
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
    }),
  )
  .output(GetIntegrationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ApisApiIdIntegrations = os
  .route({
    method: 'POST',
    path: '/v2/apis/{apiId}/integrations',
    description: 'Creates an Integration.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      apiId: v.string(),
      connectionId: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [1-1024].')),
      ),
      connectionType: v.optional(
        v.pipe(
          v.picklist(['INTERNET', 'VPC_LINK']),
          v.description('Represents a connection type.'),
        ),
      ),
      contentHandlingStrategy: v.optional(
        v.pipe(
          v.picklist(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT']),
          v.description(
            'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
          ),
        ),
      ),
      credentialsArn: v.optional(
        v.pipe(v.string(), v.description('Represents an Amazon Resource Name (ARN).')),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [0-1024].')),
      ),
      integrationMethod: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [1-64].')),
      ),
      integrationSubtype: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [1-128].')),
      ),
      integrationType: v.pipe(
        v.picklist(['AWS', 'HTTP', 'MOCK', 'HTTP_PROXY', 'AWS_PROXY']),
        v.description('Represents an API method integration type.'),
      ),
      integrationUri: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representation of a URI with a length between [1-2048].'),
        ),
      ),
      passthroughBehavior: v.optional(
        v.pipe(
          v.picklist(['WHEN_NO_MATCH', 'NEVER', 'WHEN_NO_TEMPLATES']),
          v.description(
            'Represents passthrough behavior for an integration response. Supported only for WebSocket APIs.',
          ),
        ),
      ),
      payloadFormatVersion: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [1-64].')),
      ),
      requestParameters: v.optional(
        v.pipe(
          v.record(v.string(), StringWithLengthBetween1And512Schema),
          v.description(
            '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
          ),
        ),
      ),
      requestTemplates: v.optional(
        v.pipe(
          v.record(v.string(), StringWithLengthBetween0And32KSchema),
          v.description(
            'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
          ),
        ),
      ),
      responseParameters: v.optional(
        v.pipe(
          v.record(v.string(), IntegrationParametersSchema),
          v.description(
            'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients.',
          ),
        ),
      ),
      templateSelectionExpression: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          ),
        ),
      ),
      timeoutInMillis: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(50), v.maxValue(30000)),
          v.description('An integer with a value between [50-30000].'),
        ),
      ),
      tlsConfig: v.optional(
        v.pipe(
          v.partial(
            v.object({
              ServerNameToVerify: v.intersect([
                StringWithLengthBetween1And512Schema,
                v.pipe(
                  v.any(),
                  v.description(
                    "If you specify a server name, API Gateway uses it to verify the hostname on the integration's certificate. The server name is also included in the TLS handshake to support Server Name Indication (SNI) or virtual hosting.",
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
          ),
        ),
      ),
    }),
  )
  .output(CreateIntegrationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponses = os
  .route({
    method: 'GET',
    path: '/v2/apis/{apiId}/integrations/{integrationId}/integrationresponses',
    description: 'Gets the IntegrationResponses for an Integration.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      apiId: v.string(),
      integrationId: v.string(),
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
    }),
  )
  .output(GetIntegrationResponsesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ApisApiIdIntegrationsIntegrationIdIntegrationresponses = os
  .route({
    method: 'POST',
    path: '/v2/apis/{apiId}/integrations/{integrationId}/integrationresponses',
    description: 'Creates an IntegrationResponses.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      apiId: v.string(),
      integrationId: v.string(),
      contentHandlingStrategy: v.optional(
        v.pipe(
          v.picklist(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT']),
          v.description(
            'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
          ),
        ),
      ),
      integrationResponseKey: v.pipe(
        v.string(),
        v.description(
          'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
        ),
      ),
      responseParameters: v.optional(
        v.pipe(
          v.record(v.string(), StringWithLengthBetween1And512Schema),
          v.description(
            '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
          ),
        ),
      ),
      responseTemplates: v.optional(
        v.pipe(
          v.record(v.string(), StringWithLengthBetween0And32KSchema),
          v.description(
            'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
          ),
        ),
      ),
      templateSelectionExpression: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          ),
        ),
      ),
    }),
  )
  .output(CreateIntegrationResponseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ApisApiIdModels = os
  .route({
    method: 'GET',
    path: '/v2/apis/{apiId}/models',
    description: 'Gets the Models for an API.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      apiId: v.string(),
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
    }),
  )
  .output(GetModelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ApisApiIdModels = os
  .route({
    method: 'POST',
    path: '/v2/apis/{apiId}/models',
    description: 'Creates a Model for an API.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      apiId: v.string(),
      contentType: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [1-256].')),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [0-1024].')),
      ),
      name: v.pipe(v.string(), v.description('A string with a length between [1-128].')),
      schema: v.pipe(v.string(), v.description('A string with a length between [0-32768].')),
    }),
  )
  .output(CreateModelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ApisApiIdRoutes = os
  .route({
    method: 'GET',
    path: '/v2/apis/{apiId}/routes',
    description: 'Gets the Routes for an API.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      apiId: v.string(),
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
    }),
  )
  .output(GetRoutesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ApisApiIdRoutes = os
  .route({
    method: 'POST',
    path: '/v2/apis/{apiId}/routes',
    description: 'Creates a Route for an API.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      apiId: v.string(),
      apiKeyRequired: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Specifies whether an API key is required for the route. Supported only for WebSocket APIs.',
          ),
        ),
      ),
      authorizationScopes: v.optional(
        v.pipe(
          v.array(StringWithLengthBetween1And64Schema),
          v.description(
            'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
          ),
        ),
      ),
      authorizationType: v.optional(
        v.pipe(
          v.picklist(['NONE', 'AWS_IAM', 'CUSTOM', 'JWT']),
          v.description(
            'The authorization type. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer. For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
          ),
        ),
      ),
      authorizerId: v.optional(v.pipe(v.string(), v.description('The identifier.'))),
      modelSelectionExpression: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          ),
        ),
      ),
      operationName: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [1-64].')),
      ),
      requestModels: v.optional(
        v.pipe(
          v.record(v.string(), StringWithLengthBetween1And128Schema),
          v.description('The route models.'),
        ),
      ),
      requestParameters: v.optional(
        v.pipe(
          v.record(v.string(), ParameterConstraintsSchema),
          v.description('The route parameters.'),
        ),
      ),
      routeKey: v.pipe(
        v.string(),
        v.description(
          'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
        ),
      ),
      routeResponseSelectionExpression: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          ),
        ),
      ),
      target: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [1-128].')),
      ),
    }),
  )
  .output(CreateRouteResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ApisApiIdRoutesRouteIdRouteresponses = os
  .route({
    method: 'GET',
    path: '/v2/apis/{apiId}/routes/{routeId}/routeresponses',
    description: 'Gets the RouteResponses for a Route.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      apiId: v.string(),
      routeId: v.string(),
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
    }),
  )
  .output(GetRouteResponsesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ApisApiIdRoutesRouteIdRouteresponses = os
  .route({
    method: 'POST',
    path: '/v2/apis/{apiId}/routes/{routeId}/routeresponses',
    description: 'Creates a RouteResponse for a Route.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      apiId: v.string(),
      routeId: v.string(),
      modelSelectionExpression: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          ),
        ),
      ),
      responseModels: v.optional(
        v.pipe(
          v.record(v.string(), StringWithLengthBetween1And128Schema),
          v.description('The route models.'),
        ),
      ),
      responseParameters: v.optional(
        v.pipe(
          v.record(v.string(), ParameterConstraintsSchema),
          v.description('The route parameters.'),
        ),
      ),
      routeResponseKey: v.pipe(
        v.string(),
        v.description(
          'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
        ),
      ),
    }),
  )
  .output(CreateRouteResponseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ApisApiIdStages = os
  .route({
    method: 'GET',
    path: '/v2/apis/{apiId}/stages',
    description: 'Gets the Stages for an API.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      apiId: v.string(),
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
    }),
  )
  .output(GetStagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ApisApiIdStages = os
  .route({
    method: 'POST',
    path: '/v2/apis/{apiId}/stages',
    description: 'Creates a Stage for an API.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      apiId: v.string(),
      accessLogSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              DestinationArn: v.intersect([
                ArnSchema,
                v.pipe(
                  v.any(),
                  v.description('The ARN of the CloudWatch Logs log group to receive access logs.'),
                ),
              ]),
              Format: v.intersect([
                StringWithLengthBetween1And1024Schema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A single line format of the access logs of data, as specified by selected $context variables. The format must include at least $context.requestId.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Settings for logging access in a stage.'),
        ),
      ),
      autoDeploy: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
          ),
        ),
      ),
      clientCertificateId: v.optional(v.pipe(v.string(), v.description('The identifier.'))),
      defaultRouteSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              DataTraceEnabled: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Specifies whether (true) or not (false) data trace logging is enabled for this route. This property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.',
                  ),
                ),
              ]),
              DetailedMetricsEnabled: v.intersect([
                BooleanSchema,
                v.pipe(v.any(), v.description('Specifies whether detailed metrics are enabled.')),
              ]),
              LoggingLevel: v.intersect([
                LoggingLevelSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Specifies the logging level for this route: INFO, ERROR, or OFF. This property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.',
                  ),
                ),
              ]),
              ThrottlingBurstLimit: v.intersect([
                IntegerSchema,
                v.pipe(v.any(), v.description('Specifies the throttling burst limit.')),
              ]),
              ThrottlingRateLimit: v.intersect([
                DoubleSchema,
                v.pipe(v.any(), v.description('Specifies the throttling rate limit.')),
              ]),
            }),
          ),
          v.description('Represents a collection of route settings.'),
        ),
      ),
      deploymentId: v.optional(v.pipe(v.string(), v.description('The identifier.'))),
      description: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [0-1024].')),
      ),
      routeSettings: v.optional(
        v.pipe(v.record(v.string(), RouteSettingsSchema), v.description('The route settings map.')),
      ),
      stageName: v.pipe(v.string(), v.description('A string with a length between [1-128].')),
      stageVariables: v.optional(
        v.pipe(
          v.record(v.string(), StringWithLengthBetween0And2048Schema),
          v.description('The stage variable map.'),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), StringWithLengthBetween1And1600Schema),
          v.description('Represents a collection of tags associated with the resource.'),
        ),
      ),
    }),
  )
  .output(CreateStageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Vpclinks = os
  .route({
    method: 'GET',
    path: '/v2/vpclinks',
    description: 'Gets a collection of VPC links.',
    successDescription: 'Success',
  })
  .input(v.object({ maxResults: v.optional(v.string()), nextToken: v.optional(v.string()) }))
  .output(GetVpcLinksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2Vpclinks = os
  .route({
    method: 'POST',
    path: '/v2/vpclinks',
    description: 'Creates a VPC link.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      name: v.pipe(v.string(), v.description('A string with a length between [1-128].')),
      securityGroupIds: v.optional(
        v.pipe(
          v.array(StringSchema),
          v.description('A list of security group IDs for the VPC link.'),
        ),
      ),
      subnetIds: v.pipe(
        v.array(StringSchema),
        v.description('A list of subnet IDs to include in the VPC link.'),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), StringWithLengthBetween1And1600Schema),
          v.description('Represents a collection of tags associated with the resource.'),
        ),
      ),
    }),
  )
  .output(CreateVpcLinkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2ApisApiIdStagesStageNameAccesslogsettings = os
  .route({
    method: 'DELETE',
    path: '/v2/apis/{apiId}/stages/{stageName}/accesslogsettings',
    description:
      'Deletes the AccessLogSettings for a Stage. To disable access logging for a Stage, delete its AccessLogSettings.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ apiId: v.string(), stageName: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ApisApiId = os
  .route({
    method: 'GET',
    path: '/v2/apis/{apiId}',
    description: 'Gets an Api resource.',
    successDescription: 'Success',
  })
  .input(v.object({ apiId: v.string() }))
  .output(GetApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV2ApisApiId = os
  .route({
    method: 'PUT',
    path: '/v2/apis/{apiId}',
    description: 'Puts an Api resource.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      apiId: v.string(),
      basepath: v.optional(v.string()),
      failOnWarnings: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      body: v.pipe(
        v.string(),
        v.description('The OpenAPI definition. Supported only for HTTP APIs.'),
      ),
    }),
  )
  .output(ReimportApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2ApisApiId = os
  .route({
    method: 'DELETE',
    path: '/v2/apis/{apiId}',
    description: 'Deletes an Api resource.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ apiId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2ApisApiId = os
  .route({
    method: 'PATCH',
    path: '/v2/apis/{apiId}',
    description: 'Updates an Api resource.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      apiId: v.string(),
      apiKeySelectionExpression: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          ),
        ),
      ),
      corsConfiguration: v.optional(
        v.pipe(
          v.partial(
            v.object({
              AllowCredentials: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Specifies whether credentials are included in the CORS request. Supported only for HTTP APIs.',
                  ),
                ),
              ]),
              AllowHeaders: v.intersect([
                CorsHeaderListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Represents a collection of allowed headers. Supported only for HTTP APIs.',
                  ),
                ),
              ]),
              AllowMethods: v.intersect([
                CorsMethodListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Represents a collection of allowed HTTP methods. Supported only for HTTP APIs.',
                  ),
                ),
              ]),
              AllowOrigins: v.intersect([
                CorsOriginListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Represents a collection of allowed origins. Supported only for HTTP APIs.',
                  ),
                ),
              ]),
              ExposeHeaders: v.intersect([
                CorsHeaderListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Represents a collection of exposed headers. Supported only for HTTP APIs.',
                  ),
                ),
              ]),
              MaxAge: v.intersect([
                IntegerWithLengthBetweenMinus1And86400Schema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The number of seconds that the browser should cache preflight request results. Supported only for HTTP APIs.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Represents a CORS configuration. Supported only for HTTP APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html">Configuring CORS</a> for more information.',
          ),
        ),
      ),
      credentialsArn: v.optional(
        v.pipe(v.string(), v.description('Represents an Amazon Resource Name (ARN).')),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [0-1024].')),
      ),
      disableSchemaValidation: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
          ),
        ),
      ),
      disableExecuteApiEndpoint: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
          ),
        ),
      ),
      name: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [1-128].')),
      ),
      routeKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
          ),
        ),
      ),
      routeSelectionExpression: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          ),
        ),
      ),
      target: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representation of a URI with a length between [1-2048].'),
        ),
      ),
      version: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [1-64].')),
      ),
    }),
  )
  .output(UpdateApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2DomainnamesDomainNameApimappingsApiMappingId = os
  .route({
    method: 'GET',
    path: '/v2/domainnames/{domainName}/apimappings/{apiMappingId}',
    description: 'Gets an API mapping.',
    successDescription: 'Success',
  })
  .input(v.object({ apiMappingId: v.string(), domainName: v.string() }))
  .output(GetApiMappingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2DomainnamesDomainNameApimappingsApiMappingId = os
  .route({
    method: 'DELETE',
    path: '/v2/domainnames/{domainName}/apimappings/{apiMappingId}',
    description: 'Deletes an API mapping.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ apiMappingId: v.string(), domainName: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2DomainnamesDomainNameApimappingsApiMappingId = os
  .route({
    method: 'PATCH',
    path: '/v2/domainnames/{domainName}/apimappings/{apiMappingId}',
    description: 'The API mapping.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      apiMappingId: v.string(),
      domainName: v.string(),
      apiId: v.pipe(v.string(), v.description('The identifier.')),
      apiMappingKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
          ),
        ),
      ),
      stage: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [1-128].')),
      ),
    }),
  )
  .output(UpdateApiMappingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ApisApiIdAuthorizersAuthorizerId = os
  .route({
    method: 'GET',
    path: '/v2/apis/{apiId}/authorizers/{authorizerId}',
    description: 'Gets an Authorizer.',
    successDescription: 'Success',
  })
  .input(v.object({ apiId: v.string(), authorizerId: v.string() }))
  .output(GetAuthorizerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2ApisApiIdAuthorizersAuthorizerId = os
  .route({
    method: 'DELETE',
    path: '/v2/apis/{apiId}/authorizers/{authorizerId}',
    description: 'Deletes an Authorizer.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ apiId: v.string(), authorizerId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2ApisApiIdAuthorizersAuthorizerId = os
  .route({
    method: 'PATCH',
    path: '/v2/apis/{apiId}/authorizers/{authorizerId}',
    description: 'Updates an Authorizer.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      apiId: v.string(),
      authorizerId: v.string(),
      authorizerCredentialsArn: v.optional(
        v.pipe(v.string(), v.description('Represents an Amazon Resource Name (ARN).')),
      ),
      authorizerPayloadFormatVersion: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [1-64].')),
      ),
      authorizerResultTtlInSeconds: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(3600)),
          v.description('An integer with a value between [0-3600].'),
        ),
      ),
      authorizerType: v.optional(
        v.pipe(
          v.picklist(['REQUEST', 'JWT']),
          v.description(
            'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
          ),
        ),
      ),
      authorizerUri: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representation of a URI with a length between [1-2048].'),
        ),
      ),
      enableSimpleResponses: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Specifies whether a Lambda authorizer returns a response in a simple format. By default, a Lambda authorizer must return an IAM policy. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
          ),
        ),
      ),
      identitySource: v.optional(
        v.pipe(
          v.array(StringSchema),
          v.description(
            'The identity source for which authorization is requested. For the REQUEST authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an Auth header, a Name query string parameter are defined as identity sources, this value is $method.request.header.Auth, $method.request.querystring.Name. These parameters will be used to derive the authorization caching key and to perform runtime validation of the REQUEST authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional.',
          ),
        ),
      ),
      identityValidationExpression: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [0-1024].')),
      ),
      jwtConfiguration: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Audience: v.intersect([
                ListOfStringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A list of the intended recipients of the JWT. A valid JWT must provide an aud that matches at least one entry in this list. See <a href="https://tools.ietf.org/html/rfc7519#section-4.1.3">RFC 7519</a>. Supported only for HTTP APIs.',
                  ),
                ),
              ]),
              Issuer: v.intersect([
                UriWithLengthBetween1And2048Schema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The base domain of the identity provider that issues JSON Web Tokens. For example, an Amazon Cognito user pool has the following format: https://cognito-idp.<replaceable>{region}</replaceable>.amazonaws.com/<replaceable>{userPoolId}</replaceable>\n               . Required for the JWT authorizer type. Supported only for HTTP APIs.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
          ),
        ),
      ),
      name: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [1-128].')),
      ),
    }),
  )
  .output(UpdateAuthorizerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2ApisApiIdCors = os
  .route({
    method: 'DELETE',
    path: '/v2/apis/{apiId}/cors',
    description: 'Deletes a CORS configuration.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ apiId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ApisApiIdDeploymentsDeploymentId = os
  .route({
    method: 'GET',
    path: '/v2/apis/{apiId}/deployments/{deploymentId}',
    description: 'Gets a Deployment.',
    successDescription: 'Success',
  })
  .input(v.object({ apiId: v.string(), deploymentId: v.string() }))
  .output(GetDeploymentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2ApisApiIdDeploymentsDeploymentId = os
  .route({
    method: 'DELETE',
    path: '/v2/apis/{apiId}/deployments/{deploymentId}',
    description: 'Deletes a Deployment.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ apiId: v.string(), deploymentId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2ApisApiIdDeploymentsDeploymentId = os
  .route({
    method: 'PATCH',
    path: '/v2/apis/{apiId}/deployments/{deploymentId}',
    description: 'Updates a Deployment.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      apiId: v.string(),
      deploymentId: v.string(),
      description: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [0-1024].')),
      ),
    }),
  )
  .output(UpdateDeploymentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2DomainnamesDomainName = os
  .route({
    method: 'GET',
    path: '/v2/domainnames/{domainName}',
    description: 'Gets a domain name.',
    successDescription: 'Success',
  })
  .input(v.object({ domainName: v.string() }))
  .output(GetDomainNameResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2DomainnamesDomainName = os
  .route({
    method: 'DELETE',
    path: '/v2/domainnames/{domainName}',
    description: 'Deletes a domain name.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ domainName: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2DomainnamesDomainName = os
  .route({
    method: 'PATCH',
    path: '/v2/domainnames/{domainName}',
    description: 'Updates a domain name.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      domainName: v.string(),
      domainNameConfigurations: v.optional(
        v.pipe(
          v.array(DomainNameConfigurationSchema),
          v.description('The domain name configurations.'),
        ),
      ),
      mutualTlsAuthentication: v.optional(
        v.pipe(
          v.partial(
            v.object({
              TruststoreUri: v.intersect([
                UriWithLengthBetween1And2048Schema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example, s3://<replaceable>bucket-name</replaceable>/<replaceable>key-name</replaceable>. The truststore can contain certificates from public or private certificate authorities. To update the truststore, upload a new version to S3, and then update your custom domain name to use the new version. To update the truststore, you must have permissions to access the S3 object.',
                  ),
                ),
              ]),
              TruststoreVersion: v.intersect([
                StringWithLengthBetween1And64Schema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The version of the S3 object that contains your truststore. To specify a version, you must have versioning enabled for the S3 bucket.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The mutual TLS authentication configuration for a custom domain name.'),
        ),
      ),
    }),
  )
  .output(UpdateDomainNameResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ApisApiIdIntegrationsIntegrationId = os
  .route({
    method: 'GET',
    path: '/v2/apis/{apiId}/integrations/{integrationId}',
    description: 'Gets an Integration.',
    successDescription: 'Success',
  })
  .input(v.object({ apiId: v.string(), integrationId: v.string() }))
  .output(GetIntegrationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2ApisApiIdIntegrationsIntegrationId = os
  .route({
    method: 'DELETE',
    path: '/v2/apis/{apiId}/integrations/{integrationId}',
    description: 'Deletes an Integration.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ apiId: v.string(), integrationId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2ApisApiIdIntegrationsIntegrationId = os
  .route({
    method: 'PATCH',
    path: '/v2/apis/{apiId}/integrations/{integrationId}',
    description: 'Updates an Integration.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      apiId: v.string(),
      integrationId: v.string(),
      connectionId: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [1-1024].')),
      ),
      connectionType: v.optional(
        v.pipe(
          v.picklist(['INTERNET', 'VPC_LINK']),
          v.description('Represents a connection type.'),
        ),
      ),
      contentHandlingStrategy: v.optional(
        v.pipe(
          v.picklist(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT']),
          v.description(
            'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
          ),
        ),
      ),
      credentialsArn: v.optional(
        v.pipe(v.string(), v.description('Represents an Amazon Resource Name (ARN).')),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [0-1024].')),
      ),
      integrationMethod: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [1-64].')),
      ),
      integrationSubtype: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [1-128].')),
      ),
      integrationType: v.optional(
        v.pipe(
          v.picklist(['AWS', 'HTTP', 'MOCK', 'HTTP_PROXY', 'AWS_PROXY']),
          v.description('Represents an API method integration type.'),
        ),
      ),
      integrationUri: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representation of a URI with a length between [1-2048].'),
        ),
      ),
      passthroughBehavior: v.optional(
        v.pipe(
          v.picklist(['WHEN_NO_MATCH', 'NEVER', 'WHEN_NO_TEMPLATES']),
          v.description(
            'Represents passthrough behavior for an integration response. Supported only for WebSocket APIs.',
          ),
        ),
      ),
      payloadFormatVersion: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [1-64].')),
      ),
      requestParameters: v.optional(
        v.pipe(
          v.record(v.string(), StringWithLengthBetween1And512Schema),
          v.description(
            '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
          ),
        ),
      ),
      requestTemplates: v.optional(
        v.pipe(
          v.record(v.string(), StringWithLengthBetween0And32KSchema),
          v.description(
            'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
          ),
        ),
      ),
      responseParameters: v.optional(
        v.pipe(
          v.record(v.string(), IntegrationParametersSchema),
          v.description(
            'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients.',
          ),
        ),
      ),
      templateSelectionExpression: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          ),
        ),
      ),
      timeoutInMillis: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(50), v.maxValue(30000)),
          v.description('An integer with a value between [50-30000].'),
        ),
      ),
      tlsConfig: v.optional(
        v.pipe(
          v.partial(
            v.object({
              ServerNameToVerify: v.intersect([
                StringWithLengthBetween1And512Schema,
                v.pipe(
                  v.any(),
                  v.description(
                    "If you specify a server name, API Gateway uses it to verify the hostname on the integration's certificate. The server name is also included in the TLS handshake to support Server Name Indication (SNI) or virtual hosting.",
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
          ),
        ),
      ),
    }),
  )
  .output(UpdateIntegrationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseId = os
  .route({
    method: 'GET',
    path: '/v2/apis/{apiId}/integrations/{integrationId}/integrationresponses/{integrationResponseId}',
    description: 'Gets an IntegrationResponses.',
    successDescription: 'Success',
  })
  .input(
    v.object({ apiId: v.string(), integrationId: v.string(), integrationResponseId: v.string() }),
  )
  .output(GetIntegrationResponseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseId =
  os
    .route({
      method: 'DELETE',
      path: '/v2/apis/{apiId}/integrations/{integrationId}/integrationresponses/{integrationResponseId}',
      description: 'Deletes an IntegrationResponses.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({ apiId: v.string(), integrationId: v.string(), integrationResponseId: v.string() }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseId = os
  .route({
    method: 'PATCH',
    path: '/v2/apis/{apiId}/integrations/{integrationId}/integrationresponses/{integrationResponseId}',
    description: 'Updates an IntegrationResponses.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      apiId: v.string(),
      integrationId: v.string(),
      integrationResponseId: v.string(),
      contentHandlingStrategy: v.optional(
        v.pipe(
          v.picklist(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT']),
          v.description(
            'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
          ),
        ),
      ),
      integrationResponseKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
          ),
        ),
      ),
      responseParameters: v.optional(
        v.pipe(
          v.record(v.string(), StringWithLengthBetween1And512Schema),
          v.description(
            '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
          ),
        ),
      ),
      responseTemplates: v.optional(
        v.pipe(
          v.record(v.string(), StringWithLengthBetween0And32KSchema),
          v.description(
            'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
          ),
        ),
      ),
      templateSelectionExpression: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          ),
        ),
      ),
    }),
  )
  .output(UpdateIntegrationResponseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ApisApiIdModelsModelId = os
  .route({
    method: 'GET',
    path: '/v2/apis/{apiId}/models/{modelId}',
    description: 'Gets a Model.',
    successDescription: 'Success',
  })
  .input(v.object({ apiId: v.string(), modelId: v.string() }))
  .output(GetModelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2ApisApiIdModelsModelId = os
  .route({
    method: 'DELETE',
    path: '/v2/apis/{apiId}/models/{modelId}',
    description: 'Deletes a Model.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ apiId: v.string(), modelId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2ApisApiIdModelsModelId = os
  .route({
    method: 'PATCH',
    path: '/v2/apis/{apiId}/models/{modelId}',
    description: 'Updates a Model.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      apiId: v.string(),
      modelId: v.string(),
      contentType: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [1-256].')),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [0-1024].')),
      ),
      name: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [1-128].')),
      ),
      schema: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [0-32768].')),
      ),
    }),
  )
  .output(UpdateModelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ApisApiIdRoutesRouteId = os
  .route({
    method: 'GET',
    path: '/v2/apis/{apiId}/routes/{routeId}',
    description: 'Gets a Route.',
    successDescription: 'Success',
  })
  .input(v.object({ apiId: v.string(), routeId: v.string() }))
  .output(GetRouteResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2ApisApiIdRoutesRouteId = os
  .route({
    method: 'DELETE',
    path: '/v2/apis/{apiId}/routes/{routeId}',
    description: 'Deletes a Route.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ apiId: v.string(), routeId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2ApisApiIdRoutesRouteId = os
  .route({
    method: 'PATCH',
    path: '/v2/apis/{apiId}/routes/{routeId}',
    description: 'Updates a Route.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      apiId: v.string(),
      routeId: v.string(),
      apiKeyRequired: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Specifies whether an API key is required for the route. Supported only for WebSocket APIs.',
          ),
        ),
      ),
      authorizationScopes: v.optional(
        v.pipe(
          v.array(StringWithLengthBetween1And64Schema),
          v.description(
            'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
          ),
        ),
      ),
      authorizationType: v.optional(
        v.pipe(
          v.picklist(['NONE', 'AWS_IAM', 'CUSTOM', 'JWT']),
          v.description(
            'The authorization type. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer. For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
          ),
        ),
      ),
      authorizerId: v.optional(v.pipe(v.string(), v.description('The identifier.'))),
      modelSelectionExpression: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          ),
        ),
      ),
      operationName: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [1-64].')),
      ),
      requestModels: v.optional(
        v.pipe(
          v.record(v.string(), StringWithLengthBetween1And128Schema),
          v.description('The route models.'),
        ),
      ),
      requestParameters: v.optional(
        v.pipe(
          v.record(v.string(), ParameterConstraintsSchema),
          v.description('The route parameters.'),
        ),
      ),
      routeKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
          ),
        ),
      ),
      routeResponseSelectionExpression: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          ),
        ),
      ),
      target: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [1-128].')),
      ),
    }),
  )
  .output(UpdateRouteResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2ApisApiIdRoutesRouteIdRequestparametersRequestParameterKey = os
  .route({
    method: 'DELETE',
    path: '/v2/apis/{apiId}/routes/{routeId}/requestparameters/{requestParameterKey}',
    description: 'Deletes a route request parameter.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ apiId: v.string(), requestParameterKey: v.string(), routeId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseId = os
  .route({
    method: 'GET',
    path: '/v2/apis/{apiId}/routes/{routeId}/routeresponses/{routeResponseId}',
    description: 'Gets a RouteResponse.',
    successDescription: 'Success',
  })
  .input(v.object({ apiId: v.string(), routeId: v.string(), routeResponseId: v.string() }))
  .output(GetRouteResponseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseId = os
  .route({
    method: 'DELETE',
    path: '/v2/apis/{apiId}/routes/{routeId}/routeresponses/{routeResponseId}',
    description: 'Deletes a RouteResponse.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ apiId: v.string(), routeId: v.string(), routeResponseId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseId = os
  .route({
    method: 'PATCH',
    path: '/v2/apis/{apiId}/routes/{routeId}/routeresponses/{routeResponseId}',
    description: 'Updates a RouteResponse.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      apiId: v.string(),
      routeId: v.string(),
      routeResponseId: v.string(),
      modelSelectionExpression: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
          ),
        ),
      ),
      responseModels: v.optional(
        v.pipe(
          v.record(v.string(), StringWithLengthBetween1And128Schema),
          v.description('The route models.'),
        ),
      ),
      responseParameters: v.optional(
        v.pipe(
          v.record(v.string(), ParameterConstraintsSchema),
          v.description('The route parameters.'),
        ),
      ),
      routeResponseKey: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
          ),
        ),
      ),
    }),
  )
  .output(UpdateRouteResponseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2ApisApiIdStagesStageNameRoutesettingsRouteKey = os
  .route({
    method: 'DELETE',
    path: '/v2/apis/{apiId}/stages/{stageName}/routesettings/{routeKey}',
    description: 'Deletes the RouteSettings for a stage.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ apiId: v.string(), routeKey: v.string(), stageName: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ApisApiIdStagesStageName = os
  .route({
    method: 'GET',
    path: '/v2/apis/{apiId}/stages/{stageName}',
    description: 'Gets a Stage.',
    successDescription: 'Success',
  })
  .input(v.object({ apiId: v.string(), stageName: v.string() }))
  .output(GetStageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2ApisApiIdStagesStageName = os
  .route({
    method: 'DELETE',
    path: '/v2/apis/{apiId}/stages/{stageName}',
    description: 'Deletes a Stage.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ apiId: v.string(), stageName: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2ApisApiIdStagesStageName = os
  .route({
    method: 'PATCH',
    path: '/v2/apis/{apiId}/stages/{stageName}',
    description: 'Updates a Stage.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      apiId: v.string(),
      stageName: v.string(),
      accessLogSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              DestinationArn: v.intersect([
                ArnSchema,
                v.pipe(
                  v.any(),
                  v.description('The ARN of the CloudWatch Logs log group to receive access logs.'),
                ),
              ]),
              Format: v.intersect([
                StringWithLengthBetween1And1024Schema,
                v.pipe(
                  v.any(),
                  v.description(
                    'A single line format of the access logs of data, as specified by selected $context variables. The format must include at least $context.requestId.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Settings for logging access in a stage.'),
        ),
      ),
      autoDeploy: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
          ),
        ),
      ),
      clientCertificateId: v.optional(v.pipe(v.string(), v.description('The identifier.'))),
      defaultRouteSettings: v.optional(
        v.pipe(
          v.partial(
            v.object({
              DataTraceEnabled: v.intersect([
                BooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Specifies whether (true) or not (false) data trace logging is enabled for this route. This property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.',
                  ),
                ),
              ]),
              DetailedMetricsEnabled: v.intersect([
                BooleanSchema,
                v.pipe(v.any(), v.description('Specifies whether detailed metrics are enabled.')),
              ]),
              LoggingLevel: v.intersect([
                LoggingLevelSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Specifies the logging level for this route: INFO, ERROR, or OFF. This property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.',
                  ),
                ),
              ]),
              ThrottlingBurstLimit: v.intersect([
                IntegerSchema,
                v.pipe(v.any(), v.description('Specifies the throttling burst limit.')),
              ]),
              ThrottlingRateLimit: v.intersect([
                DoubleSchema,
                v.pipe(v.any(), v.description('Specifies the throttling rate limit.')),
              ]),
            }),
          ),
          v.description('Represents a collection of route settings.'),
        ),
      ),
      deploymentId: v.optional(v.pipe(v.string(), v.description('The identifier.'))),
      description: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [0-1024].')),
      ),
      routeSettings: v.optional(
        v.pipe(v.record(v.string(), RouteSettingsSchema), v.description('The route settings map.')),
      ),
      stageVariables: v.optional(
        v.pipe(
          v.record(v.string(), StringWithLengthBetween0And2048Schema),
          v.description('The stage variable map.'),
        ),
      ),
    }),
  )
  .output(UpdateStageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2VpclinksVpcLinkId = os
  .route({
    method: 'GET',
    path: '/v2/vpclinks/{vpcLinkId}',
    description: 'Gets a VPC link.',
    successDescription: 'Success',
  })
  .input(v.object({ vpcLinkId: v.string() }))
  .output(GetVpcLinkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2VpclinksVpcLinkId = os
  .route({
    method: 'DELETE',
    path: '/v2/vpclinks/{vpcLinkId}',
    description: 'Deletes a VPC link.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(v.object({ vpcLinkId: v.string() }))
  .output(DeleteVpcLinkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2VpclinksVpcLinkId = os
  .route({
    method: 'PATCH',
    path: '/v2/vpclinks/{vpcLinkId}',
    description: 'Updates a VPC link.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      vpcLinkId: v.string(),
      name: v.optional(
        v.pipe(v.string(), v.description('A string with a length between [1-128].')),
      ),
    }),
  )
  .output(UpdateVpcLinkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ApisApiIdExportsSpecificationOutputType = os
  .route({
    method: 'GET',
    path: '/v2/apis/{apiId}/exports/{specification}#outputType',
    successDescription: 'Success',
  })
  .input(
    v.object({
      apiId: v.string(),
      specification: v.string(),
      exportVersion: v.optional(v.string()),
      includeExtensions: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      outputType: v.string(),
      stageName: v.optional(v.string()),
    }),
  )
  .output(ExportApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2ApisApiIdStagesStageNameCacheAuthorizers = os
  .route({
    method: 'DELETE',
    path: '/v2/apis/{apiId}/stages/{stageName}/cache/authorizers',
    description: 'Resets all authorizer cache entries on a stage. Supported only for HTTP APIs.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ apiId: v.string(), stageName: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ApisApiIdModelsModelIdTemplate = os
  .route({
    method: 'GET',
    path: '/v2/apis/{apiId}/models/{modelId}/template',
    description: 'Gets a model template.',
    successDescription: 'Success',
  })
  .input(v.object({ apiId: v.string(), modelId: v.string() }))
  .output(GetModelTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2TagsResourceArn = os
  .route({
    method: 'GET',
    path: '/v2/tags/{resource-arn}',
    description: 'Gets a collection of Tag resources.',
    successDescription: 'Success',
  })
  .input(v.object({ 'resource-arn': v.string() }))
  .output(GetTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2TagsResourceArn = os
  .route({
    method: 'POST',
    path: '/v2/tags/{resource-arn}',
    description: 'Creates a new Tag resource to represent a tag.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'resource-arn': v.string(),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), StringWithLengthBetween1And1600Schema),
          v.description('Represents a collection of tags associated with the resource.'),
        ),
      ),
    }),
  )
  .output(TagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2TagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/v2/tags/{resource-arn}#tagKeys',
    description: 'Deletes a Tag.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'resource-arn': v.string(),
      tagKeys: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(StringSchema),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
