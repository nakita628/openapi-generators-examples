import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  )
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
    z.object({
      apiKeySelectionExpression: z
        .string()
        .meta({
          description:
            'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        })
        .exactOptional(),
      corsConfiguration: z
        .object({
          AllowCredentials: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description:
                    'Specifies whether credentials are included in the CORS request. Supported only for HTTP APIs.',
                }),
            )
            .exactOptional(),
          AllowHeaders: z
            .intersection(
              CorsHeaderListSchema,
              z
                .any()
                .meta({
                  description:
                    'Represents a collection of allowed headers. Supported only for HTTP APIs.',
                }),
            )
            .exactOptional(),
          AllowMethods: z
            .intersection(
              CorsMethodListSchema,
              z
                .any()
                .meta({
                  description:
                    'Represents a collection of allowed HTTP methods. Supported only for HTTP APIs.',
                }),
            )
            .exactOptional(),
          AllowOrigins: z
            .intersection(
              CorsOriginListSchema,
              z
                .any()
                .meta({
                  description:
                    'Represents a collection of allowed origins. Supported only for HTTP APIs.',
                }),
            )
            .exactOptional(),
          ExposeHeaders: z
            .intersection(
              CorsHeaderListSchema,
              z
                .any()
                .meta({
                  description:
                    'Represents a collection of exposed headers. Supported only for HTTP APIs.',
                }),
            )
            .exactOptional(),
          MaxAge: z
            .intersection(
              IntegerWithLengthBetweenMinus1And86400Schema,
              z
                .any()
                .meta({
                  description:
                    'The number of seconds that the browser should cache preflight request results. Supported only for HTTP APIs.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Represents a CORS configuration. Supported only for HTTP APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html">Configuring CORS</a> for more information.',
        })
        .exactOptional(),
      credentialsArn: z
        .string()
        .meta({ description: 'Represents an Amazon Resource Name (ARN).' })
        .exactOptional(),
      description: z
        .string()
        .meta({ description: 'A string with a length between [0-1024].' })
        .exactOptional(),
      disableSchemaValidation: z
        .boolean()
        .meta({
          description:
            'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
        })
        .exactOptional(),
      disableExecuteApiEndpoint: z
        .boolean()
        .meta({
          description:
            'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
        })
        .exactOptional(),
      name: z.string().meta({ description: 'A string with a length between [1-128].' }),
      protocolType: z
        .enum(['WEBSOCKET', 'HTTP'])
        .meta({ description: 'Represents a protocol type.' }),
      routeKey: z
        .string()
        .meta({
          description:
            'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
        })
        .exactOptional(),
      routeSelectionExpression: z
        .string()
        .meta({
          description:
            'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        })
        .exactOptional(),
      tags: z
        .record(z.string(), StringWithLengthBetween1And1600Schema)
        .meta({ description: 'Represents a collection of tags associated with the resource.' })
        .exactOptional(),
      target: z
        .string()
        .meta({ description: 'A string representation of a URI with a length between [1-2048].' })
        .exactOptional(),
      version: z
        .string()
        .meta({ description: 'A string with a length between [1-64].' })
        .exactOptional(),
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
    z.object({
      basepath: z.string().exactOptional(),
      failOnWarnings: z.stringbool().exactOptional(),
      body: z
        .string()
        .meta({ description: 'The OpenAPI definition. Supported only for HTTP APIs.' }),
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
    z.object({
      domainName: z.string(),
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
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
    z.object({
      domainName: z.string(),
      apiId: z.string().meta({ description: 'The identifier.' }),
      apiMappingKey: z
        .string()
        .meta({
          description:
            'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
        })
        .exactOptional(),
      stage: z.string().meta({ description: 'A string with a length between [1-128].' }),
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
    z.object({
      apiId: z.string(),
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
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
    z.object({
      apiId: z.string(),
      authorizerCredentialsArn: z
        .string()
        .meta({ description: 'Represents an Amazon Resource Name (ARN).' })
        .exactOptional(),
      authorizerPayloadFormatVersion: z
        .string()
        .meta({ description: 'A string with a length between [1-64].' })
        .exactOptional(),
      authorizerResultTtlInSeconds: z
        .int()
        .min(0)
        .max(3600)
        .meta({ description: 'An integer with a value between [0-3600].' })
        .exactOptional(),
      authorizerType: z
        .enum(['REQUEST', 'JWT'])
        .meta({
          description:
            'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
        }),
      authorizerUri: z
        .string()
        .meta({ description: 'A string representation of a URI with a length between [1-2048].' })
        .exactOptional(),
      enableSimpleResponses: z
        .boolean()
        .meta({
          description:
            'Specifies whether a Lambda authorizer returns a response in a simple format. By default, a Lambda authorizer must return an IAM policy. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
        })
        .exactOptional(),
      identitySource: z
        .array(StringSchema)
        .meta({
          description:
            'The identity source for which authorization is requested. For the REQUEST authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an Auth header, a Name query string parameter are defined as identity sources, this value is $method.request.header.Auth, $method.request.querystring.Name. These parameters will be used to derive the authorization caching key and to perform runtime validation of the REQUEST authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional.',
        }),
      identityValidationExpression: z
        .string()
        .meta({ description: 'A string with a length between [0-1024].' })
        .exactOptional(),
      jwtConfiguration: z
        .object({
          Audience: z
            .intersection(
              ListOfStringSchema,
              z
                .any()
                .meta({
                  description:
                    'A list of the intended recipients of the JWT. A valid JWT must provide an aud that matches at least one entry in this list. See <a href="https://tools.ietf.org/html/rfc7519#section-4.1.3">RFC 7519</a>. Supported only for HTTP APIs.',
                }),
            )
            .exactOptional(),
          Issuer: z
            .intersection(
              UriWithLengthBetween1And2048Schema,
              z
                .any()
                .meta({
                  description:
                    'The base domain of the identity provider that issues JSON Web Tokens. For example, an Amazon Cognito user pool has the following format: https://cognito-idp.<replaceable>{region}</replaceable>.amazonaws.com/<replaceable>{userPoolId}</replaceable>\n               . Required for the JWT authorizer type. Supported only for HTTP APIs.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
        })
        .exactOptional(),
      name: z.string().meta({ description: 'A string with a length between [1-128].' }),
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
    z.object({
      apiId: z.string(),
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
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
    z.object({
      apiId: z.string(),
      description: z
        .string()
        .meta({ description: 'A string with a length between [0-1024].' })
        .exactOptional(),
      stageName: z
        .string()
        .meta({ description: 'A string with a length between [1-128].' })
        .exactOptional(),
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
  .input(
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  )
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
    z.object({
      domainName: z.string().meta({ description: 'A string with a length between [1-512].' }),
      domainNameConfigurations: z
        .array(DomainNameConfigurationSchema)
        .meta({ description: 'The domain name configurations.' })
        .exactOptional(),
      mutualTlsAuthentication: z
        .object({
          TruststoreUri: z
            .intersection(
              UriWithLengthBetween1And2048Schema,
              z
                .any()
                .meta({
                  description:
                    'An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example, s3://<replaceable>bucket-name</replaceable>/<replaceable>key-name</replaceable>. The truststore can contain certificates from public or private certificate authorities. To update the truststore, upload a new version to S3, and then update your custom domain name to use the new version. To update the truststore, you must have permissions to access the S3 object.',
                }),
            )
            .exactOptional(),
          TruststoreVersion: z
            .intersection(
              StringWithLengthBetween1And64Schema,
              z
                .any()
                .meta({
                  description:
                    'The version of the S3 object that contains your truststore. To specify a version, you must have versioning enabled for the S3 bucket.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'The mutual TLS authentication configuration for a custom domain name.',
        })
        .exactOptional(),
      tags: z
        .record(z.string(), StringWithLengthBetween1And1600Schema)
        .meta({ description: 'Represents a collection of tags associated with the resource.' })
        .exactOptional(),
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
    z.object({
      apiId: z.string(),
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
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
    z.object({
      apiId: z.string(),
      connectionId: z
        .string()
        .meta({ description: 'A string with a length between [1-1024].' })
        .exactOptional(),
      connectionType: z
        .enum(['INTERNET', 'VPC_LINK'])
        .meta({ description: 'Represents a connection type.' })
        .exactOptional(),
      contentHandlingStrategy: z
        .enum(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT'])
        .meta({
          description:
            'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
        })
        .exactOptional(),
      credentialsArn: z
        .string()
        .meta({ description: 'Represents an Amazon Resource Name (ARN).' })
        .exactOptional(),
      description: z
        .string()
        .meta({ description: 'A string with a length between [0-1024].' })
        .exactOptional(),
      integrationMethod: z
        .string()
        .meta({ description: 'A string with a length between [1-64].' })
        .exactOptional(),
      integrationSubtype: z
        .string()
        .meta({ description: 'A string with a length between [1-128].' })
        .exactOptional(),
      integrationType: z
        .enum(['AWS', 'HTTP', 'MOCK', 'HTTP_PROXY', 'AWS_PROXY'])
        .meta({ description: 'Represents an API method integration type.' }),
      integrationUri: z
        .string()
        .meta({ description: 'A string representation of a URI with a length between [1-2048].' })
        .exactOptional(),
      passthroughBehavior: z
        .enum(['WHEN_NO_MATCH', 'NEVER', 'WHEN_NO_TEMPLATES'])
        .meta({
          description:
            'Represents passthrough behavior for an integration response. Supported only for WebSocket APIs.',
        })
        .exactOptional(),
      payloadFormatVersion: z
        .string()
        .meta({ description: 'A string with a length between [1-64].' })
        .exactOptional(),
      requestParameters: z
        .record(z.string(), StringWithLengthBetween1And512Schema)
        .meta({
          description:
            '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
        })
        .exactOptional(),
      requestTemplates: z
        .record(z.string(), StringWithLengthBetween0And32KSchema)
        .meta({
          description:
            'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
        })
        .exactOptional(),
      responseParameters: z
        .record(z.string(), IntegrationParametersSchema)
        .meta({
          description:
            'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients.',
        })
        .exactOptional(),
      templateSelectionExpression: z
        .string()
        .meta({
          description:
            'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        })
        .exactOptional(),
      timeoutInMillis: z
        .int()
        .min(50)
        .max(30000)
        .meta({ description: 'An integer with a value between [50-30000].' })
        .exactOptional(),
      tlsConfig: z
        .object({
          ServerNameToVerify: z
            .intersection(
              StringWithLengthBetween1And512Schema,
              z
                .any()
                .meta({
                  description:
                    "If you specify a server name, API Gateway uses it to verify the hostname on the integration's certificate. The server name is also included in the TLS handshake to support Server Name Indication (SNI) or virtual hosting.",
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
        })
        .exactOptional(),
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
    z.object({
      apiId: z.string(),
      integrationId: z.string(),
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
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
    z.object({
      apiId: z.string(),
      integrationId: z.string(),
      contentHandlingStrategy: z
        .enum(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT'])
        .meta({
          description:
            'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
        })
        .exactOptional(),
      integrationResponseKey: z
        .string()
        .meta({
          description:
            'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
        }),
      responseParameters: z
        .record(z.string(), StringWithLengthBetween1And512Schema)
        .meta({
          description:
            '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
        })
        .exactOptional(),
      responseTemplates: z
        .record(z.string(), StringWithLengthBetween0And32KSchema)
        .meta({
          description:
            'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
        })
        .exactOptional(),
      templateSelectionExpression: z
        .string()
        .meta({
          description:
            'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        })
        .exactOptional(),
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
    z.object({
      apiId: z.string(),
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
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
    z.object({
      apiId: z.string(),
      contentType: z
        .string()
        .meta({ description: 'A string with a length between [1-256].' })
        .exactOptional(),
      description: z
        .string()
        .meta({ description: 'A string with a length between [0-1024].' })
        .exactOptional(),
      name: z.string().meta({ description: 'A string with a length between [1-128].' }),
      schema: z.string().meta({ description: 'A string with a length between [0-32768].' }),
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
    z.object({
      apiId: z.string(),
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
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
    z.object({
      apiId: z.string(),
      apiKeyRequired: z
        .boolean()
        .meta({
          description:
            'Specifies whether an API key is required for the route. Supported only for WebSocket APIs.',
        })
        .exactOptional(),
      authorizationScopes: z
        .array(StringWithLengthBetween1And64Schema)
        .meta({
          description:
            'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
        })
        .exactOptional(),
      authorizationType: z
        .enum(['NONE', 'AWS_IAM', 'CUSTOM', 'JWT'])
        .meta({
          description:
            'The authorization type. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer. For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
        })
        .exactOptional(),
      authorizerId: z.string().meta({ description: 'The identifier.' }).exactOptional(),
      modelSelectionExpression: z
        .string()
        .meta({
          description:
            'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        })
        .exactOptional(),
      operationName: z
        .string()
        .meta({ description: 'A string with a length between [1-64].' })
        .exactOptional(),
      requestModels: z
        .record(z.string(), StringWithLengthBetween1And128Schema)
        .meta({ description: 'The route models.' })
        .exactOptional(),
      requestParameters: z
        .record(z.string(), ParameterConstraintsSchema)
        .meta({ description: 'The route parameters.' })
        .exactOptional(),
      routeKey: z
        .string()
        .meta({
          description:
            'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
        }),
      routeResponseSelectionExpression: z
        .string()
        .meta({
          description:
            'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        })
        .exactOptional(),
      target: z
        .string()
        .meta({ description: 'A string with a length between [1-128].' })
        .exactOptional(),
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
    z.object({
      apiId: z.string(),
      routeId: z.string(),
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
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
    z.object({
      apiId: z.string(),
      routeId: z.string(),
      modelSelectionExpression: z
        .string()
        .meta({
          description:
            'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        })
        .exactOptional(),
      responseModels: z
        .record(z.string(), StringWithLengthBetween1And128Schema)
        .meta({ description: 'The route models.' })
        .exactOptional(),
      responseParameters: z
        .record(z.string(), ParameterConstraintsSchema)
        .meta({ description: 'The route parameters.' })
        .exactOptional(),
      routeResponseKey: z
        .string()
        .meta({
          description:
            'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
        }),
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
    z.object({
      apiId: z.string(),
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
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
    z.object({
      apiId: z.string(),
      accessLogSettings: z
        .object({
          DestinationArn: z
            .intersection(
              ArnSchema,
              z
                .any()
                .meta({
                  description: 'The ARN of the CloudWatch Logs log group to receive access logs.',
                }),
            )
            .exactOptional(),
          Format: z
            .intersection(
              StringWithLengthBetween1And1024Schema,
              z
                .any()
                .meta({
                  description:
                    'A single line format of the access logs of data, as specified by selected $context variables. The format must include at least $context.requestId.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Settings for logging access in a stage.' })
        .exactOptional(),
      autoDeploy: z
        .boolean()
        .meta({
          description:
            'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
        })
        .exactOptional(),
      clientCertificateId: z.string().meta({ description: 'The identifier.' }).exactOptional(),
      defaultRouteSettings: z
        .object({
          DataTraceEnabled: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description:
                    'Specifies whether (true) or not (false) data trace logging is enabled for this route. This property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.',
                }),
            )
            .exactOptional(),
          DetailedMetricsEnabled: z
            .intersection(
              BooleanSchema,
              z.any().meta({ description: 'Specifies whether detailed metrics are enabled.' }),
            )
            .exactOptional(),
          LoggingLevel: z
            .intersection(
              LoggingLevelSchema,
              z
                .any()
                .meta({
                  description:
                    'Specifies the logging level for this route: INFO, ERROR, or OFF. This property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.',
                }),
            )
            .exactOptional(),
          ThrottlingBurstLimit: z
            .intersection(
              IntegerSchema,
              z.any().meta({ description: 'Specifies the throttling burst limit.' }),
            )
            .exactOptional(),
          ThrottlingRateLimit: z
            .intersection(
              DoubleSchema,
              z.any().meta({ description: 'Specifies the throttling rate limit.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Represents a collection of route settings.' })
        .exactOptional(),
      deploymentId: z.string().meta({ description: 'The identifier.' }).exactOptional(),
      description: z
        .string()
        .meta({ description: 'A string with a length between [0-1024].' })
        .exactOptional(),
      routeSettings: z
        .record(z.string(), RouteSettingsSchema)
        .meta({ description: 'The route settings map.' })
        .exactOptional(),
      stageName: z.string().meta({ description: 'A string with a length between [1-128].' }),
      stageVariables: z
        .record(z.string(), StringWithLengthBetween0And2048Schema)
        .meta({ description: 'The stage variable map.' })
        .exactOptional(),
      tags: z
        .record(z.string(), StringWithLengthBetween1And1600Schema)
        .meta({ description: 'Represents a collection of tags associated with the resource.' })
        .exactOptional(),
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
  .input(
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  )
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
    z.object({
      name: z.string().meta({ description: 'A string with a length between [1-128].' }),
      securityGroupIds: z
        .array(StringSchema)
        .meta({ description: 'A list of security group IDs for the VPC link.' })
        .exactOptional(),
      subnetIds: z
        .array(StringSchema)
        .meta({ description: 'A list of subnet IDs to include in the VPC link.' }),
      tags: z
        .record(z.string(), StringWithLengthBetween1And1600Schema)
        .meta({ description: 'Represents a collection of tags associated with the resource.' })
        .exactOptional(),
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
  .input(z.object({ apiId: z.string(), stageName: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ApisApiId = os
  .route({
    method: 'GET',
    path: '/v2/apis/{apiId}',
    description: 'Gets an Api resource.',
    successDescription: 'Success',
  })
  .input(z.object({ apiId: z.string() }))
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
    z.object({
      apiId: z.string(),
      basepath: z.string().exactOptional(),
      failOnWarnings: z.stringbool().exactOptional(),
      body: z
        .string()
        .meta({ description: 'The OpenAPI definition. Supported only for HTTP APIs.' }),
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
  .input(z.object({ apiId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2ApisApiId = os
  .route({
    method: 'PATCH',
    path: '/v2/apis/{apiId}',
    description: 'Updates an Api resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      apiId: z.string(),
      apiKeySelectionExpression: z
        .string()
        .meta({
          description:
            'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        })
        .exactOptional(),
      corsConfiguration: z
        .object({
          AllowCredentials: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description:
                    'Specifies whether credentials are included in the CORS request. Supported only for HTTP APIs.',
                }),
            )
            .exactOptional(),
          AllowHeaders: z
            .intersection(
              CorsHeaderListSchema,
              z
                .any()
                .meta({
                  description:
                    'Represents a collection of allowed headers. Supported only for HTTP APIs.',
                }),
            )
            .exactOptional(),
          AllowMethods: z
            .intersection(
              CorsMethodListSchema,
              z
                .any()
                .meta({
                  description:
                    'Represents a collection of allowed HTTP methods. Supported only for HTTP APIs.',
                }),
            )
            .exactOptional(),
          AllowOrigins: z
            .intersection(
              CorsOriginListSchema,
              z
                .any()
                .meta({
                  description:
                    'Represents a collection of allowed origins. Supported only for HTTP APIs.',
                }),
            )
            .exactOptional(),
          ExposeHeaders: z
            .intersection(
              CorsHeaderListSchema,
              z
                .any()
                .meta({
                  description:
                    'Represents a collection of exposed headers. Supported only for HTTP APIs.',
                }),
            )
            .exactOptional(),
          MaxAge: z
            .intersection(
              IntegerWithLengthBetweenMinus1And86400Schema,
              z
                .any()
                .meta({
                  description:
                    'The number of seconds that the browser should cache preflight request results. Supported only for HTTP APIs.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Represents a CORS configuration. Supported only for HTTP APIs. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-cors.html">Configuring CORS</a> for more information.',
        })
        .exactOptional(),
      credentialsArn: z
        .string()
        .meta({ description: 'Represents an Amazon Resource Name (ARN).' })
        .exactOptional(),
      description: z
        .string()
        .meta({ description: 'A string with a length between [0-1024].' })
        .exactOptional(),
      disableSchemaValidation: z
        .boolean()
        .meta({
          description:
            'Avoid validating models when creating a deployment. Supported only for WebSocket APIs.',
        })
        .exactOptional(),
      disableExecuteApiEndpoint: z
        .boolean()
        .meta({
          description:
            'Specifies whether clients can invoke your API by using the default execute-api endpoint. By default, clients can invoke your API with the default https://{api_id}.execute-api.{region}.amazonaws.com endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint.',
        })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'A string with a length between [1-128].' })
        .exactOptional(),
      routeKey: z
        .string()
        .meta({
          description:
            'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
        })
        .exactOptional(),
      routeSelectionExpression: z
        .string()
        .meta({
          description:
            'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        })
        .exactOptional(),
      target: z
        .string()
        .meta({ description: 'A string representation of a URI with a length between [1-2048].' })
        .exactOptional(),
      version: z
        .string()
        .meta({ description: 'A string with a length between [1-64].' })
        .exactOptional(),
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
  .input(z.object({ apiMappingId: z.string(), domainName: z.string() }))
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
  .input(z.object({ apiMappingId: z.string(), domainName: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2DomainnamesDomainNameApimappingsApiMappingId = os
  .route({
    method: 'PATCH',
    path: '/v2/domainnames/{domainName}/apimappings/{apiMappingId}',
    description: 'The API mapping.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      apiMappingId: z.string(),
      domainName: z.string(),
      apiId: z.string().meta({ description: 'The identifier.' }),
      apiMappingKey: z
        .string()
        .meta({
          description:
            'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
        })
        .exactOptional(),
      stage: z
        .string()
        .meta({ description: 'A string with a length between [1-128].' })
        .exactOptional(),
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
  .input(z.object({ apiId: z.string(), authorizerId: z.string() }))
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
  .input(z.object({ apiId: z.string(), authorizerId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2ApisApiIdAuthorizersAuthorizerId = os
  .route({
    method: 'PATCH',
    path: '/v2/apis/{apiId}/authorizers/{authorizerId}',
    description: 'Updates an Authorizer.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      apiId: z.string(),
      authorizerId: z.string(),
      authorizerCredentialsArn: z
        .string()
        .meta({ description: 'Represents an Amazon Resource Name (ARN).' })
        .exactOptional(),
      authorizerPayloadFormatVersion: z
        .string()
        .meta({ description: 'A string with a length between [1-64].' })
        .exactOptional(),
      authorizerResultTtlInSeconds: z
        .int()
        .min(0)
        .max(3600)
        .meta({ description: 'An integer with a value between [0-3600].' })
        .exactOptional(),
      authorizerType: z
        .enum(['REQUEST', 'JWT'])
        .meta({
          description:
            'The authorizer type. Specify REQUEST for a Lambda function using incoming request parameters. Specify JWT to use JSON Web Tokens (supported only for HTTP APIs).',
        })
        .exactOptional(),
      authorizerUri: z
        .string()
        .meta({ description: 'A string representation of a URI with a length between [1-2048].' })
        .exactOptional(),
      enableSimpleResponses: z
        .boolean()
        .meta({
          description:
            'Specifies whether a Lambda authorizer returns a response in a simple format. By default, a Lambda authorizer must return an IAM policy. If enabled, the Lambda authorizer can return a boolean value instead of an IAM policy. Supported only for HTTP APIs. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-lambda-authorizer.html">Working with AWS Lambda authorizers for HTTP APIs</a>',
        })
        .exactOptional(),
      identitySource: z
        .array(StringSchema)
        .meta({
          description:
            'The identity source for which authorization is requested. For the REQUEST authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an Auth header, a Name query string parameter are defined as identity sources, this value is $method.request.header.Auth, $method.request.querystring.Name. These parameters will be used to derive the authorization caching key and to perform runtime validation of the REQUEST authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional.',
        })
        .exactOptional(),
      identityValidationExpression: z
        .string()
        .meta({ description: 'A string with a length between [0-1024].' })
        .exactOptional(),
      jwtConfiguration: z
        .object({
          Audience: z
            .intersection(
              ListOfStringSchema,
              z
                .any()
                .meta({
                  description:
                    'A list of the intended recipients of the JWT. A valid JWT must provide an aud that matches at least one entry in this list. See <a href="https://tools.ietf.org/html/rfc7519#section-4.1.3">RFC 7519</a>. Supported only for HTTP APIs.',
                }),
            )
            .exactOptional(),
          Issuer: z
            .intersection(
              UriWithLengthBetween1And2048Schema,
              z
                .any()
                .meta({
                  description:
                    'The base domain of the identity provider that issues JSON Web Tokens. For example, an Amazon Cognito user pool has the following format: https://cognito-idp.<replaceable>{region}</replaceable>.amazonaws.com/<replaceable>{userPoolId}</replaceable>\n               . Required for the JWT authorizer type. Supported only for HTTP APIs.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Represents the configuration of a JWT authorizer. Required for the JWT authorizer type. Supported only for HTTP APIs.',
        })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'A string with a length between [1-128].' })
        .exactOptional(),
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
  .input(z.object({ apiId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ApisApiIdDeploymentsDeploymentId = os
  .route({
    method: 'GET',
    path: '/v2/apis/{apiId}/deployments/{deploymentId}',
    description: 'Gets a Deployment.',
    successDescription: 'Success',
  })
  .input(z.object({ apiId: z.string(), deploymentId: z.string() }))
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
  .input(z.object({ apiId: z.string(), deploymentId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2ApisApiIdDeploymentsDeploymentId = os
  .route({
    method: 'PATCH',
    path: '/v2/apis/{apiId}/deployments/{deploymentId}',
    description: 'Updates a Deployment.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      apiId: z.string(),
      deploymentId: z.string(),
      description: z
        .string()
        .meta({ description: 'A string with a length between [0-1024].' })
        .exactOptional(),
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
  .input(z.object({ domainName: z.string() }))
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
  .input(z.object({ domainName: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2DomainnamesDomainName = os
  .route({
    method: 'PATCH',
    path: '/v2/domainnames/{domainName}',
    description: 'Updates a domain name.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      domainName: z.string(),
      domainNameConfigurations: z
        .array(DomainNameConfigurationSchema)
        .meta({ description: 'The domain name configurations.' })
        .exactOptional(),
      mutualTlsAuthentication: z
        .object({
          TruststoreUri: z
            .intersection(
              UriWithLengthBetween1And2048Schema,
              z
                .any()
                .meta({
                  description:
                    'An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example, s3://<replaceable>bucket-name</replaceable>/<replaceable>key-name</replaceable>. The truststore can contain certificates from public or private certificate authorities. To update the truststore, upload a new version to S3, and then update your custom domain name to use the new version. To update the truststore, you must have permissions to access the S3 object.',
                }),
            )
            .exactOptional(),
          TruststoreVersion: z
            .intersection(
              StringWithLengthBetween1And64Schema,
              z
                .any()
                .meta({
                  description:
                    'The version of the S3 object that contains your truststore. To specify a version, you must have versioning enabled for the S3 bucket.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'The mutual TLS authentication configuration for a custom domain name.',
        })
        .exactOptional(),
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
  .input(z.object({ apiId: z.string(), integrationId: z.string() }))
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
  .input(z.object({ apiId: z.string(), integrationId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2ApisApiIdIntegrationsIntegrationId = os
  .route({
    method: 'PATCH',
    path: '/v2/apis/{apiId}/integrations/{integrationId}',
    description: 'Updates an Integration.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      apiId: z.string(),
      integrationId: z.string(),
      connectionId: z
        .string()
        .meta({ description: 'A string with a length between [1-1024].' })
        .exactOptional(),
      connectionType: z
        .enum(['INTERNET', 'VPC_LINK'])
        .meta({ description: 'Represents a connection type.' })
        .exactOptional(),
      contentHandlingStrategy: z
        .enum(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT'])
        .meta({
          description:
            'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
        })
        .exactOptional(),
      credentialsArn: z
        .string()
        .meta({ description: 'Represents an Amazon Resource Name (ARN).' })
        .exactOptional(),
      description: z
        .string()
        .meta({ description: 'A string with a length between [0-1024].' })
        .exactOptional(),
      integrationMethod: z
        .string()
        .meta({ description: 'A string with a length between [1-64].' })
        .exactOptional(),
      integrationSubtype: z
        .string()
        .meta({ description: 'A string with a length between [1-128].' })
        .exactOptional(),
      integrationType: z
        .enum(['AWS', 'HTTP', 'MOCK', 'HTTP_PROXY', 'AWS_PROXY'])
        .meta({ description: 'Represents an API method integration type.' })
        .exactOptional(),
      integrationUri: z
        .string()
        .meta({ description: 'A string representation of a URI with a length between [1-2048].' })
        .exactOptional(),
      passthroughBehavior: z
        .enum(['WHEN_NO_MATCH', 'NEVER', 'WHEN_NO_TEMPLATES'])
        .meta({
          description:
            'Represents passthrough behavior for an integration response. Supported only for WebSocket APIs.',
        })
        .exactOptional(),
      payloadFormatVersion: z
        .string()
        .meta({ description: 'A string with a length between [1-64].' })
        .exactOptional(),
      requestParameters: z
        .record(z.string(), StringWithLengthBetween1And512Schema)
        .meta({
          description:
            '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
        })
        .exactOptional(),
      requestTemplates: z
        .record(z.string(), StringWithLengthBetween0And32KSchema)
        .meta({
          description:
            'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
        })
        .exactOptional(),
      responseParameters: z
        .record(z.string(), IntegrationParametersSchema)
        .meta({
          description:
            'Supported only for HTTP APIs. You use response parameters to transform the HTTP response from a backend integration before returning the response to clients.',
        })
        .exactOptional(),
      templateSelectionExpression: z
        .string()
        .meta({
          description:
            'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        })
        .exactOptional(),
      timeoutInMillis: z
        .int()
        .min(50)
        .max(30000)
        .meta({ description: 'An integer with a value between [50-30000].' })
        .exactOptional(),
      tlsConfig: z
        .object({
          ServerNameToVerify: z
            .intersection(
              StringWithLengthBetween1And512Schema,
              z
                .any()
                .meta({
                  description:
                    "If you specify a server name, API Gateway uses it to verify the hostname on the integration's certificate. The server name is also included in the TLS handshake to support Server Name Indication (SNI) or virtual hosting.",
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'The TLS configuration for a private integration. If you specify a TLS configuration, private integration traffic uses the HTTPS protocol. Supported only for HTTP APIs.',
        })
        .exactOptional(),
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
    z.object({ apiId: z.string(), integrationId: z.string(), integrationResponseId: z.string() }),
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
      z.object({ apiId: z.string(), integrationId: z.string(), integrationResponseId: z.string() }),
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
    z.object({
      apiId: z.string(),
      integrationId: z.string(),
      integrationResponseId: z.string(),
      contentHandlingStrategy: z
        .enum(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT'])
        .meta({
          description:
            'Specifies how to handle response payload content type conversions. Supported only for WebSocket APIs.',
        })
        .exactOptional(),
      integrationResponseKey: z
        .string()
        .meta({
          description:
            'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
        })
        .exactOptional(),
      responseParameters: z
        .record(z.string(), StringWithLengthBetween1And512Schema)
        .meta({
          description:
            '<p>For WebSocket APIs, a key-value map specifying request parameters that are passed from the method request to the backend. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the backend. The method request parameter value must match the pattern of method.request.<replaceable>{location}</replaceable>.<replaceable>{name}</replaceable>\n          , where \n            <replaceable>{location}</replaceable>\n           is querystring, path, or header; and \n            <replaceable>{name}</replaceable>\n           must be a valid and unique method request parameter name.</p> <p>For HTTP API integrations with a specified integrationSubtype, request parameters are a key-value map specifying parameters that are passed to AWS_PROXY integrations. You can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-aws-services.html">Working with AWS service integrations for HTTP APIs</a>.</p> <p>For HTTP API integrations without a specified integrationSubtype request parameters are a key-value map specifying how to transform HTTP requests before sending them to the backend. The key should follow the pattern &lt;action&gt;:&lt;header|querystring|path&gt;.&lt;location&gt; where action can be append, overwrite or remove. For values, you can provide static values, or map request data, stage variables, or context variables that are evaluated at runtime. To learn more, see <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-parameter-mapping.html">Transforming API requests and responses</a>.</p>',
        })
        .exactOptional(),
      responseTemplates: z
        .record(z.string(), StringWithLengthBetween0And32KSchema)
        .meta({
          description:
            'A mapping of identifier keys to templates. The value is an actual template script. The key is typically a SelectionKey which is chosen based on evaluating a selection expression.',
        })
        .exactOptional(),
      templateSelectionExpression: z
        .string()
        .meta({
          description:
            'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        })
        .exactOptional(),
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
  .input(z.object({ apiId: z.string(), modelId: z.string() }))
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
  .input(z.object({ apiId: z.string(), modelId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2ApisApiIdModelsModelId = os
  .route({
    method: 'PATCH',
    path: '/v2/apis/{apiId}/models/{modelId}',
    description: 'Updates a Model.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      apiId: z.string(),
      modelId: z.string(),
      contentType: z
        .string()
        .meta({ description: 'A string with a length between [1-256].' })
        .exactOptional(),
      description: z
        .string()
        .meta({ description: 'A string with a length between [0-1024].' })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'A string with a length between [1-128].' })
        .exactOptional(),
      schema: z
        .string()
        .meta({ description: 'A string with a length between [0-32768].' })
        .exactOptional(),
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
  .input(z.object({ apiId: z.string(), routeId: z.string() }))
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
  .input(z.object({ apiId: z.string(), routeId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2ApisApiIdRoutesRouteId = os
  .route({
    method: 'PATCH',
    path: '/v2/apis/{apiId}/routes/{routeId}',
    description: 'Updates a Route.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      apiId: z.string(),
      routeId: z.string(),
      apiKeyRequired: z
        .boolean()
        .meta({
          description:
            'Specifies whether an API key is required for the route. Supported only for WebSocket APIs.',
        })
        .exactOptional(),
      authorizationScopes: z
        .array(StringWithLengthBetween1And64Schema)
        .meta({
          description:
            'A list of authorization scopes configured on a route. The scopes are used with a JWT authorizer to authorize the method invocation. The authorization works by matching the route scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any route scope matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the route scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
        })
        .exactOptional(),
      authorizationType: z
        .enum(['NONE', 'AWS_IAM', 'CUSTOM', 'JWT'])
        .meta({
          description:
            'The authorization type. For WebSocket APIs, valid values are NONE for open access, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer. For HTTP APIs, valid values are NONE for open access, JWT for using JSON Web Tokens, AWS_IAM for using AWS IAM permissions, and CUSTOM for using a Lambda authorizer.',
        })
        .exactOptional(),
      authorizerId: z.string().meta({ description: 'The identifier.' }).exactOptional(),
      modelSelectionExpression: z
        .string()
        .meta({
          description:
            'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        })
        .exactOptional(),
      operationName: z
        .string()
        .meta({ description: 'A string with a length between [1-64].' })
        .exactOptional(),
      requestModels: z
        .record(z.string(), StringWithLengthBetween1And128Schema)
        .meta({ description: 'The route models.' })
        .exactOptional(),
      requestParameters: z
        .record(z.string(), ParameterConstraintsSchema)
        .meta({ description: 'The route parameters.' })
        .exactOptional(),
      routeKey: z
        .string()
        .meta({
          description:
            'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
        })
        .exactOptional(),
      routeResponseSelectionExpression: z
        .string()
        .meta({
          description:
            'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        })
        .exactOptional(),
      target: z
        .string()
        .meta({ description: 'A string with a length between [1-128].' })
        .exactOptional(),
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
  .input(z.object({ apiId: z.string(), requestParameterKey: z.string(), routeId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseId = os
  .route({
    method: 'GET',
    path: '/v2/apis/{apiId}/routes/{routeId}/routeresponses/{routeResponseId}',
    description: 'Gets a RouteResponse.',
    successDescription: 'Success',
  })
  .input(z.object({ apiId: z.string(), routeId: z.string(), routeResponseId: z.string() }))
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
  .input(z.object({ apiId: z.string(), routeId: z.string(), routeResponseId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseId = os
  .route({
    method: 'PATCH',
    path: '/v2/apis/{apiId}/routes/{routeId}/routeresponses/{routeResponseId}',
    description: 'Updates a RouteResponse.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      apiId: z.string(),
      routeId: z.string(),
      routeResponseId: z.string(),
      modelSelectionExpression: z
        .string()
        .meta({
          description:
            'An expression used to extract information at runtime. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for more information.',
        })
        .exactOptional(),
      responseModels: z
        .record(z.string(), StringWithLengthBetween1And128Schema)
        .meta({ description: 'The route models.' })
        .exactOptional(),
      responseParameters: z
        .record(z.string(), ParameterConstraintsSchema)
        .meta({ description: 'The route parameters.' })
        .exactOptional(),
      routeResponseKey: z
        .string()
        .meta({
          description:
            'After evaluating a selection expression, the result is compared against one or more selection keys to find a matching key. See <a href="https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-selection-expressions.html#apigateway-websocket-api-apikey-selection-expressions">Selection Expressions</a> for a list of expressions and each expression\'s associated selection key type.',
        })
        .exactOptional(),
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
  .input(z.object({ apiId: z.string(), routeKey: z.string(), stageName: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ApisApiIdStagesStageName = os
  .route({
    method: 'GET',
    path: '/v2/apis/{apiId}/stages/{stageName}',
    description: 'Gets a Stage.',
    successDescription: 'Success',
  })
  .input(z.object({ apiId: z.string(), stageName: z.string() }))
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
  .input(z.object({ apiId: z.string(), stageName: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2ApisApiIdStagesStageName = os
  .route({
    method: 'PATCH',
    path: '/v2/apis/{apiId}/stages/{stageName}',
    description: 'Updates a Stage.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      apiId: z.string(),
      stageName: z.string(),
      accessLogSettings: z
        .object({
          DestinationArn: z
            .intersection(
              ArnSchema,
              z
                .any()
                .meta({
                  description: 'The ARN of the CloudWatch Logs log group to receive access logs.',
                }),
            )
            .exactOptional(),
          Format: z
            .intersection(
              StringWithLengthBetween1And1024Schema,
              z
                .any()
                .meta({
                  description:
                    'A single line format of the access logs of data, as specified by selected $context variables. The format must include at least $context.requestId.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Settings for logging access in a stage.' })
        .exactOptional(),
      autoDeploy: z
        .boolean()
        .meta({
          description:
            'Specifies whether updates to an API automatically trigger a new deployment. The default value is false.',
        })
        .exactOptional(),
      clientCertificateId: z.string().meta({ description: 'The identifier.' }).exactOptional(),
      defaultRouteSettings: z
        .object({
          DataTraceEnabled: z
            .intersection(
              BooleanSchema,
              z
                .any()
                .meta({
                  description:
                    'Specifies whether (true) or not (false) data trace logging is enabled for this route. This property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.',
                }),
            )
            .exactOptional(),
          DetailedMetricsEnabled: z
            .intersection(
              BooleanSchema,
              z.any().meta({ description: 'Specifies whether detailed metrics are enabled.' }),
            )
            .exactOptional(),
          LoggingLevel: z
            .intersection(
              LoggingLevelSchema,
              z
                .any()
                .meta({
                  description:
                    'Specifies the logging level for this route: INFO, ERROR, or OFF. This property affects the log entries pushed to Amazon CloudWatch Logs. Supported only for WebSocket APIs.',
                }),
            )
            .exactOptional(),
          ThrottlingBurstLimit: z
            .intersection(
              IntegerSchema,
              z.any().meta({ description: 'Specifies the throttling burst limit.' }),
            )
            .exactOptional(),
          ThrottlingRateLimit: z
            .intersection(
              DoubleSchema,
              z.any().meta({ description: 'Specifies the throttling rate limit.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Represents a collection of route settings.' })
        .exactOptional(),
      deploymentId: z.string().meta({ description: 'The identifier.' }).exactOptional(),
      description: z
        .string()
        .meta({ description: 'A string with a length between [0-1024].' })
        .exactOptional(),
      routeSettings: z
        .record(z.string(), RouteSettingsSchema)
        .meta({ description: 'The route settings map.' })
        .exactOptional(),
      stageVariables: z
        .record(z.string(), StringWithLengthBetween0And2048Schema)
        .meta({ description: 'The stage variable map.' })
        .exactOptional(),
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
  .input(z.object({ vpcLinkId: z.string() }))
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
  .input(z.object({ vpcLinkId: z.string() }))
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
    z.object({
      vpcLinkId: z.string(),
      name: z
        .string()
        .meta({ description: 'A string with a length between [1-128].' })
        .exactOptional(),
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
    z.object({
      apiId: z.string(),
      specification: z.string(),
      exportVersion: z.string().exactOptional(),
      includeExtensions: z.stringbool().exactOptional(),
      outputType: z.string(),
      stageName: z.string().exactOptional(),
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
  .input(z.object({ apiId: z.string(), stageName: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ApisApiIdModelsModelIdTemplate = os
  .route({
    method: 'GET',
    path: '/v2/apis/{apiId}/models/{modelId}/template',
    description: 'Gets a model template.',
    successDescription: 'Success',
  })
  .input(z.object({ apiId: z.string(), modelId: z.string() }))
  .output(GetModelTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2TagsResourceArn = os
  .route({
    method: 'GET',
    path: '/v2/tags/{resource-arn}',
    description: 'Gets a collection of Tag resources.',
    successDescription: 'Success',
  })
  .input(z.object({ 'resource-arn': z.string() }))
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
    z.object({
      'resource-arn': z.string(),
      tags: z
        .record(z.string(), StringWithLengthBetween1And1600Schema)
        .meta({ description: 'Represents a collection of tags associated with the resource.' })
        .exactOptional(),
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
    z.object({
      'resource-arn': z.string(),
      tagKeys: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(StringSchema),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
