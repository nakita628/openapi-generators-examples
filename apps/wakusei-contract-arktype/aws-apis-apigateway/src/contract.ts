import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AccountSchema,
  ApiKeyIdsSchema,
  ApiKeySchema,
  ApiKeysSchema,
  ApiStageSchema,
  AuthorizerSchema,
  AuthorizersSchema,
  BasePathMappingSchema,
  BasePathMappingsSchema,
  BooleanSchema,
  ClientCertificateSchema,
  ClientCertificatesSchema,
  DeploymentSchema,
  DeploymentsSchema,
  DocumentationPartIdsSchema,
  DocumentationPartLocationStatusCodeSchema,
  DocumentationPartSchema,
  DocumentationPartTypeSchema,
  DocumentationPartsSchema,
  DocumentationVersionSchema,
  DocumentationVersionsSchema,
  DomainNameSchema,
  DomainNamesSchema,
  DoubleSchema,
  ExportResponseSchema,
  GatewayResponseSchema,
  GatewayResponsesSchema,
  IntegerSchema,
  IntegrationResponseSchema,
  IntegrationSchema,
  ListOfEndpointTypeSchema,
  ListOfStringSchema,
  MapOfStringToStringSchema,
  MethodResponseSchema,
  MethodSchema,
  ModelSchema,
  ModelsSchema,
  NullableBooleanSchema,
  PatchOperationSchema,
  ProviderARNSchema,
  QuotaPeriodTypeSchema,
  RequestValidatorSchema,
  RequestValidatorsSchema,
  ResourceSchema,
  ResourcesSchema,
  RestApiSchema,
  RestApisSchema,
  SdkResponseSchema,
  SdkTypeSchema,
  SdkTypesSchema,
  StageKeySchema,
  StageSchema,
  StagesSchema,
  StringSchema,
  TagsSchema,
  TemplateSchema,
  TestInvokeAuthorizerResponseSchema,
  TestInvokeMethodResponseSchema,
  UsagePlanKeySchema,
  UsagePlanKeysSchema,
  UsagePlanSchema,
  UsagePlansSchema,
  UsageSchema,
  VpcLinkSchema,
  VpcLinksSchema,
} from './components'

