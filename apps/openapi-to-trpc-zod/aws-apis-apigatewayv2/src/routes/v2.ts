import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Apis: t.procedure
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(GetApisResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2Apis: t.procedure
    .input(
      z.object({
        basepath: z.string().exactOptional(),
        failOnWarnings: z.boolean().exactOptional(),
        body: z
          .string()
          .meta({ description: 'The OpenAPI definition. Supported only for HTTP APIs.' }),
      }),
    )
    .output(ImportApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Apis: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DomainnamesDomainNameApimappings: t.procedure
    .input(
      z.object({
        domainName: z.string(),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(GetApiMappingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DomainnamesDomainNameApimappings: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdAuthorizers: t.procedure
    .input(
      z.object({
        apiId: z.string(),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(GetAuthorizersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ApisApiIdAuthorizers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdDeployments: t.procedure
    .input(
      z.object({
        apiId: z.string(),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(GetDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ApisApiIdDeployments: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Domainnames: t.procedure
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(GetDomainNamesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Domainnames: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdIntegrations: t.procedure
    .input(
      z.object({
        apiId: z.string(),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(GetIntegrationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ApisApiIdIntegrations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponses: t.procedure
    .input(
      z.object({
        apiId: z.string(),
        integrationId: z.string(),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(GetIntegrationResponsesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ApisApiIdIntegrationsIntegrationIdIntegrationresponses: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdModels: t.procedure
    .input(
      z.object({
        apiId: z.string(),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(GetModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ApisApiIdModels: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdRoutes: t.procedure
    .input(
      z.object({
        apiId: z.string(),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(GetRoutesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ApisApiIdRoutes: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdRoutesRouteIdRouteresponses: t.procedure
    .input(
      z.object({
        apiId: z.string(),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        routeId: z.string(),
      }),
    )
    .output(GetRouteResponsesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ApisApiIdRoutesRouteIdRouteresponses: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdStages: t.procedure
    .input(
      z.object({
        apiId: z.string(),
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(GetStagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ApisApiIdStages: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Vpclinks: t.procedure
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(GetVpcLinksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Vpclinks: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdStagesStageNameAccesslogsettings: t.procedure
    .input(z.object({ apiId: z.string(), stageName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiId: t.procedure
    .input(z.object({ apiId: z.string() }))
    .output(GetApiResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ApisApiId: t.procedure
    .input(
      z.object({
        apiId: z.string(),
        basepath: z.string().exactOptional(),
        failOnWarnings: z.boolean().exactOptional(),
        body: z
          .string()
          .meta({ description: 'The OpenAPI definition. Supported only for HTTP APIs.' }),
      }),
    )
    .output(ReimportApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiId: t.procedure.input(z.object({ apiId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV2ApisApiId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DomainnamesDomainNameApimappingsApiMappingId: t.procedure
    .input(z.object({ apiMappingId: z.string(), domainName: z.string() }))
    .output(GetApiMappingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2DomainnamesDomainNameApimappingsApiMappingId: t.procedure
    .input(z.object({ apiMappingId: z.string(), domainName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2DomainnamesDomainNameApimappingsApiMappingId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdAuthorizersAuthorizerId: t.procedure
    .input(z.object({ apiId: z.string(), authorizerId: z.string() }))
    .output(GetAuthorizerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdAuthorizersAuthorizerId: t.procedure
    .input(z.object({ apiId: z.string(), authorizerId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2ApisApiIdAuthorizersAuthorizerId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdCors: t.procedure.input(z.object({ apiId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2ApisApiIdDeploymentsDeploymentId: t.procedure
    .input(z.object({ apiId: z.string(), deploymentId: z.string() }))
    .output(GetDeploymentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdDeploymentsDeploymentId: t.procedure
    .input(z.object({ apiId: z.string(), deploymentId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2ApisApiIdDeploymentsDeploymentId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DomainnamesDomainName: t.procedure
    .input(z.object({ domainName: z.string() }))
    .output(GetDomainNameResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2DomainnamesDomainName: t.procedure
    .input(z.object({ domainName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2DomainnamesDomainName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdIntegrationsIntegrationId: t.procedure
    .input(z.object({ apiId: z.string(), integrationId: z.string() }))
    .output(GetIntegrationResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdIntegrationsIntegrationId: t.procedure
    .input(z.object({ apiId: z.string(), integrationId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2ApisApiIdIntegrationsIntegrationId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseId: t.procedure
    .input(
      z.object({ apiId: z.string(), integrationId: z.string(), integrationResponseId: z.string() }),
    )
    .output(GetIntegrationResponseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseId: t.procedure
    .input(
      z.object({ apiId: z.string(), integrationId: z.string(), integrationResponseId: z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdModelsModelId: t.procedure
    .input(z.object({ apiId: z.string(), modelId: z.string() }))
    .output(GetModelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdModelsModelId: t.procedure
    .input(z.object({ apiId: z.string(), modelId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2ApisApiIdModelsModelId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdRoutesRouteId: t.procedure
    .input(z.object({ apiId: z.string(), routeId: z.string() }))
    .output(GetRouteResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdRoutesRouteId: t.procedure
    .input(z.object({ apiId: z.string(), routeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2ApisApiIdRoutesRouteId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdRoutesRouteIdRequestparametersRequestParameterKey: t.procedure
    .input(z.object({ apiId: z.string(), requestParameterKey: z.string(), routeId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseId: t.procedure
    .input(z.object({ apiId: z.string(), routeId: z.string(), routeResponseId: z.string() }))
    .output(GetRouteResponseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseId: t.procedure
    .input(z.object({ apiId: z.string(), routeId: z.string(), routeResponseId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdStagesStageNameRoutesettingsRouteKey: t.procedure
    .input(z.object({ apiId: z.string(), routeKey: z.string(), stageName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdStagesStageName: t.procedure
    .input(z.object({ apiId: z.string(), stageName: z.string() }))
    .output(GetStageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdStagesStageName: t.procedure
    .input(z.object({ apiId: z.string(), stageName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2ApisApiIdStagesStageName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VpclinksVpcLinkId: t.procedure
    .input(z.object({ vpcLinkId: z.string() }))
    .output(GetVpcLinkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2VpclinksVpcLinkId: t.procedure
    .input(z.object({ vpcLinkId: z.string() }))
    .output(DeleteVpcLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2VpclinksVpcLinkId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdExportsSpecificationOutputType: t.procedure
    .input(
      z.object({
        apiId: z.string(),
        exportVersion: z.string().exactOptional(),
        includeExtensions: z.boolean().exactOptional(),
        outputType: z.string(),
        specification: z.string(),
        stageName: z.string().exactOptional(),
      }),
    )
    .output(ExportApiResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdStagesStageNameCacheAuthorizers: t.procedure
    .input(z.object({ apiId: z.string(), stageName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdModelsModelIdTemplate: t.procedure
    .input(z.object({ apiId: z.string(), modelId: z.string() }))
    .output(GetModelTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TagsResourceArn: t.procedure
    .input(z.object({ 'resource-arn': z.string() }))
    .output(GetTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TagsResourceArn: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2TagsResourceArnTagKeys: t.procedure
    .input(z.object({ 'resource-arn': z.string(), tagKeys: z.array(StringSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
