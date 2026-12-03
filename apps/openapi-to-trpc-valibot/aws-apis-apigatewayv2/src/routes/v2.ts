import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Apis: t.procedure
    .input(v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })))
    .output(GetApisResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2Apis: t.procedure
    .input(
      v.object({
        basepath: v.optional(v.string()),
        failOnWarnings: v.optional(v.boolean()),
        body: v.pipe(
          v.string(),
          v.description('The OpenAPI definition. Supported only for HTTP APIs.'),
        ),
      }),
    )
    .output(ImportApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Apis: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DomainnamesDomainNameApimappings: t.procedure
    .input(
      v.object({
        domainName: v.string(),
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(GetApiMappingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2DomainnamesDomainNameApimappings: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdAuthorizers: t.procedure
    .input(
      v.object({
        apiId: v.string(),
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(GetAuthorizersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ApisApiIdAuthorizers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdDeployments: t.procedure
    .input(
      v.object({
        apiId: v.string(),
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(GetDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ApisApiIdDeployments: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Domainnames: t.procedure
    .input(v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })))
    .output(GetDomainNamesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Domainnames: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdIntegrations: t.procedure
    .input(
      v.object({
        apiId: v.string(),
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(GetIntegrationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ApisApiIdIntegrations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponses: t.procedure
    .input(
      v.object({
        apiId: v.string(),
        integrationId: v.string(),
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(GetIntegrationResponsesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ApisApiIdIntegrationsIntegrationIdIntegrationresponses: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdModels: t.procedure
    .input(
      v.object({
        apiId: v.string(),
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(GetModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ApisApiIdModels: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdRoutes: t.procedure
    .input(
      v.object({
        apiId: v.string(),
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(GetRoutesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ApisApiIdRoutes: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdRoutesRouteIdRouteresponses: t.procedure
    .input(
      v.object({
        apiId: v.string(),
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        routeId: v.string(),
      }),
    )
    .output(GetRouteResponsesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ApisApiIdRoutesRouteIdRouteresponses: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdStages: t.procedure
    .input(
      v.object({
        apiId: v.string(),
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(GetStagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ApisApiIdStages: t.procedure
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
                    v.description(
                      'The ARN of the CloudWatch Logs log group to receive access logs.',
                    ),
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
          v.pipe(
            v.record(v.string(), RouteSettingsSchema),
            v.description('The route settings map.'),
          ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Vpclinks: t.procedure
    .input(v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })))
    .output(GetVpcLinksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Vpclinks: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdStagesStageNameAccesslogsettings: t.procedure
    .input(v.object({ apiId: v.string(), stageName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiId: t.procedure
    .input(v.object({ apiId: v.string() }))
    .output(GetApiResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ApisApiId: t.procedure
    .input(
      v.object({
        apiId: v.string(),
        basepath: v.optional(v.string()),
        failOnWarnings: v.optional(v.boolean()),
        body: v.pipe(
          v.string(),
          v.description('The OpenAPI definition. Supported only for HTTP APIs.'),
        ),
      }),
    )
    .output(ReimportApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiId: t.procedure.input(v.object({ apiId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV2ApisApiId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DomainnamesDomainNameApimappingsApiMappingId: t.procedure
    .input(v.object({ apiMappingId: v.string(), domainName: v.string() }))
    .output(GetApiMappingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2DomainnamesDomainNameApimappingsApiMappingId: t.procedure
    .input(v.object({ apiMappingId: v.string(), domainName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2DomainnamesDomainNameApimappingsApiMappingId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdAuthorizersAuthorizerId: t.procedure
    .input(v.object({ apiId: v.string(), authorizerId: v.string() }))
    .output(GetAuthorizerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdAuthorizersAuthorizerId: t.procedure
    .input(v.object({ apiId: v.string(), authorizerId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2ApisApiIdAuthorizersAuthorizerId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdCors: t.procedure.input(v.object({ apiId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2ApisApiIdDeploymentsDeploymentId: t.procedure
    .input(v.object({ apiId: v.string(), deploymentId: v.string() }))
    .output(GetDeploymentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdDeploymentsDeploymentId: t.procedure
    .input(v.object({ apiId: v.string(), deploymentId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2ApisApiIdDeploymentsDeploymentId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2DomainnamesDomainName: t.procedure
    .input(v.object({ domainName: v.string() }))
    .output(GetDomainNameResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2DomainnamesDomainName: t.procedure
    .input(v.object({ domainName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2DomainnamesDomainName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdIntegrationsIntegrationId: t.procedure
    .input(v.object({ apiId: v.string(), integrationId: v.string() }))
    .output(GetIntegrationResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdIntegrationsIntegrationId: t.procedure
    .input(v.object({ apiId: v.string(), integrationId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2ApisApiIdIntegrationsIntegrationId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseId: t.procedure
    .input(
      v.object({ apiId: v.string(), integrationId: v.string(), integrationResponseId: v.string() }),
    )
    .output(GetIntegrationResponseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseId: t.procedure
    .input(
      v.object({ apiId: v.string(), integrationId: v.string(), integrationResponseId: v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2ApisApiIdIntegrationsIntegrationIdIntegrationresponsesIntegrationResponseId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdModelsModelId: t.procedure
    .input(v.object({ apiId: v.string(), modelId: v.string() }))
    .output(GetModelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdModelsModelId: t.procedure
    .input(v.object({ apiId: v.string(), modelId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2ApisApiIdModelsModelId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdRoutesRouteId: t.procedure
    .input(v.object({ apiId: v.string(), routeId: v.string() }))
    .output(GetRouteResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdRoutesRouteId: t.procedure
    .input(v.object({ apiId: v.string(), routeId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2ApisApiIdRoutesRouteId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdRoutesRouteIdRequestparametersRequestParameterKey: t.procedure
    .input(v.object({ apiId: v.string(), requestParameterKey: v.string(), routeId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseId: t.procedure
    .input(v.object({ apiId: v.string(), routeId: v.string(), routeResponseId: v.string() }))
    .output(GetRouteResponseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseId: t.procedure
    .input(v.object({ apiId: v.string(), routeId: v.string(), routeResponseId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2ApisApiIdRoutesRouteIdRouteresponsesRouteResponseId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdStagesStageNameRoutesettingsRouteKey: t.procedure
    .input(v.object({ apiId: v.string(), routeKey: v.string(), stageName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdStagesStageName: t.procedure
    .input(v.object({ apiId: v.string(), stageName: v.string() }))
    .output(GetStageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdStagesStageName: t.procedure
    .input(v.object({ apiId: v.string(), stageName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2ApisApiIdStagesStageName: t.procedure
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
                    v.description(
                      'The ARN of the CloudWatch Logs log group to receive access logs.',
                    ),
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
          v.pipe(
            v.record(v.string(), RouteSettingsSchema),
            v.description('The route settings map.'),
          ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2VpclinksVpcLinkId: t.procedure
    .input(v.object({ vpcLinkId: v.string() }))
    .output(GetVpcLinkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2VpclinksVpcLinkId: t.procedure
    .input(v.object({ vpcLinkId: v.string() }))
    .output(DeleteVpcLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2VpclinksVpcLinkId: t.procedure
    .input(
      v.object({
        vpcLinkId: v.string(),
        name: v.optional(
          v.pipe(v.string(), v.description('A string with a length between [1-128].')),
        ),
      }),
    )
    .output(UpdateVpcLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdExportsSpecificationOutputType: t.procedure
    .input(
      v.object({
        apiId: v.string(),
        exportVersion: v.optional(v.string()),
        includeExtensions: v.optional(v.boolean()),
        outputType: v.string(),
        specification: v.string(),
        stageName: v.optional(v.string()),
      }),
    )
    .output(ExportApiResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ApisApiIdStagesStageNameCacheAuthorizers: t.procedure
    .input(v.object({ apiId: v.string(), stageName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ApisApiIdModelsModelIdTemplate: t.procedure
    .input(v.object({ apiId: v.string(), modelId: v.string() }))
    .output(GetModelTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2TagsResourceArn: t.procedure
    .input(v.object({ 'resource-arn': v.string() }))
    .output(GetTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2TagsResourceArn: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2TagsResourceArnTagKeys: t.procedure
    .input(v.object({ 'resource-arn': v.string(), tagKeys: v.array(StringSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