export const contract = {
  getApikeys: oc
    .route({
      method: 'GET',
      path: '/apikeys',
      description: 'Gets information about the current ApiKeys resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        'position?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string'),
        'customerId?': type('string'),
        'includeValues?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(ApiKeysSchema),
  postApikeys: oc
    .route({
      method: 'POST',
      path: '/apikeys',
      description: 'Create an ApiKey resource. ',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        'name?': type('string').describe('The name of the ApiKey.'),
        'description?': type('string').describe('The description of the ApiKey.'),
        'enabled?': type('boolean').describe(
          'Specifies whether the ApiKey can be used by callers.',
        ),
        'generateDistinctId?': type('boolean').describe(
          'Specifies whether (<code>true</code>) or not (<code>false</code>) the key identifier is distinct from the created API key value. This parameter is deprecated and should not be used.',
        ),
        'value?': type('string').describe('Specifies a value of the API key.'),
        'stageKeys?': type(StageKeySchema)
          .array()
          .describe('DEPRECATED FOR USAGE PLANS - Specifies stages associated with the API key.'),
        'customerId?': type('string').describe(
          'An AWS Marketplace customer identifier , when integrating with the AWS SaaS Marketplace.',
        ),
        'tags?': type({ '[string]': StringSchema }).describe(
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        ),
      }),
    )
    .output(ApiKeySchema),
  getRestapisRestapiIdAuthorizers: oc
    .route({
      method: 'GET',
      path: '/restapis/{restapi_id}/authorizers',
      description: 'Describe an existing Authorizers resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        'position?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(AuthorizersSchema),
  postRestapisRestapiIdAuthorizers: oc
    .route({
      method: 'POST',
      path: '/restapis/{restapi_id}/authorizers',
      description: 'Adds a new Authorizer resource to an existing RestApi resource.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        name: type('string').describe('The name of the authorizer.'),
        type: type("'TOKEN' | 'REQUEST' | 'COGNITO_USER_POOLS'").describe(
          'The authorizer type. Valid values are <code>TOKEN</code> for a Lambda function using a single authorization token submitted in a custom header, <code>REQUEST</code> for a Lambda function using incoming request parameters, and <code>COGNITO_USER_POOLS</code> for using an Amazon Cognito user pool.',
        ),
        'providerARNs?': type(ProviderARNSchema)
          .array()
          .describe(
            'A list of the Amazon Cognito user pool ARNs for the <code>COGNITO_USER_POOLS</code> authorizer. Each element is of this format: <code>arn:aws:cognito-idp:{region}:{account_id}:userpool/{user_pool_id}</code>. For a <code>TOKEN</code> or <code>REQUEST</code> authorizer, this is not defined. ',
          ),
        'authType?': type('string').describe(
          'Optional customer-defined field, used in OpenAPI imports and exports without functional impact.',
        ),
        'authorizerUri?': type('string').describe(
          "Specifies the authorizer's Uniform Resource Identifier (URI). For <code>TOKEN</code> or <code>REQUEST</code> authorizers, this must be a well-formed Lambda function URI, for example, <code>arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:{account_id}:function:{lambda_function_name}/invocations</code>. In general, the URI has this form <code>arn:aws:apigateway:{region}:lambda:path/{service_api}</code>, where <code>{region}</code> is the same as the region hosting the Lambda function, <code>path</code> indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial <code>/</code>. For Lambda functions, this is usually of the form <code>/2015-03-31/functions/[FunctionARN]/invocations</code>.",
        ),
        'authorizerCredentials?': type('string').describe(
          "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, specify null.",
        ),
        'identitySource?': type('string').describe(
          'The identity source for which authorization is requested. For a <code>TOKEN</code> or <code>COGNITO_USER_POOLS</code> authorizer, this is required and specifies the request header mapping expression for the custom header holding the authorization token submitted by the client. For example, if the token header name is <code>Auth</code>, the header mapping expression is <code>method.request.header.Auth</code>. For the <code>REQUEST</code> authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an <code>Auth</code> header, a <code>Name</code> query string parameter are defined as identity sources, this value is <code>method.request.header.Auth, method.request.querystring.Name</code>. These parameters will be used to derive the authorization caching key and to perform runtime validation of the <code>REQUEST</code> authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional.',
        ),
        'identityValidationExpression?': type('string').describe(
          "A validation expression for the incoming identity token. For <code>TOKEN</code> authorizers, this value is a regular expression. For <code>COGNITO_USER_POOLS</code> authorizers, API Gateway will match the <code>aud</code> field of the incoming token from the client against the specified regular expression. It will invoke the authorizer's Lambda function when there is a match. Otherwise, it will return a 401 Unauthorized response without calling the Lambda function. The validation expression does not apply to the <code>REQUEST</code> authorizer.",
        ),
        'authorizerResultTtlInSeconds?': type('number.integer').describe(
          'The TTL in seconds of cached authorizer results. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway will cache authorizer responses. If this field is not set, the default value is 300. The maximum value is 3600, or 1 hour.',
        ),
      }),
    )
    .output(AuthorizerSchema),
  getDomainnamesDomainNameBasepathmappings: oc
    .route({
      method: 'GET',
      path: '/domainnames/{domain_name}/basepathmappings',
      description: 'Represents a collection of BasePathMapping resources.',
      successDescription: 'Success',
    })
    .input(
      type({
        domain_name: type('string'),
        'position?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(BasePathMappingsSchema),
  postDomainnamesDomainNameBasepathmappings: oc
    .route({
      method: 'POST',
      path: '/domainnames/{domain_name}/basepathmappings',
      description: 'Creates a new BasePathMapping resource.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        domain_name: type('string'),
        'basePath?': type('string').describe(
          "The base path name that callers of the API must provide as part of the URL after the domain name. This value must be unique for all of the mappings across a single API. Specify '(none)' if you do not want callers to specify a base path name after the domain name.",
        ),
        restApiId: type('string').describe('The string identifier of the associated RestApi.'),
        'stage?': type('string').describe(
          "The name of the API's stage that you want to use for this mapping. Specify '(none)' if you want callers to explicitly specify the stage name after any base path name.",
        ),
      }),
    )
    .output(BasePathMappingSchema),
  getRestapisRestapiIdDeployments: oc
    .route({
      method: 'GET',
      path: '/restapis/{restapi_id}/deployments',
      description: 'Gets information about a Deployments collection.',
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        'position?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(DeploymentsSchema),
  postRestapisRestapiIdDeployments: oc
    .route({
      method: 'POST',
      path: '/restapis/{restapi_id}/deployments',
      description:
        'Creates a Deployment resource, which makes a specified RestApi callable over the internet.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        'stageName?': type('string').describe(
          'The name of the Stage resource for the Deployment resource to create.',
        ),
        'stageDescription?': type('string').describe(
          'The description of the Stage resource for the Deployment resource to create.',
        ),
        'description?': type('string').describe(
          'The description for the Deployment resource to create.',
        ),
        'cacheClusterEnabled?': type('boolean').describe(
          'Enables a cache cluster for the Stage resource specified in the input.',
        ),
        'cacheClusterSize?': type(
          "'0.5' | '1.6' | '6.1' | '13.5' | '28.4' | '58.2' | '118' | '237'",
        ).describe('Returns the size of the CacheCluster.'),
        'variables?': type({ '[string]': StringSchema }).describe(
          'A map that defines the stage variables for the Stage resource that is associated with the new deployment. Variable names can have alphanumeric and underscore characters, and the values must match <code>[A-Za-z0-9-._~:/?#&amp;=,]+</code>.',
        ),
        'canarySettings?': type({
          'percentTraffic?': type(DoubleSchema).and(
            type('unknown').describe(
              'The percentage (0.0-100.0) of traffic routed to the canary deployment.',
            ),
          ),
          'stageVariableOverrides?': type(MapOfStringToStringSchema).and(
            type('unknown').describe(
              'A stage variable overrides used for the canary release deployment. They can override existing stage variables or add new stage variables for the canary release deployment. These stage variables are represented as a string-to-string map between stage variable names and their values.',
            ),
          ),
          'useStageCache?': type(BooleanSchema).and(
            type('unknown').describe(
              'A Boolean flag to indicate whether the canary release deployment uses the stage cache or not.',
            ),
          ),
        }).describe('The input configuration for a canary deployment.'),
        'tracingEnabled?': type('boolean').describe(
          'Specifies whether active tracing with X-ray is enabled for the Stage.',
        ),
      }),
    )
    .output(DeploymentSchema),
  getRestapisRestapiIdDocumentationParts: oc
    .route({
      method: 'GET',
      path: '/restapis/{restapi_id}/documentation/parts',
      description: 'Gets documentation parts.',
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        'type?': type(
          "'API' | 'AUTHORIZER' | 'MODEL' | 'RESOURCE' | 'METHOD' | 'PATH_PARAMETER' | 'QUERY_PARAMETER' | 'REQUEST_HEADER' | 'REQUEST_BODY' | 'RESPONSE' | 'RESPONSE_HEADER' | 'RESPONSE_BODY'",
        ),
        'name?': type('string'),
        'path?': type('string'),
        'position?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'locationStatus?': type("'DOCUMENTED' | 'UNDOCUMENTED'"),
      }),
    )
    .output(DocumentationPartsSchema),
  postRestapisRestapiIdDocumentationParts: oc
    .route({
      method: 'POST',
      path: '/restapis/{restapi_id}/documentation/parts',
      description: 'Creates a documentation part.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        location: type({
          'type?': type(DocumentationPartTypeSchema).and(
            type('unknown').describe(
              'The type of API entity to which the documentation content applies. Valid values are <code>API</code>, <code>AUTHORIZER</code>, <code>MODEL</code>, <code>RESOURCE</code>, <code>METHOD</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code>, <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. Content inheritance does not apply to any entity of the <code>API</code>, <code>AUTHORIZER</code>, <code>METHOD</code>, <code>MODEL</code>, <code>REQUEST_BODY</code>, or <code>RESOURCE</code> type.',
            ),
          ),
          'path?': type(StringSchema).and(
            type('unknown').describe(
              "The URL path of the target. It is a valid field for the API entity types of <code>RESOURCE</code>, <code>METHOD</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code>, <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. The default value is <code>/</code> for the root resource. When an applicable child entity inherits the content of another entity of the same type with more general specifications of the other <code>location</code> attributes, the child entity's <code>path</code> attribute must match that of the parent entity as a prefix.",
            ),
          ),
          'method?': type(StringSchema).and(
            type('unknown').describe(
              "The HTTP verb of a method. It is a valid field for the API entity types of <code>METHOD</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code>, <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. The default value is <code>*</code> for any method. When an applicable child entity inherits the content of an entity of the same type with more general specifications of the other <code>location</code> attributes, the child entity's <code>method</code> attribute must match that of the parent entity exactly.",
            ),
          ),
          'statusCode?': type(DocumentationPartLocationStatusCodeSchema).and(
            type('unknown').describe(
              "The HTTP status code of a response. It is a valid field for the API entity types of <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. The default value is <code>*</code> for any status code. When an applicable child entity inherits the content of an entity of the same type with more general specifications of the other <code>location</code> attributes, the child entity's <code>statusCode</code> attribute must match that of the parent entity exactly.",
            ),
          ),
          'name?': type(StringSchema).and(
            type('unknown').describe(
              'The name of the targeted API entity. It is a valid and required field for the API entity types of <code>AUTHORIZER</code>, <code>MODEL</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code> and <code>RESPONSE_HEADER</code>. It is an invalid field for any other entity type.',
            ),
          ),
        }).describe('Specifies the target API entity to which the documentation applies.'),
        properties: type('string').describe(
          'The new documentation content map of the targeted API entity. Enclosed key-value pairs are API-specific, but only OpenAPI-compliant key-value pairs can be exported and, hence, published.',
        ),
      }),
    )
    .output(DocumentationPartSchema),
  putRestapisRestapiIdDocumentationParts: oc
    .route({
      method: 'PUT',
      path: '/restapis/{restapi_id}/documentation/parts',
      description: 'Imports documentation parts',
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        'mode?': type("'merge' | 'overwrite'"),
        'failonwarnings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        body: type('string').describe(
          'Raw byte array representing the to-be-imported documentation parts. To import from an OpenAPI file, this is a JSON object.',
        ),
      }),
    )
    .output(DocumentationPartIdsSchema),
  getRestapisRestapiIdDocumentationVersions: oc
    .route({
      method: 'GET',
      path: '/restapis/{restapi_id}/documentation/versions',
      description: 'Gets documentation versions.',
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        'position?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(DocumentationVersionsSchema),
  postRestapisRestapiIdDocumentationVersions: oc
    .route({
      method: 'POST',
      path: '/restapis/{restapi_id}/documentation/versions',
      description: 'Creates a documentation version',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        documentationVersion: type('string').describe(
          'The version identifier of the new snapshot.',
        ),
        'stageName?': type('string').describe(
          'The stage name to be associated with the new documentation snapshot.',
        ),
        'description?': type('string').describe(
          'A description about the new documentation snapshot.',
        ),
      }),
    )
    .output(DocumentationVersionSchema),
  getDomainnames: oc
    .route({
      method: 'GET',
      path: '/domainnames',
      description: 'Represents a collection of DomainName resources.',
      successDescription: 'Success',
    })
    .input(
      type({
        'position?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(DomainNamesSchema),
  postDomainnames: oc
    .route({
      method: 'POST',
      path: '/domainnames',
      description: 'Creates a new domain name.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        domainName: type('string').describe('The name of the DomainName resource.'),
        'certificateName?': type('string').describe(
          'The user-friendly name of the certificate that will be used by edge-optimized endpoint for this domain name.',
        ),
        'certificateBody?': type('string').describe(
          '[Deprecated] The body of the server certificate that will be used by edge-optimized endpoint for this domain name provided by your certificate authority.',
        ),
        'certificatePrivateKey?': type('string').describe(
          "[Deprecated] Your edge-optimized endpoint's domain name certificate's private key.",
        ),
        'certificateChain?': type('string').describe(
          '[Deprecated] The intermediate certificates and optionally the root certificate, one after the other without any blank lines, used by an edge-optimized endpoint for this domain name. If you include the root certificate, your certificate chain must start with intermediate certificates and end with the root certificate. Use the intermediate certificates that were provided by your certificate authority. Do not include any intermediaries that are not in the chain of trust path.',
        ),
        'certificateArn?': type('string').describe(
          'The reference to an AWS-managed certificate that will be used by edge-optimized endpoint for this domain name. AWS Certificate Manager is the only supported source.',
        ),
        'regionalCertificateName?': type('string').describe(
          'The user-friendly name of the certificate that will be used by regional endpoint for this domain name.',
        ),
        'regionalCertificateArn?': type('string').describe(
          'The reference to an AWS-managed certificate that will be used by regional endpoint for this domain name. AWS Certificate Manager is the only supported source.',
        ),
        'endpointConfiguration?': type({
          'types?': type(ListOfEndpointTypeSchema).and(
            type('unknown').describe(
              'A list of endpoint types of an API (RestApi) or its custom domain name (DomainName). For an edge-optimized API and its custom domain name, the endpoint type is <code>"EDGE"</code>. For a regional API and its custom domain name, the endpoint type is <code>REGIONAL</code>. For a private API, the endpoint type is <code>PRIVATE</code>.',
            ),
          ),
          'vpcEndpointIds?': type(ListOfStringSchema).and(
            type('unknown').describe(
              'A list of VpcEndpointIds of an API (RestApi) against which to create Route53 ALIASes. It is only supported for <code>PRIVATE</code> endpoint type.',
            ),
          ),
        }).describe(
          'The endpoint configuration to indicate the types of endpoints an API (RestApi) or its custom domain name (DomainName) has. ',
        ),
        'tags?': type({ '[string]': StringSchema }).describe(
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        ),
        'securityPolicy?': type("'TLS_1_0' | 'TLS_1_2'").describe(
          'The Transport Layer Security (TLS) version + cipher suite for this DomainName. The valid values are <code>TLS_1_0</code> and <code>TLS_1_2</code>.',
        ),
        'mutualTlsAuthentication?': type({
          'truststoreUri?': type(StringSchema).and(
            type('unknown').describe(
              'An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example <code>s3://bucket-name/key-name</code>. The truststore can contain certificates from public or private certificate authorities. To update the truststore, upload a new version to S3, and then update your custom domain name to use the new version. To update the truststore, you must have permissions to access the S3 object.',
            ),
          ),
          'truststoreVersion?': type(StringSchema).and(
            type('unknown').describe(
              'The version of the S3 object that contains your truststore. To specify a version, you must have versioning enabled for the S3 bucket',
            ),
          ),
        }).describe(
          'The mutual TLS authentication configuration for a custom domain name. If specified, API Gateway performs two-way authentication between the client and the server. Clients must present a trusted certificate to access your API.',
        ),
        'ownershipVerificationCertificateArn?': type('string').describe(
          'The ARN of the public certificate issued by ACM to validate ownership of your custom domain. Only required when configuring mutual TLS and using an ACM imported or private CA certificate ARN as the regionalCertificateArn.',
        ),
      }),
    )
    .output(DomainNameSchema),
  getRestapisRestapiIdModels: oc
    .route({
      method: 'GET',
      path: '/restapis/{restapi_id}/models',
      description: 'Describes existing Models defined for a RestApi resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        'position?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ModelsSchema),
  postRestapisRestapiIdModels: oc
    .route({
      method: 'POST',
      path: '/restapis/{restapi_id}/models',
      description: 'Adds a new Model resource to an existing RestApi resource.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        name: type('string').describe('The name of the model. Must be alphanumeric.'),
        'description?': type('string').describe('The description of the model.'),
        'schema?': type('string').describe(
          'The schema for the model. For <code>application/json</code> models, this should be JSON schema draft 4 model.',
        ),
        contentType: type('string').describe('The content-type for the model.'),
      }),
    )
    .output(ModelSchema),
  getRestapisRestapiIdRequestvalidators: oc
    .route({
      method: 'GET',
      path: '/restapis/{restapi_id}/requestvalidators',
      description: 'Gets the RequestValidators collection of a given RestApi.',
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        'position?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(RequestValidatorsSchema),
  postRestapisRestapiIdRequestvalidators: oc
    .route({
      method: 'POST',
      path: '/restapis/{restapi_id}/requestvalidators',
      description: 'Creates a RequestValidator of a given RestApi.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        'name?': type('string').describe('The name of the to-be-created RequestValidator.'),
        'validateRequestBody?': type('boolean').describe(
          'A Boolean flag to indicate whether to validate request body according to the configured model schema for the method (<code>true</code>) or not (<code>false</code>).',
        ),
        'validateRequestParameters?': type('boolean').describe(
          'A Boolean flag to indicate whether to validate request parameters, <code>true</code>, or not <code>false</code>.',
        ),
      }),
    )
    .output(RequestValidatorSchema),
  postRestapisRestapiIdResourcesParentId: oc
    .route({
      method: 'POST',
      path: '/restapis/{restapi_id}/resources/{parent_id}',
      description: 'Creates a Resource resource.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        parent_id: type('string'),
        pathPart: type('string').describe('The last path segment for this resource.'),
      }),
    )
    .output(ResourceSchema),
  getRestapis: oc
    .route({
      method: 'GET',
      path: '/restapis',
      description: 'Lists the RestApis resources for your collection.',
      successDescription: 'Success',
    })
    .input(
      type({
        'position?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(RestApisSchema),
  postRestapis: oc
    .route({
      method: 'POST',
      path: '/restapis',
      description: 'Creates a new RestApi resource.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        name: type('string').describe('The name of the RestApi.'),
        'description?': type('string').describe('The description of the RestApi.'),
        'version?': type('string').describe('A version identifier for the API.'),
        'cloneFrom?': type('string').describe('The ID of the RestApi that you want to clone from.'),
        'binaryMediaTypes?': type(StringSchema)
          .array()
          .describe(
            'The list of binary media types supported by the RestApi. By default, the RestApi supports only UTF-8-encoded text payloads.',
          ),
        'minimumCompressionSize?': type('number.integer').describe(
          'A nullable integer that is used to enable compression (with non-negative between 0 and 10485760 (10M) bytes, inclusive) or disable compression (with a null value) on an API. When compression is enabled, compression or decompression is not applied on the payload if the payload size is smaller than this value. Setting it to zero allows compression for any payload size.',
        ),
        'apiKeySource?': type("'HEADER' | 'AUTHORIZER'").describe(
          'The source of the API key for metering requests according to a usage plan. Valid values are: &gt;<code>HEADER</code> to read the API key from the <code>X-API-Key</code> header of a request. <code>AUTHORIZER</code> to read the API key from the <code>UsageIdentifierKey</code> from a custom authorizer.',
        ),
        'endpointConfiguration?': type({
          'types?': type(ListOfEndpointTypeSchema).and(
            type('unknown').describe(
              'A list of endpoint types of an API (RestApi) or its custom domain name (DomainName). For an edge-optimized API and its custom domain name, the endpoint type is <code>"EDGE"</code>. For a regional API and its custom domain name, the endpoint type is <code>REGIONAL</code>. For a private API, the endpoint type is <code>PRIVATE</code>.',
            ),
          ),
          'vpcEndpointIds?': type(ListOfStringSchema).and(
            type('unknown').describe(
              'A list of VpcEndpointIds of an API (RestApi) against which to create Route53 ALIASes. It is only supported for <code>PRIVATE</code> endpoint type.',
            ),
          ),
        }).describe(
          'The endpoint configuration to indicate the types of endpoints an API (RestApi) or its custom domain name (DomainName) has. ',
        ),
        'policy?': type('string').describe(
          'A stringified JSON policy document that applies to this RestApi regardless of the caller and Method configuration.',
        ),
        'tags?': type({ '[string]': StringSchema }).describe(
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        ),
        'disableExecuteApiEndpoint?': type('boolean').describe(
          'Specifies whether clients can invoke your API by using the default <code>execute-api</code> endpoint. By default, clients can invoke your API with the default <code>https://{api_id}.execute-api.{region}.amazonaws.com</code> endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint',
        ),
      }),
    )
    .output(RestApiSchema),
  getRestapisRestapiIdStages: oc
    .route({
      method: 'GET',
      path: '/restapis/{restapi_id}/stages',
      description: 'Gets information about one or more Stage resources.',
      successDescription: 'Success',
    })
    .input(type({ restapi_id: type('string'), 'deploymentId?': type('string') }))
    .output(StagesSchema),
  postRestapisRestapiIdStages: oc
    .route({
      method: 'POST',
      path: '/restapis/{restapi_id}/stages',
      description:
        'Creates a new Stage resource that references a pre-existing Deployment for the API. ',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        stageName: type('string').describe(
          'The name for the Stage resource. Stage names can only contain alphanumeric characters, hyphens, and underscores. Maximum length is 128 characters.',
        ),
        deploymentId: type('string').describe(
          'The identifier of the Deployment resource for the Stage resource.',
        ),
        'description?': type('string').describe('The description of the Stage resource.'),
        'cacheClusterEnabled?': type('boolean').describe(
          'Whether cache clustering is enabled for the stage.',
        ),
        'cacheClusterSize?': type(
          "'0.5' | '1.6' | '6.1' | '13.5' | '28.4' | '58.2' | '118' | '237'",
        ).describe('Returns the size of the CacheCluster.'),
        'variables?': type({ '[string]': StringSchema }).describe(
          'A map that defines the stage variables for the new Stage resource. Variable names can have alphanumeric and underscore characters, and the values must match <code>[A-Za-z0-9-._~:/?#&amp;=,]+</code>.',
        ),
        'documentationVersion?': type('string').describe(
          'The version of the associated API documentation.',
        ),
        'canarySettings?': type({
          'percentTraffic?': type(DoubleSchema).and(
            type('unknown').describe(
              'The percent (0-100) of traffic diverted to a canary deployment.',
            ),
          ),
          'deploymentId?': type(StringSchema).and(
            type('unknown').describe('The ID of the canary deployment.'),
          ),
          'stageVariableOverrides?': type(MapOfStringToStringSchema).and(
            type('unknown').describe(
              'Stage variables overridden for a canary release deployment, including new stage variables introduced in the canary. These stage variables are represented as a string-to-string map between stage variable names and their values.',
            ),
          ),
          'useStageCache?': type(BooleanSchema).and(
            type('unknown').describe(
              'A Boolean flag to indicate whether the canary deployment uses the stage cache or not.',
            ),
          ),
        }).describe('Configuration settings of a canary deployment.'),
        'tracingEnabled?': type('boolean').describe(
          'Specifies whether active tracing with X-ray is enabled for the Stage.',
        ),
        'tags?': type({ '[string]': StringSchema }).describe(
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        ),
      }),
    )
    .output(StageSchema),
  getUsageplans: oc
    .route({
      method: 'GET',
      path: '/usageplans',
      description: "Gets all the usage plans of the caller's account.",
      successDescription: 'Success',
    })
    .input(
      type({
        'position?': type('string'),
        'keyId?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(UsagePlansSchema),
  postUsageplans: oc
    .route({
      method: 'POST',
      path: '/usageplans',
      description:
        'Creates a usage plan with the throttle and quota limits, as well as the associated API stages, specified in the payload. ',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        name: type('string').describe('The name of the usage plan.'),
        'description?': type('string').describe('The description of the usage plan.'),
        'apiStages?': type(ApiStageSchema)
          .array()
          .describe('The associated API stages of the usage plan.'),
        'throttle?': type({
          'burstLimit?': type(IntegerSchema).and(
            type('unknown').describe(
              'The API target request burst rate limit. This allows more requests through for a period of time than the target rate limit.',
            ),
          ),
          'rateLimit?': type(DoubleSchema).and(
            type('unknown').describe('The API target request rate limit.'),
          ),
        }).describe(' The API request rate limits.'),
        'quota?': type({
          'limit?': type(IntegerSchema).and(
            type('unknown').describe(
              'The target maximum number of requests that can be made in a given time period.',
            ),
          ),
          'offset?': type(IntegerSchema).and(
            type('unknown').describe(
              'The number of requests subtracted from the given limit in the initial time period.',
            ),
          ),
          'period?': type(QuotaPeriodTypeSchema).and(
            type('unknown').describe(
              'The time period in which the limit applies. Valid values are "DAY", "WEEK" or "MONTH".',
            ),
          ),
        }).describe('Quotas configured for a usage plan.'),
        'tags?': type({ '[string]': StringSchema }).describe(
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        ),
      }),
    )
    .output(UsagePlanSchema),
  getUsageplansUsageplanIdKeys: oc
    .route({
      method: 'GET',
      path: '/usageplans/{usageplanId}/keys',
      description:
        'Gets all the usage plan keys representing the API keys added to a specified usage plan.',
      successDescription: 'Success',
    })
    .input(
      type({
        usageplanId: type('string'),
        'position?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string'),
      }),
    )
    .output(UsagePlanKeysSchema),
  postUsageplansUsageplanIdKeys: oc
    .route({
      method: 'POST',
      path: '/usageplans/{usageplanId}/keys',
      description: 'Creates a usage plan key for adding an existing API key to a usage plan.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        usageplanId: type('string'),
        keyId: type('string').describe(
          'The identifier of a UsagePlanKey resource for a plan customer.',
        ),
        keyType: type('string').describe(
          'The type of a UsagePlanKey resource for a plan customer.',
        ),
      }),
    )
    .output(UsagePlanKeySchema),
  getVpclinks: oc
    .route({
      method: 'GET',
      path: '/vpclinks',
      description: "Gets the VpcLinks collection under the caller's account in a selected region.",
      successDescription: 'Success',
    })
    .input(
      type({
        'position?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(VpcLinksSchema),
  postVpclinks: oc
    .route({
      method: 'POST',
      path: '/vpclinks',
      description:
        "Creates a VPC link, under the caller's account in a selected region, in an asynchronous operation that typically takes 2-4 minutes to complete and become operational. The caller must have permissions to create and update VPC Endpoint services.",
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      type({
        name: type('string').describe('The name used to label and identify the VPC link.'),
        'description?': type('string').describe('The description of the VPC link.'),
        targetArns: type(StringSchema)
          .array()
          .describe(
            'The ARN of the network load balancer of the VPC targeted by the VPC link. The network load balancer must be owned by the same AWS account of the API owner.',
          ),
        'tags?': type({ '[string]': StringSchema }).describe(
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        ),
      }),
    )
    .output(VpcLinkSchema),
  getApikeysApiKey: oc
    .route({
      method: 'GET',
      path: '/apikeys/{api_Key}',
      description: 'Gets information about the current ApiKey resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        api_Key: type('string'),
        'includeValue?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(ApiKeySchema),
  deleteApikeysApiKey: oc
    .route({
      method: 'DELETE',
      path: '/apikeys/{api_Key}',
      description: 'Deletes the ApiKey resource.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(type({ api_Key: type('string') })),
  patchApikeysApiKey: oc
    .route({
      method: 'PATCH',
      path: '/apikeys/{api_Key}',
      description: 'Changes information about an ApiKey resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        api_Key: type('string'),
        'patchOperations?': type(PatchOperationSchema)
          .array()
          .describe(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
      }),
    )
    .output(ApiKeySchema),
  getRestapisRestapiIdAuthorizersAuthorizerId: oc
    .route({
      method: 'GET',
      path: '/restapis/{restapi_id}/authorizers/{authorizer_id}',
      description: 'Describe an existing Authorizer resource.',
      successDescription: 'Success',
    })
    .input(type({ restapi_id: type('string'), authorizer_id: type('string') }))
    .output(AuthorizerSchema),
  postRestapisRestapiIdAuthorizersAuthorizerId: oc
    .route({
      method: 'POST',
      path: '/restapis/{restapi_id}/authorizers/{authorizer_id}',
      description:
        'Simulate the execution of an Authorizer in your RestApi with headers, parameters, and an incoming request body.',
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        authorizer_id: type('string'),
        'headers?': type({ '[string]': StringSchema }).describe(
          'A key-value map of headers to simulate an incoming invocation request. This is where the incoming authorization token, or identity source, should be specified.',
        ),
        'multiValueHeaders?': type({ '[string]': ListOfStringSchema }).describe(
          'The headers as a map from string to list of values to simulate an incoming invocation request. This is where the incoming authorization token, or identity source, may be specified.',
        ),
        'pathWithQueryString?': type('string').describe(
          'The URI path, including query string, of the simulated invocation request. Use this to specify path parameters and query string parameters.',
        ),
        'body?': type('string').describe(
          'The simulated request body of an incoming invocation request.',
        ),
        'stageVariables?': type({ '[string]': StringSchema }).describe(
          'A key-value map of stage variables to simulate an invocation on a deployed Stage.',
        ),
        'additionalContext?': type({ '[string]': StringSchema }).describe(
          'A key-value map of additional context variables.',
        ),
      }),
    )
    .output(TestInvokeAuthorizerResponseSchema),
  deleteRestapisRestapiIdAuthorizersAuthorizerId: oc
    .route({
      method: 'DELETE',
      path: '/restapis/{restapi_id}/authorizers/{authorizer_id}',
      description: 'Deletes an existing Authorizer resource.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(type({ restapi_id: type('string'), authorizer_id: type('string') })),
  patchRestapisRestapiIdAuthorizersAuthorizerId: oc
    .route({
      method: 'PATCH',
      path: '/restapis/{restapi_id}/authorizers/{authorizer_id}',
      description: 'Updates an existing Authorizer resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        authorizer_id: type('string'),
        'patchOperations?': type(PatchOperationSchema)
          .array()
          .describe(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
      }),
    )
    .output(AuthorizerSchema),
  getDomainnamesDomainNameBasepathmappingsBasePath: oc
    .route({
      method: 'GET',
      path: '/domainnames/{domain_name}/basepathmappings/{base_path}',
      description: 'Describe a BasePathMapping resource.',
      successDescription: 'Success',
    })
    .input(type({ domain_name: type('string'), base_path: type('string') }))
    .output(BasePathMappingSchema),
  deleteDomainnamesDomainNameBasepathmappingsBasePath: oc
    .route({
      method: 'DELETE',
      path: '/domainnames/{domain_name}/basepathmappings/{base_path}',
      description: 'Deletes the BasePathMapping resource.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(type({ domain_name: type('string'), base_path: type('string') })),
  patchDomainnamesDomainNameBasepathmappingsBasePath: oc
    .route({
      method: 'PATCH',
      path: '/domainnames/{domain_name}/basepathmappings/{base_path}',
      description: 'Changes information about the BasePathMapping resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        domain_name: type('string'),
        base_path: type('string'),
        'patchOperations?': type(PatchOperationSchema)
          .array()
          .describe(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
      }),
    )
    .output(BasePathMappingSchema),
  getClientcertificatesClientcertificateId: oc
    .route({
      method: 'GET',
      path: '/clientcertificates/{clientcertificate_id}',
      description: 'Gets information about the current ClientCertificate resource.',
      successDescription: 'Success',
    })
    .input(type({ clientcertificate_id: type('string') }))
    .output(ClientCertificateSchema),
  deleteClientcertificatesClientcertificateId: oc
    .route({
      method: 'DELETE',
      path: '/clientcertificates/{clientcertificate_id}',
      description: 'Deletes the ClientCertificate resource.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(type({ clientcertificate_id: type('string') })),
  patchClientcertificatesClientcertificateId: oc
    .route({
      method: 'PATCH',
      path: '/clientcertificates/{clientcertificate_id}',
      description: 'Changes information about an ClientCertificate resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        clientcertificate_id: type('string'),
        'patchOperations?': type(PatchOperationSchema)
          .array()
          .describe(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
      }),
    )
    .output(ClientCertificateSchema),
  getRestapisRestapiIdDeploymentsDeploymentId: oc
    .route({
      method: 'GET',
      path: '/restapis/{restapi_id}/deployments/{deployment_id}',
      description: 'Gets information about a Deployment resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        deployment_id: type('string'),
        'embed?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
      }),
    )
    .output(DeploymentSchema),
  deleteRestapisRestapiIdDeploymentsDeploymentId: oc
    .route({
      method: 'DELETE',
      path: '/restapis/{restapi_id}/deployments/{deployment_id}',
      description:
        'Deletes a Deployment resource. Deleting a deployment will only succeed if there are no Stage resources associated with it.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(type({ restapi_id: type('string'), deployment_id: type('string') })),
  patchRestapisRestapiIdDeploymentsDeploymentId: oc
    .route({
      method: 'PATCH',
      path: '/restapis/{restapi_id}/deployments/{deployment_id}',
      description: 'Changes information about a Deployment resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        deployment_id: type('string'),
        'patchOperations?': type(PatchOperationSchema)
          .array()
          .describe(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
      }),
    )
    .output(DeploymentSchema),
  getRestapisRestapiIdDocumentationPartsPartId: oc
    .route({
      method: 'GET',
      path: '/restapis/{restapi_id}/documentation/parts/{part_id}',
      description: 'Gets a documentation part.',
      successDescription: 'Success',
    })
    .input(type({ restapi_id: type('string'), part_id: type('string') }))
    .output(DocumentationPartSchema),
  deleteRestapisRestapiIdDocumentationPartsPartId: oc
    .route({
      method: 'DELETE',
      path: '/restapis/{restapi_id}/documentation/parts/{part_id}',
      description: 'Deletes a documentation part',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(type({ restapi_id: type('string'), part_id: type('string') })),
  patchRestapisRestapiIdDocumentationPartsPartId: oc
    .route({
      method: 'PATCH',
      path: '/restapis/{restapi_id}/documentation/parts/{part_id}',
      description: 'Updates a documentation part.',
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        part_id: type('string'),
        'patchOperations?': type(PatchOperationSchema)
          .array()
          .describe(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
      }),
    )
    .output(DocumentationPartSchema),
  getRestapisRestapiIdDocumentationVersionsDocVersion: oc
    .route({
      method: 'GET',
      path: '/restapis/{restapi_id}/documentation/versions/{doc_version}',
      description: 'Gets a documentation version.',
      successDescription: 'Success',
    })
    .input(type({ restapi_id: type('string'), doc_version: type('string') }))
    .output(DocumentationVersionSchema),
  deleteRestapisRestapiIdDocumentationVersionsDocVersion: oc
    .route({
      method: 'DELETE',
      path: '/restapis/{restapi_id}/documentation/versions/{doc_version}',
      description: 'Deletes a documentation version.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(type({ restapi_id: type('string'), doc_version: type('string') })),
  patchRestapisRestapiIdDocumentationVersionsDocVersion: oc
    .route({
      method: 'PATCH',
      path: '/restapis/{restapi_id}/documentation/versions/{doc_version}',
      description: 'Updates a documentation version.',
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        doc_version: type('string'),
        'patchOperations?': type(PatchOperationSchema)
          .array()
          .describe(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
      }),
    )
    .output(DocumentationVersionSchema),
  getDomainnamesDomainName: oc
    .route({
      method: 'GET',
      path: '/domainnames/{domain_name}',
      description:
        'Represents a domain name that is contained in a simpler, more intuitive URL that can be called.',
      successDescription: 'Success',
    })
    .input(type({ domain_name: type('string') }))
    .output(DomainNameSchema),
  deleteDomainnamesDomainName: oc
    .route({
      method: 'DELETE',
      path: '/domainnames/{domain_name}',
      description: 'Deletes the DomainName resource.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(type({ domain_name: type('string') })),
  patchDomainnamesDomainName: oc
    .route({
      method: 'PATCH',
      path: '/domainnames/{domain_name}',
      description: 'Changes information about the DomainName resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        domain_name: type('string'),
        'patchOperations?': type(PatchOperationSchema)
          .array()
          .describe(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
      }),
    )
    .output(DomainNameSchema),
  getRestapisRestapiIdGatewayresponsesResponseType: oc
    .route({
      method: 'GET',
      path: '/restapis/{restapi_id}/gatewayresponses/{response_type}',
      description: 'Gets a GatewayResponse of a specified response type on the given RestApi.',
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        response_type: type.enumerated(
          'DEFAULT_4XX',
          'DEFAULT_5XX',
          'RESOURCE_NOT_FOUND',
          'UNAUTHORIZED',
          'INVALID_API_KEY',
          'ACCESS_DENIED',
          'AUTHORIZER_FAILURE',
          'AUTHORIZER_CONFIGURATION_ERROR',
          'INVALID_SIGNATURE',
          'EXPIRED_TOKEN',
          'MISSING_AUTHENTICATION_TOKEN',
          'INTEGRATION_FAILURE',
          'INTEGRATION_TIMEOUT',
          'API_CONFIGURATION_ERROR',
          'UNSUPPORTED_MEDIA_TYPE',
          'BAD_REQUEST_PARAMETERS',
          'BAD_REQUEST_BODY',
          'REQUEST_TOO_LARGE',
          'THROTTLED',
          'QUOTA_EXCEEDED',
          'WAF_FILTERED',
        ),
      }),
    )
    .output(GatewayResponseSchema),
  putRestapisRestapiIdGatewayresponsesResponseType: oc
    .route({
      method: 'PUT',
      path: '/restapis/{restapi_id}/gatewayresponses/{response_type}',
      description:
        'Creates a customization of a GatewayResponse of a specified response type and status code on the given RestApi.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        response_type: type.enumerated(
          'DEFAULT_4XX',
          'DEFAULT_5XX',
          'RESOURCE_NOT_FOUND',
          'UNAUTHORIZED',
          'INVALID_API_KEY',
          'ACCESS_DENIED',
          'AUTHORIZER_FAILURE',
          'AUTHORIZER_CONFIGURATION_ERROR',
          'INVALID_SIGNATURE',
          'EXPIRED_TOKEN',
          'MISSING_AUTHENTICATION_TOKEN',
          'INTEGRATION_FAILURE',
          'INTEGRATION_TIMEOUT',
          'API_CONFIGURATION_ERROR',
          'UNSUPPORTED_MEDIA_TYPE',
          'BAD_REQUEST_PARAMETERS',
          'BAD_REQUEST_BODY',
          'REQUEST_TOO_LARGE',
          'THROTTLED',
          'QUOTA_EXCEEDED',
          'WAF_FILTERED',
        ),
        'statusCode?': type('string')
          .and(/[1-5]\d\d/)
          .describe('The status code.'),
        'responseParameters?': type({ '[string]': StringSchema }).describe(
          'Response parameters (paths, query strings and headers) of the GatewayResponse as a string-to-string map of key-value pairs.',
        ),
        'responseTemplates?': type({ '[string]': StringSchema }).describe(
          'Response templates of the GatewayResponse as a string-to-string map of key-value pairs.',
        ),
      }),
    )
    .output(GatewayResponseSchema),
  deleteRestapisRestapiIdGatewayresponsesResponseType: oc
    .route({
      method: 'DELETE',
      path: '/restapis/{restapi_id}/gatewayresponses/{response_type}',
      description:
        'Clears any customization of a GatewayResponse of a specified response type on the given RestApi and resets it with the default settings.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        response_type: type.enumerated(
          'DEFAULT_4XX',
          'DEFAULT_5XX',
          'RESOURCE_NOT_FOUND',
          'UNAUTHORIZED',
          'INVALID_API_KEY',
          'ACCESS_DENIED',
          'AUTHORIZER_FAILURE',
          'AUTHORIZER_CONFIGURATION_ERROR',
          'INVALID_SIGNATURE',
          'EXPIRED_TOKEN',
          'MISSING_AUTHENTICATION_TOKEN',
          'INTEGRATION_FAILURE',
          'INTEGRATION_TIMEOUT',
          'API_CONFIGURATION_ERROR',
          'UNSUPPORTED_MEDIA_TYPE',
          'BAD_REQUEST_PARAMETERS',
          'BAD_REQUEST_BODY',
          'REQUEST_TOO_LARGE',
          'THROTTLED',
          'QUOTA_EXCEEDED',
          'WAF_FILTERED',
        ),
      }),
    ),
  patchRestapisRestapiIdGatewayresponsesResponseType: oc
    .route({
      method: 'PATCH',
      path: '/restapis/{restapi_id}/gatewayresponses/{response_type}',
      description: 'Updates a GatewayResponse of a specified response type on the given RestApi.',
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        response_type: type.enumerated(
          'DEFAULT_4XX',
          'DEFAULT_5XX',
          'RESOURCE_NOT_FOUND',
          'UNAUTHORIZED',
          'INVALID_API_KEY',
          'ACCESS_DENIED',
          'AUTHORIZER_FAILURE',
          'AUTHORIZER_CONFIGURATION_ERROR',
          'INVALID_SIGNATURE',
          'EXPIRED_TOKEN',
          'MISSING_AUTHENTICATION_TOKEN',
          'INTEGRATION_FAILURE',
          'INTEGRATION_TIMEOUT',
          'API_CONFIGURATION_ERROR',
          'UNSUPPORTED_MEDIA_TYPE',
          'BAD_REQUEST_PARAMETERS',
          'BAD_REQUEST_BODY',
          'REQUEST_TOO_LARGE',
          'THROTTLED',
          'QUOTA_EXCEEDED',
          'WAF_FILTERED',
        ),
        'patchOperations?': type(PatchOperationSchema)
          .array()
          .describe(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
      }),
    )
    .output(GatewayResponseSchema),
  getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegration: oc
    .route({
      method: 'GET',
      path: '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/integration',
      description: 'Get the integration settings.',
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        resource_id: type('string'),
        http_method: type('string'),
      }),
    )
    .output(IntegrationSchema),
  putRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegration: oc
    .route({
      method: 'PUT',
      path: '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/integration',
      description: "Sets up a method's integration.",
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        resource_id: type('string'),
        http_method: type('string'),
        type: type("'HTTP' | 'AWS' | 'MOCK' | 'HTTP_PROXY' | 'AWS_PROXY'").describe(
          'The integration type. The valid value is <code>HTTP</code> for integrating an API method with an HTTP backend; <code>AWS</code> with any AWS service endpoints; <code>MOCK</code> for testing without actually invoking the backend; <code>HTTP_PROXY</code> for integrating with the HTTP proxy integration; <code>AWS_PROXY</code> for integrating with the Lambda proxy integration. ',
        ),
        'httpMethod?': type('string').describe('The HTTP method for the integration.'),
        'uri?': type('string').describe(
          'Specifies Uniform Resource Identifier (URI) of the integration endpoint. For HTTP or <code>HTTP_PROXY</code> integrations, the URI must be a fully formed, encoded HTTP(S) URL according to the RFC-3986 specification, for either standard integration, where <code>connectionType</code> is not <code>VPC_LINK</code>, or private integration, where <code>connectionType</code> is <code>VPC_LINK</code>. For a private HTTP integration, the URI is not used for routing. For <code>AWS</code> or <code>AWS_PROXY</code> integrations, the URI is of the form <code>arn:aws:apigateway:{region}:{subdomain.service|service}:path|action/{service_api</code>}. Here, {Region} is the API Gateway region (e.g., us-east-1); {service} is the name of the integrated Amazon Web Services service (e.g., s3); and {subdomain} is a designated subdomain supported by certain Amazon Web Services service for fast host-name lookup. action can be used for an Amazon Web Services service action-based API, using an Action={name}&amp;{p1}={v1}&amp;p2={v2}... query string. The ensuing {service_api} refers to a supported action {name} plus any required input parameters. Alternatively, path can be used for an Amazon Web Services service path-based API. The ensuing service_api refers to the path to an Amazon Web Services service resource, including the region of the integrated Amazon Web Services service, if applicable. For example, for integration with the S3 API of <code>GetObject</code>, the <code>uri</code> can be either <code>arn:aws:apigateway:us-west-2:s3:action/GetObject&amp;Bucket={bucket}&amp;Key={key}</code> or <code>arn:aws:apigateway:us-west-2:s3:path/{bucket}/{key}</code>.',
        ),
        'connectionType?': type("'INTERNET' | 'VPC_LINK'").describe(
          'The type of the network connection to the integration endpoint. The valid value is <code>INTERNET</code> for connections through the public routable internet or <code>VPC_LINK</code> for private connections between API Gateway and a network load balancer in a VPC. The default value is <code>INTERNET</code>.',
        ),
        'connectionId?': type('string').describe(
          'The ID of the VpcLink used for the integration. Specify this value only if you specify <code>VPC_LINK</code> as the connection type.',
        ),
        'credentials?': type('string').describe(
          'Specifies whether credentials are required for a put integration.',
        ),
        'requestParameters?': type({ '[string]': StringSchema }).describe(
          'A key-value map specifying request parameters that are passed from the method request to the back end. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the back end. The method request parameter value must match the pattern of <code>method.request.{location}.{name}</code>, where <code>location</code> is <code>querystring</code>, <code>path</code>, or <code>header</code> and <code>name</code> must be a valid and unique method request parameter name.',
        ),
        'requestTemplates?': type({ '[string]': StringSchema }).describe(
          'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value.',
        ),
        'passthroughBehavior?': type('string').describe(
          'Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the <code>requestTemplates</code> property on the Integration resource. There are three valid values: <code>WHEN_NO_MATCH</code>, <code>WHEN_NO_TEMPLATES</code>, and <code>NEVER</code>. ',
        ),
        'cacheNamespace?': type('string').describe(
          'Specifies a group of related cached parameters. By default, API Gateway uses the resource ID as the <code>cacheNamespace</code>. You can specify the same <code>cacheNamespace</code> across resources to return the same cached data for requests to different resources.',
        ),
        'cacheKeyParameters?': type(StringSchema)
          .array()
          .describe(
            'A list of request parameters whose values API Gateway caches. To be valid values for <code>cacheKeyParameters</code>, these parameters must also be specified for Method <code>requestParameters</code>.',
          ),
        'contentHandling?': type("'CONVERT_TO_BINARY' | 'CONVERT_TO_TEXT'").describe(
          '<p>Specifies how to handle request payload content type conversions. Supported values are <code>CONVERT_TO_BINARY</code> and <code>CONVERT_TO_TEXT</code>, with the following behaviors:</p> <p>If this property is not defined, the request payload will be passed through from the method request to integration request without modification, provided that the <code>passthroughBehavior</code> is configured to support payload pass-through.</p>',
        ),
        'timeoutInMillis?': type('number.integer').describe(
          'Custom timeout between 50 and 29,000 milliseconds. The default value is 29,000 milliseconds or 29 seconds.',
        ),
        'tlsConfig?': type({
          'insecureSkipVerification?': type(BooleanSchema).and(
            type('unknown').describe(
              "<p>Specifies whether or not API Gateway skips verification that the certificate for an integration endpoint is issued by a supported certificate authority. This isn’t recommended, but it enables you to use certificates that are signed by private certificate authorities, or certificates that are self-signed. If enabled, API Gateway still performs basic certificate validation, which includes checking the certificate's expiration date, hostname, and presence of a root certificate authority. Supported only for <code>HTTP</code> and <code>HTTP_PROXY</code> integrations.</p> <important> <p>Enabling <code>insecureSkipVerification</code> isn't recommended, especially for integrations with public HTTPS endpoints. If you enable <code>insecureSkipVerification</code>, you increase the risk of man-in-the-middle attacks.</p> </important>",
            ),
          ),
        }).describe('Specifies the TLS configuration for an integration.'),
      }),
    )
    .output(IntegrationSchema),
  deleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegration: oc
    .route({
      method: 'DELETE',
      path: '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/integration',
      description: 'Represents a delete integration.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        resource_id: type('string'),
        http_method: type('string'),
      }),
    ),
  patchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegration: oc
    .route({
      method: 'PATCH',
      path: '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/integration',
      description: 'Represents an update integration.',
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        resource_id: type('string'),
        http_method: type('string'),
        'patchOperations?': type(PatchOperationSchema)
          .array()
          .describe(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
      }),
    )
    .output(IntegrationSchema),
  getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCode: oc
    .route({
      method: 'GET',
      path: '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/integration/responses/{status_code}',
      description: 'Represents a get integration response.',
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        resource_id: type('string'),
        http_method: type('string'),
        status_code: type('string')
          .and(/[1-5]\d\d/)
          .describe('The status code.'),
      }),
    )
    .output(IntegrationResponseSchema),
  putRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCode: oc
    .route({
      method: 'PUT',
      path: '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/integration/responses/{status_code}',
      description: 'Represents a put integration.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        resource_id: type('string'),
        http_method: type('string'),
        status_code: type('string')
          .and(/[1-5]\d\d/)
          .describe('The status code.'),
        'selectionPattern?': type('string').describe(
          'Specifies the selection pattern of a put integration response.',
        ),
        'responseParameters?': type({ '[string]': StringSchema }).describe(
          'A key-value map specifying response parameters that are passed to the method response from the back end. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of <code>method.response.header.{name}</code>, where <code>name</code> is a valid and unique header name. The mapped non-static value must match the pattern of <code>integration.response.header.{name}</code> or <code>integration.response.body.{JSON-expression}</code>, where <code>name</code> must be a valid and unique response header name and <code>JSON-expression</code> a valid JSON expression without the <code>$</code> prefix.',
        ),
        'responseTemplates?': type({ '[string]': StringSchema }).describe(
          "Specifies a put integration response's templates.",
        ),
        'contentHandling?': type("'CONVERT_TO_BINARY' | 'CONVERT_TO_TEXT'").describe(
          '<p>Specifies how to handle response payload content type conversions. Supported values are <code>CONVERT_TO_BINARY</code> and <code>CONVERT_TO_TEXT</code>, with the following behaviors:</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the method response without modification.</p>',
        ),
      }),
    )
    .output(IntegrationResponseSchema),
  deleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCode: oc
    .route({
      method: 'DELETE',
      path: '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/integration/responses/{status_code}',
      description: 'Represents a delete integration response.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        resource_id: type('string'),
        http_method: type('string'),
        status_code: type('string')
          .and(/[1-5]\d\d/)
          .describe('The status code.'),
      }),
    ),
  patchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegrationResponsesStatusCode: oc
    .route({
      method: 'PATCH',
      path: '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/integration/responses/{status_code}',
      description: 'Represents an update integration response.',
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        resource_id: type('string'),
        http_method: type('string'),
        status_code: type('string')
          .and(/[1-5]\d\d/)
          .describe('The status code.'),
        'patchOperations?': type(PatchOperationSchema)
          .array()
          .describe(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
      }),
    )
    .output(IntegrationResponseSchema),
  getRestapisRestapiIdResourcesResourceIdMethodsHttpMethod: oc
    .route({
      method: 'GET',
      path: '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}',
      description: 'Describe an existing Method resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        resource_id: type('string'),
        http_method: type('string'),
      }),
    )
    .output(MethodSchema),
  postRestapisRestapiIdResourcesResourceIdMethodsHttpMethod: oc
    .route({
      method: 'POST',
      path: '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}',
      description:
        'Simulate the invocation of a Method in your RestApi with headers, parameters, and an incoming request body.',
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        resource_id: type('string'),
        http_method: type('string'),
        'pathWithQueryString?': type('string').describe(
          'The URI path, including query string, of the simulated invocation request. Use this to specify path parameters and query string parameters.',
        ),
        'body?': type('string').describe(
          'The simulated request body of an incoming invocation request.',
        ),
        'headers?': type({ '[string]': StringSchema }).describe(
          'A key-value map of headers to simulate an incoming invocation request.',
        ),
        'multiValueHeaders?': type({ '[string]': ListOfStringSchema }).describe(
          'The headers as a map from string to list of values to simulate an incoming invocation request.',
        ),
        'clientCertificateId?': type('string').describe(
          'A ClientCertificate identifier to use in the test invocation. API Gateway will use the certificate when making the HTTPS request to the defined back-end endpoint.',
        ),
        'stageVariables?': type({ '[string]': StringSchema }).describe(
          'A key-value map of stage variables to simulate an invocation on a deployed Stage.',
        ),
      }),
    )
    .output(TestInvokeMethodResponseSchema),
  putRestapisRestapiIdResourcesResourceIdMethodsHttpMethod: oc
    .route({
      method: 'PUT',
      path: '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}',
      description: 'Add a method to an existing Resource resource.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        resource_id: type('string'),
        http_method: type('string'),
        authorizationType: type('string').describe(
          "The method's authorization type. Valid values are <code>NONE</code> for open access, <code>AWS_IAM</code> for using AWS IAM permissions, <code>CUSTOM</code> for using a custom authorizer, or <code>COGNITO_USER_POOLS</code> for using a Cognito user pool.",
        ),
        'authorizerId?': type('string').describe(
          'Specifies the identifier of an Authorizer to use on this Method, if the type is CUSTOM or COGNITO_USER_POOLS. The authorizer identifier is generated by API Gateway when you created the authorizer.',
        ),
        'apiKeyRequired?': type('boolean').describe(
          'Specifies whether the method required a valid ApiKey.',
        ),
        'operationName?': type('string').describe(
          'A human-friendly operation identifier for the method. For example, you can assign the <code>operationName</code> of <code>ListPets</code> for the <code>GET /pets</code> method in the <code>PetStore</code> example.',
        ),
        'requestParameters?': type({ '[string]': NullableBooleanSchema }).describe(
          'A key-value map defining required or optional method request parameters that can be accepted by API Gateway. A key defines a method request parameter name matching the pattern of <code>method.request.{location}.{name}</code>, where <code>location</code> is <code>querystring</code>, <code>path</code>, or <code>header</code> and <code>name</code> is a valid and unique parameter name. The value associated with the key is a Boolean flag indicating whether the parameter is required (<code>true</code>) or optional (<code>false</code>). The method request parameter names defined here are available in Integration to be mapped to integration request parameters or body-mapping templates.',
        ),
        'requestModels?': type({ '[string]': StringSchema }).describe(
          "Specifies the Model resources used for the request's content type. Request models are represented as a key/value map, with a content type as the key and a Model name as the value.",
        ),
        'requestValidatorId?': type('string').describe(
          'The identifier of a RequestValidator for validating the method request.',
        ),
        'authorizationScopes?': type(StringSchema)
          .array()
          .describe(
            'A list of authorization scopes configured on the method. The scopes are used with a <code>COGNITO_USER_POOLS</code> authorizer to authorize the method invocation. The authorization works by matching the method scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any method scopes matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the method scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
          ),
      }),
    )
    .output(MethodSchema),
  deleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethod: oc
    .route({
      method: 'DELETE',
      path: '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}',
      description: 'Deletes an existing Method resource.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        resource_id: type('string'),
        http_method: type('string'),
      }),
    ),
  patchRestapisRestapiIdResourcesResourceIdMethodsHttpMethod: oc
    .route({
      method: 'PATCH',
      path: '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}',
      description: 'Updates an existing Method resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        resource_id: type('string'),
        http_method: type('string'),
        'patchOperations?': type(PatchOperationSchema)
          .array()
          .describe(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
      }),
    )
    .output(MethodSchema),
  getRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCode: oc
    .route({
      method: 'GET',
      path: '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/responses/{status_code}',
      description: 'Describes a MethodResponse resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        resource_id: type('string'),
        http_method: type('string'),
        status_code: type('string')
          .and(/[1-5]\d\d/)
          .describe('The status code.'),
      }),
    )
    .output(MethodResponseSchema),
  putRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCode: oc
    .route({
      method: 'PUT',
      path: '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/responses/{status_code}',
      description: 'Adds a MethodResponse to an existing Method resource.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        resource_id: type('string'),
        http_method: type('string'),
        status_code: type('string')
          .and(/[1-5]\d\d/)
          .describe('The status code.'),
        'responseParameters?': type({ '[string]': NullableBooleanSchema }).describe(
          "A key-value map specifying required or optional response parameters that API Gateway can send back to the caller. A key defines a method response header name and the associated value is a Boolean flag indicating whether the method response parameter is required or not. The method response header names must match the pattern of <code>method.response.header.{name}</code>, where <code>name</code> is a valid and unique header name. The response parameter names defined here are available in the integration response to be mapped from an integration response header expressed in <code>integration.response.header.{name}</code>, a static value enclosed within a pair of single quotes (e.g., <code>'application/json'</code>), or a JSON expression from the back-end response payload in the form of <code>integration.response.body.{JSON-expression}</code>, where <code>JSON-expression</code> is a valid JSON expression without the <code>$</code> prefix.)",
        ),
        'responseModels?': type({ '[string]': StringSchema }).describe(
          "Specifies the Model resources used for the response's content type. Response models are represented as a key/value map, with a content type as the key and a Model name as the value.",
        ),
      }),
    )
    .output(MethodResponseSchema),
  deleteRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCode: oc
    .route({
      method: 'DELETE',
      path: '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/responses/{status_code}',
      description: 'Deletes an existing MethodResponse resource.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        resource_id: type('string'),
        http_method: type('string'),
        status_code: type('string')
          .and(/[1-5]\d\d/)
          .describe('The status code.'),
      }),
    ),
  patchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodResponsesStatusCode: oc
    .route({
      method: 'PATCH',
      path: '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/responses/{status_code}',
      description: 'Updates an existing MethodResponse resource.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        resource_id: type('string'),
        http_method: type('string'),
        status_code: type('string')
          .and(/[1-5]\d\d/)
          .describe('The status code.'),
        'patchOperations?': type(PatchOperationSchema)
          .array()
          .describe(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
      }),
    )
    .output(MethodResponseSchema),
  getRestapisRestapiIdModelsModelName: oc
    .route({
      method: 'GET',
      path: '/restapis/{restapi_id}/models/{model_name}',
      description: 'Describes an existing model defined for a RestApi resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        model_name: type('string'),
        'flatten?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(ModelSchema),
  deleteRestapisRestapiIdModelsModelName: oc
    .route({
      method: 'DELETE',
      path: '/restapis/{restapi_id}/models/{model_name}',
      description: 'Deletes a model.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(type({ restapi_id: type('string'), model_name: type('string') })),
  patchRestapisRestapiIdModelsModelName: oc
    .route({
      method: 'PATCH',
      path: '/restapis/{restapi_id}/models/{model_name}',
      description: 'Changes information about a model.',
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        model_name: type('string'),
        'patchOperations?': type(PatchOperationSchema)
          .array()
          .describe(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
      }),
    )
    .output(ModelSchema),
  getRestapisRestapiIdRequestvalidatorsRequestvalidatorId: oc
    .route({
      method: 'GET',
      path: '/restapis/{restapi_id}/requestvalidators/{requestvalidator_id}',
      description: 'Gets a RequestValidator of a given RestApi.',
      successDescription: 'Success',
    })
    .input(type({ restapi_id: type('string'), requestvalidator_id: type('string') }))
    .output(RequestValidatorSchema),
  deleteRestapisRestapiIdRequestvalidatorsRequestvalidatorId: oc
    .route({
      method: 'DELETE',
      path: '/restapis/{restapi_id}/requestvalidators/{requestvalidator_id}',
      description: 'Deletes a RequestValidator of a given RestApi.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(type({ restapi_id: type('string'), requestvalidator_id: type('string') })),
  patchRestapisRestapiIdRequestvalidatorsRequestvalidatorId: oc
    .route({
      method: 'PATCH',
      path: '/restapis/{restapi_id}/requestvalidators/{requestvalidator_id}',
      description: 'Updates a RequestValidator of a given RestApi.',
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        requestvalidator_id: type('string'),
        'patchOperations?': type(PatchOperationSchema)
          .array()
          .describe(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
      }),
    )
    .output(RequestValidatorSchema),
  getRestapisRestapiIdResourcesResourceId: oc
    .route({
      method: 'GET',
      path: '/restapis/{restapi_id}/resources/{resource_id}',
      description: 'Lists information about a resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        resource_id: type('string'),
        'embed?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
      }),
    )
    .output(ResourceSchema),
  deleteRestapisRestapiIdResourcesResourceId: oc
    .route({
      method: 'DELETE',
      path: '/restapis/{restapi_id}/resources/{resource_id}',
      description: 'Deletes a Resource resource.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(type({ restapi_id: type('string'), resource_id: type('string') })),
  patchRestapisRestapiIdResourcesResourceId: oc
    .route({
      method: 'PATCH',
      path: '/restapis/{restapi_id}/resources/{resource_id}',
      description: 'Changes information about a Resource resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        resource_id: type('string'),
        'patchOperations?': type(PatchOperationSchema)
          .array()
          .describe(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
      }),
    )
    .output(ResourceSchema),
  getRestapisRestapiId: oc
    .route({
      method: 'GET',
      path: '/restapis/{restapi_id}',
      description: 'Lists the RestApi resource in the collection.',
      successDescription: 'Success',
    })
    .input(type({ restapi_id: type('string') }))
    .output(RestApiSchema),
  putRestapisRestapiId: oc
    .route({
      method: 'PUT',
      path: '/restapis/{restapi_id}',
      description:
        'A feature of the API Gateway control service for updating an existing API with an input of external API definitions. The update can take the form of merging the supplied definition into the existing API or overwriting the existing API.',
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        'mode?': type("'merge' | 'overwrite'"),
        'failonwarnings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'parameters?': type({ '[string]': StringSchema }),
        body: type('string').describe(
          'The PUT request body containing external API definitions. Currently, only OpenAPI definition JSON/YAML files are supported. The maximum size of the API definition file is 6MB.',
        ),
      }),
    )
    .output(RestApiSchema),
  deleteRestapisRestapiId: oc
    .route({
      method: 'DELETE',
      path: '/restapis/{restapi_id}',
      description: 'Deletes the specified API.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(type({ restapi_id: type('string') })),
  patchRestapisRestapiId: oc
    .route({
      method: 'PATCH',
      path: '/restapis/{restapi_id}',
      description: 'Changes information about the specified API.',
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        'patchOperations?': type(PatchOperationSchema)
          .array()
          .describe(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
      }),
    )
    .output(RestApiSchema),
  getRestapisRestapiIdStagesStageName: oc
    .route({
      method: 'GET',
      path: '/restapis/{restapi_id}/stages/{stage_name}',
      description: 'Gets information about a Stage resource.',
      successDescription: 'Success',
    })
    .input(type({ restapi_id: type('string'), stage_name: type('string') }))
    .output(StageSchema),
  deleteRestapisRestapiIdStagesStageName: oc
    .route({
      method: 'DELETE',
      path: '/restapis/{restapi_id}/stages/{stage_name}',
      description: 'Deletes a Stage resource.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(type({ restapi_id: type('string'), stage_name: type('string') })),
  patchRestapisRestapiIdStagesStageName: oc
    .route({
      method: 'PATCH',
      path: '/restapis/{restapi_id}/stages/{stage_name}',
      description: 'Changes information about a Stage resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        stage_name: type('string'),
        'patchOperations?': type(PatchOperationSchema)
          .array()
          .describe(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
      }),
    )
    .output(StageSchema),
  getUsageplansUsageplanId: oc
    .route({
      method: 'GET',
      path: '/usageplans/{usageplanId}',
      description: 'Gets a usage plan of a given plan identifier.',
      successDescription: 'Success',
    })
    .input(type({ usageplanId: type('string') }))
    .output(UsagePlanSchema),
  deleteUsageplansUsageplanId: oc
    .route({
      method: 'DELETE',
      path: '/usageplans/{usageplanId}',
      description: 'Deletes a usage plan of a given plan Id.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(type({ usageplanId: type('string') })),
  patchUsageplansUsageplanId: oc
    .route({
      method: 'PATCH',
      path: '/usageplans/{usageplanId}',
      description: 'Updates a usage plan of a given plan Id.',
      successDescription: 'Success',
    })
    .input(
      type({
        usageplanId: type('string'),
        'patchOperations?': type(PatchOperationSchema)
          .array()
          .describe(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
      }),
    )
    .output(UsagePlanSchema),
  getUsageplansUsageplanIdKeysKeyId: oc
    .route({
      method: 'GET',
      path: '/usageplans/{usageplanId}/keys/{keyId}',
      description: 'Gets a usage plan key of a given key identifier.',
      successDescription: 'Success',
    })
    .input(type({ usageplanId: type('string'), keyId: type('string') }))
    .output(UsagePlanKeySchema),
  deleteUsageplansUsageplanIdKeysKeyId: oc
    .route({
      method: 'DELETE',
      path: '/usageplans/{usageplanId}/keys/{keyId}',
      description:
        'Deletes a usage plan key and remove the underlying API key from the associated usage plan.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(type({ usageplanId: type('string'), keyId: type('string') })),
  getVpclinksVpclinkId: oc
    .route({
      method: 'GET',
      path: '/vpclinks/{vpclink_id}',
      description: "Gets a specified VPC link under the caller's account in a region.",
      successDescription: 'Success',
    })
    .input(type({ vpclink_id: type('string') }))
    .output(VpcLinkSchema),
  deleteVpclinksVpclinkId: oc
    .route({
      method: 'DELETE',
      path: '/vpclinks/{vpclink_id}',
      description: 'Deletes an existing VpcLink of a specified identifier.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(type({ vpclink_id: type('string') })),
  patchVpclinksVpclinkId: oc
    .route({
      method: 'PATCH',
      path: '/vpclinks/{vpclink_id}',
      description: 'Updates an existing VpcLink of a specified identifier.',
      successDescription: 'Success',
    })
    .input(
      type({
        vpclink_id: type('string'),
        'patchOperations?': type(PatchOperationSchema)
          .array()
          .describe(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
      }),
    )
    .output(VpcLinkSchema),
  deleteRestapisRestapiIdStagesStageNameCacheAuthorizers: oc
    .route({
      method: 'DELETE',
      path: '/restapis/{restapi_id}/stages/{stage_name}/cache/authorizers',
      description: 'Flushes all authorizer cache entries on a stage.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(type({ restapi_id: type('string'), stage_name: type('string') })),
  deleteRestapisRestapiIdStagesStageNameCacheData: oc
    .route({
      method: 'DELETE',
      path: '/restapis/{restapi_id}/stages/{stage_name}/cache/data',
      description: "Flushes a stage's cache.",
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(type({ restapi_id: type('string'), stage_name: type('string') })),
  getClientcertificates: oc
    .route({
      method: 'GET',
      path: '/clientcertificates',
      description: 'Gets a collection of ClientCertificate resources.',
      successDescription: 'Success',
    })
    .input(
      type({
        'position?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ClientCertificatesSchema),
  postClientcertificates: oc
    .route({
      method: 'POST',
      path: '/clientcertificates',
      description: 'Generates a ClientCertificate resource.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        'description?': type('string').describe('The description of the ClientCertificate.'),
        'tags?': type({ '[string]': StringSchema }).describe(
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        ),
      }),
    )
    .output(ClientCertificateSchema),
  getAccount: oc
    .route({
      method: 'GET',
      path: '/account',
      description: 'Gets information about the current Account resource.',
      successDescription: 'Success',
    })
    .output(AccountSchema),
  patchAccount: oc
    .route({
      method: 'PATCH',
      path: '/account',
      description: 'Changes information about the current Account resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        'patchOperations?': type(PatchOperationSchema)
          .array()
          .describe(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
      }),
    )
    .output(AccountSchema),
  getRestapisRestapiIdStagesStageNameExportsExportType: oc
    .route({
      method: 'GET',
      path: '/restapis/{restapi_id}/stages/{stage_name}/exports/{export_type}',
      description: 'Exports a deployed version of a RestApi in a specified format.',
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        stage_name: type('string'),
        export_type: type('string'),
        'parameters?': type({ '[string]': StringSchema }),
      }),
    )
    .output(ExportResponseSchema),
  getRestapisRestapiIdGatewayresponses: oc
    .route({
      method: 'GET',
      path: '/restapis/{restapi_id}/gatewayresponses',
      description:
        'Gets the GatewayResponses collection on the given RestApi. If an API developer has not added any definitions for gateway responses, the result will be the API Gateway-generated default GatewayResponses collection for the supported response types.',
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        'position?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(GatewayResponsesSchema),
  getRestapisRestapiIdModelsModelNameDefaultTemplate: oc
    .route({
      method: 'GET',
      path: '/restapis/{restapi_id}/models/{model_name}/default_template',
      description:
        'Generates a sample mapping template that can be used to transform a payload into the structure of a model.',
      successDescription: 'Success',
    })
    .input(type({ restapi_id: type('string'), model_name: type('string') }))
    .output(TemplateSchema),
  getRestapisRestapiIdResources: oc
    .route({
      method: 'GET',
      path: '/restapis/{restapi_id}/resources',
      description: 'Lists information about a collection of Resource resources.',
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        'position?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'embed?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
      }),
    )
    .output(ResourcesSchema),
  getRestapisRestapiIdStagesStageNameSdksSdkType: oc
    .route({
      method: 'GET',
      path: '/restapis/{restapi_id}/stages/{stage_name}/sdks/{sdk_type}',
      description: 'Generates a client SDK for a RestApi and Stage.',
      successDescription: 'Success',
    })
    .input(
      type({
        restapi_id: type('string'),
        stage_name: type('string'),
        sdk_type: type('string'),
        'parameters?': type({ '[string]': StringSchema }),
      }),
    )
    .output(SdkResponseSchema),
  getSdktypesSdktypeId: oc
    .route({
      method: 'GET',
      path: '/sdktypes/{sdktype_id}',
      description: 'Gets an SDK type.',
      successDescription: 'Success',
    })
    .input(type({ sdktype_id: type('string') }))
    .output(SdkTypeSchema),
  getSdktypes: oc
    .route({
      method: 'GET',
      path: '/sdktypes',
      description: 'Gets SDK types',
      successDescription: 'Success',
    })
    .input(
      type({
        'position?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SdkTypesSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resource_arn}',
      description: 'Gets the Tags collection for a given resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        resource_arn: type('string'),
        'position?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(TagsSchema),
  putTagsResourceArn: oc
    .route({
      method: 'PUT',
      path: '/tags/{resource_arn}',
      description: 'Adds or updates a tag on a given resource.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        resource_arn: type('string'),
        tags: type({ '[string]': StringSchema }).describe(
          'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
        ),
      }),
    ),
  getUsageplansUsageplanIdUsageStartDateEndDate: oc
    .route({
      method: 'GET',
      path: '/usageplans/{usageplanId}/usage#startDate&endDate',
      description: 'Gets the usage data of a usage plan in a specified time interval.',
      successDescription: 'Success',
    })
    .input(
      type({
        usageplanId: type('string'),
        'keyId?': type('string'),
        startDate: type('string'),
        endDate: type('string'),
        'position?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(UsageSchema),
  postApikeysModeImportFormat: oc
    .route({
      method: 'POST',
      path: '/apikeys#mode=import&format',
      description: 'Import API keys from an external source, such as a CSV-formatted file.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        format: type("'csv'"),
        'failonwarnings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        mode: type("'import'"),
        body: type('string').describe(
          'The payload of the POST request to import API keys. For the payload format, see API Key File Format.',
        ),
      }),
    )
    .output(ApiKeyIdsSchema),
  postRestapisModeImport: oc
    .route({
      method: 'POST',
      path: '/restapis#mode=import',
      description:
        'A feature of the API Gateway control service for creating a new API from an external API definition file.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      type({
        'failonwarnings?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'parameters?': type({ '[string]': StringSchema }),
        mode: type("'import'"),
        body: type('string').describe(
          'The POST request body containing external API definitions. Currently, only OpenAPI definition JSON/YAML files are supported. The maximum size of the API definition file is 6MB.',
        ),
      }),
    )
    .output(RestApiSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resource_arn}#tagKeys',
      description: 'Removes a tag from a given resource.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        resource_arn: type('string'),
        tagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
      }),
    ),
  patchUsageplansUsageplanIdKeysKeyIdUsage: oc
    .route({
      method: 'PATCH',
      path: '/usageplans/{usageplanId}/keys/{keyId}/usage',
      description:
        'Grants a temporary extension to the remaining quota of a usage plan associated with a specified API key.',
      successDescription: 'Success',
    })
    .input(
      type({
        usageplanId: type('string'),
        keyId: type('string'),
        'patchOperations?': type(PatchOperationSchema)
          .array()
          .describe(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
      }),
    )
    .output(UsageSchema),
}
