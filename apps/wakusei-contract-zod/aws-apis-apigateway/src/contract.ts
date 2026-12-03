import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        position: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        customerId: z.string().exactOptional(),
        includeValues: z.stringbool().exactOptional(),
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
      z.object({
        name: z.string().meta({ description: 'The name of the ApiKey.' }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'The description of the ApiKey.' })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({ description: 'Specifies whether the ApiKey can be used by callers.' })
          .exactOptional(),
        generateDistinctId: z
          .boolean()
          .meta({
            description:
              'Specifies whether (<code>true</code>) or not (<code>false</code>) the key identifier is distinct from the created API key value. This parameter is deprecated and should not be used.',
          })
          .exactOptional(),
        value: z
          .string()
          .meta({ description: 'Specifies a value of the API key.' })
          .exactOptional(),
        stageKeys: z
          .array(StageKeySchema)
          .meta({
            description:
              'DEPRECATED FOR USAGE PLANS - Specifies stages associated with the API key.',
          })
          .exactOptional(),
        customerId: z
          .string()
          .meta({
            description:
              'An AWS Marketplace customer identifier , when integrating with the AWS SaaS Marketplace.',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
          })
          .exactOptional(),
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
      z.object({
        restapi_id: z.string(),
        position: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        restapi_id: z.string(),
        name: z.string().meta({ description: 'The name of the authorizer.' }),
        type: z
          .enum(['TOKEN', 'REQUEST', 'COGNITO_USER_POOLS'])
          .meta({
            description:
              'The authorizer type. Valid values are <code>TOKEN</code> for a Lambda function using a single authorization token submitted in a custom header, <code>REQUEST</code> for a Lambda function using incoming request parameters, and <code>COGNITO_USER_POOLS</code> for using an Amazon Cognito user pool.',
          }),
        providerARNs: z
          .array(ProviderARNSchema)
          .meta({
            description:
              'A list of the Amazon Cognito user pool ARNs for the <code>COGNITO_USER_POOLS</code> authorizer. Each element is of this format: <code>arn:aws:cognito-idp:{region}:{account_id}:userpool/{user_pool_id}</code>. For a <code>TOKEN</code> or <code>REQUEST</code> authorizer, this is not defined. ',
          })
          .exactOptional(),
        authType: z
          .string()
          .meta({
            description:
              'Optional customer-defined field, used in OpenAPI imports and exports without functional impact.',
          })
          .exactOptional(),
        authorizerUri: z
          .string()
          .meta({
            description:
              "Specifies the authorizer's Uniform Resource Identifier (URI). For <code>TOKEN</code> or <code>REQUEST</code> authorizers, this must be a well-formed Lambda function URI, for example, <code>arn:aws:apigateway:us-west-2:lambda:path/2015-03-31/functions/arn:aws:lambda:us-west-2:{account_id}:function:{lambda_function_name}/invocations</code>. In general, the URI has this form <code>arn:aws:apigateway:{region}:lambda:path/{service_api}</code>, where <code>{region}</code> is the same as the region hosting the Lambda function, <code>path</code> indicates that the remaining substring in the URI should be treated as the path to the resource, including the initial <code>/</code>. For Lambda functions, this is usually of the form <code>/2015-03-31/functions/[FunctionARN]/invocations</code>.",
          })
          .exactOptional(),
        authorizerCredentials: z
          .string()
          .meta({
            description:
              "Specifies the required credentials as an IAM role for API Gateway to invoke the authorizer. To specify an IAM role for API Gateway to assume, use the role's Amazon Resource Name (ARN). To use resource-based permissions on the Lambda function, specify null.",
          })
          .exactOptional(),
        identitySource: z
          .string()
          .meta({
            description:
              'The identity source for which authorization is requested. For a <code>TOKEN</code> or <code>COGNITO_USER_POOLS</code> authorizer, this is required and specifies the request header mapping expression for the custom header holding the authorization token submitted by the client. For example, if the token header name is <code>Auth</code>, the header mapping expression is <code>method.request.header.Auth</code>. For the <code>REQUEST</code> authorizer, this is required when authorization caching is enabled. The value is a comma-separated string of one or more mapping expressions of the specified request parameters. For example, if an <code>Auth</code> header, a <code>Name</code> query string parameter are defined as identity sources, this value is <code>method.request.header.Auth, method.request.querystring.Name</code>. These parameters will be used to derive the authorization caching key and to perform runtime validation of the <code>REQUEST</code> authorizer by verifying all of the identity-related request parameters are present, not null and non-empty. Only when this is true does the authorizer invoke the authorizer Lambda function, otherwise, it returns a 401 Unauthorized response without calling the Lambda function. The valid value is a string of comma-separated mapping expressions of the specified request parameters. When the authorization caching is not enabled, this property is optional.',
          })
          .exactOptional(),
        identityValidationExpression: z
          .string()
          .meta({
            description:
              "A validation expression for the incoming identity token. For <code>TOKEN</code> authorizers, this value is a regular expression. For <code>COGNITO_USER_POOLS</code> authorizers, API Gateway will match the <code>aud</code> field of the incoming token from the client against the specified regular expression. It will invoke the authorizer's Lambda function when there is a match. Otherwise, it will return a 401 Unauthorized response without calling the Lambda function. The validation expression does not apply to the <code>REQUEST</code> authorizer.",
          })
          .exactOptional(),
        authorizerResultTtlInSeconds: z
          .int()
          .meta({
            description:
              'The TTL in seconds of cached authorizer results. If it equals 0, authorization caching is disabled. If it is greater than 0, API Gateway will cache authorizer responses. If this field is not set, the default value is 300. The maximum value is 3600, or 1 hour.',
          })
          .exactOptional(),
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
      z.object({
        domain_name: z.string(),
        position: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        domain_name: z.string(),
        basePath: z
          .string()
          .meta({
            description:
              "The base path name that callers of the API must provide as part of the URL after the domain name. This value must be unique for all of the mappings across a single API. Specify '(none)' if you do not want callers to specify a base path name after the domain name.",
          })
          .exactOptional(),
        restApiId: z
          .string()
          .meta({ description: 'The string identifier of the associated RestApi.' }),
        stage: z
          .string()
          .meta({
            description:
              "The name of the API's stage that you want to use for this mapping. Specify '(none)' if you want callers to explicitly specify the stage name after any base path name.",
          })
          .exactOptional(),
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
      z.object({
        restapi_id: z.string(),
        position: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        restapi_id: z.string(),
        stageName: z
          .string()
          .meta({
            description: 'The name of the Stage resource for the Deployment resource to create.',
          })
          .exactOptional(),
        stageDescription: z
          .string()
          .meta({
            description:
              'The description of the Stage resource for the Deployment resource to create.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'The description for the Deployment resource to create.' })
          .exactOptional(),
        cacheClusterEnabled: z
          .boolean()
          .meta({
            description: 'Enables a cache cluster for the Stage resource specified in the input.',
          })
          .exactOptional(),
        cacheClusterSize: z
          .enum(['0.5', '1.6', '6.1', '13.5', '28.4', '58.2', '118', '237'])
          .meta({ description: 'Returns the size of the CacheCluster.' })
          .exactOptional(),
        variables: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'A map that defines the stage variables for the Stage resource that is associated with the new deployment. Variable names can have alphanumeric and underscore characters, and the values must match <code>[A-Za-z0-9-._~:/?#&amp;=,]+</code>.',
          })
          .exactOptional(),
        canarySettings: z
          .object({
            percentTraffic: z
              .intersection(
                DoubleSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The percentage (0.0-100.0) of traffic routed to the canary deployment.',
                  }),
              )
              .exactOptional(),
            stageVariableOverrides: z
              .intersection(
                MapOfStringToStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A stage variable overrides used for the canary release deployment. They can override existing stage variables or add new stage variables for the canary release deployment. These stage variables are represented as a string-to-string map between stage variable names and their values.',
                  }),
              )
              .exactOptional(),
            useStageCache: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A Boolean flag to indicate whether the canary release deployment uses the stage cache or not.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The input configuration for a canary deployment.' })
          .exactOptional(),
        tracingEnabled: z
          .boolean()
          .meta({
            description: 'Specifies whether active tracing with X-ray is enabled for the Stage.',
          })
          .exactOptional(),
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
      z.object({
        restapi_id: z.string(),
        type: z
          .enum([
            'API',
            'AUTHORIZER',
            'MODEL',
            'RESOURCE',
            'METHOD',
            'PATH_PARAMETER',
            'QUERY_PARAMETER',
            'REQUEST_HEADER',
            'REQUEST_BODY',
            'RESPONSE',
            'RESPONSE_HEADER',
            'RESPONSE_BODY',
          ])
          .exactOptional(),
        name: z.string().exactOptional(),
        path: z.string().exactOptional(),
        position: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        locationStatus: z.enum(['DOCUMENTED', 'UNDOCUMENTED']).exactOptional(),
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
      z.object({
        restapi_id: z.string(),
        location: z
          .object({
            type: z
              .intersection(
                DocumentationPartTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The type of API entity to which the documentation content applies. Valid values are <code>API</code>, <code>AUTHORIZER</code>, <code>MODEL</code>, <code>RESOURCE</code>, <code>METHOD</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code>, <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. Content inheritance does not apply to any entity of the <code>API</code>, <code>AUTHORIZER</code>, <code>METHOD</code>, <code>MODEL</code>, <code>REQUEST_BODY</code>, or <code>RESOURCE</code> type.',
                  }),
              )
              .exactOptional(),
            path: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The URL path of the target. It is a valid field for the API entity types of <code>RESOURCE</code>, <code>METHOD</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code>, <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. The default value is <code>/</code> for the root resource. When an applicable child entity inherits the content of another entity of the same type with more general specifications of the other <code>location</code> attributes, the child entity's <code>path</code> attribute must match that of the parent entity as a prefix.",
                  }),
              )
              .exactOptional(),
            method: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The HTTP verb of a method. It is a valid field for the API entity types of <code>METHOD</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code>, <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. The default value is <code>*</code> for any method. When an applicable child entity inherits the content of an entity of the same type with more general specifications of the other <code>location</code> attributes, the child entity's <code>method</code> attribute must match that of the parent entity exactly.",
                  }),
              )
              .exactOptional(),
            statusCode: z
              .intersection(
                DocumentationPartLocationStatusCodeSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The HTTP status code of a response. It is a valid field for the API entity types of <code>RESPONSE</code>, <code>RESPONSE_HEADER</code>, and <code>RESPONSE_BODY</code>. The default value is <code>*</code> for any status code. When an applicable child entity inherits the content of an entity of the same type with more general specifications of the other <code>location</code> attributes, the child entity's <code>statusCode</code> attribute must match that of the parent entity exactly.",
                  }),
              )
              .exactOptional(),
            name: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the targeted API entity. It is a valid and required field for the API entity types of <code>AUTHORIZER</code>, <code>MODEL</code>, <code>PATH_PARAMETER</code>, <code>QUERY_PARAMETER</code>, <code>REQUEST_HEADER</code>, <code>REQUEST_BODY</code> and <code>RESPONSE_HEADER</code>. It is an invalid field for any other entity type.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Specifies the target API entity to which the documentation applies.',
          }),
        properties: z
          .string()
          .meta({
            description:
              'The new documentation content map of the targeted API entity. Enclosed key-value pairs are API-specific, but only OpenAPI-compliant key-value pairs can be exported and, hence, published.',
          }),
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
      z.object({
        restapi_id: z.string(),
        mode: z.enum(['merge', 'overwrite']).exactOptional(),
        failonwarnings: z.stringbool().exactOptional(),
        body: z
          .string()
          .meta({
            description:
              'Raw byte array representing the to-be-imported documentation parts. To import from an OpenAPI file, this is a JSON object.',
          }),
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
      z.object({
        restapi_id: z.string(),
        position: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        restapi_id: z.string(),
        documentationVersion: z
          .string()
          .meta({ description: 'The version identifier of the new snapshot.' }),
        stageName: z
          .string()
          .meta({
            description: 'The stage name to be associated with the new documentation snapshot.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description about the new documentation snapshot.' })
          .exactOptional(),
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
      z.object({
        position: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        domainName: z.string().meta({ description: 'The name of the DomainName resource.' }),
        certificateName: z
          .string()
          .meta({
            description:
              'The user-friendly name of the certificate that will be used by edge-optimized endpoint for this domain name.',
          })
          .exactOptional(),
        certificateBody: z
          .string()
          .meta({
            description:
              '[Deprecated] The body of the server certificate that will be used by edge-optimized endpoint for this domain name provided by your certificate authority.',
          })
          .exactOptional(),
        certificatePrivateKey: z
          .string()
          .meta({
            description:
              "[Deprecated] Your edge-optimized endpoint's domain name certificate's private key.",
          })
          .exactOptional(),
        certificateChain: z
          .string()
          .meta({
            description:
              '[Deprecated] The intermediate certificates and optionally the root certificate, one after the other without any blank lines, used by an edge-optimized endpoint for this domain name. If you include the root certificate, your certificate chain must start with intermediate certificates and end with the root certificate. Use the intermediate certificates that were provided by your certificate authority. Do not include any intermediaries that are not in the chain of trust path.',
          })
          .exactOptional(),
        certificateArn: z
          .string()
          .meta({
            description:
              'The reference to an AWS-managed certificate that will be used by edge-optimized endpoint for this domain name. AWS Certificate Manager is the only supported source.',
          })
          .exactOptional(),
        regionalCertificateName: z
          .string()
          .meta({
            description:
              'The user-friendly name of the certificate that will be used by regional endpoint for this domain name.',
          })
          .exactOptional(),
        regionalCertificateArn: z
          .string()
          .meta({
            description:
              'The reference to an AWS-managed certificate that will be used by regional endpoint for this domain name. AWS Certificate Manager is the only supported source.',
          })
          .exactOptional(),
        endpointConfiguration: z
          .object({
            types: z
              .intersection(
                ListOfEndpointTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of endpoint types of an API (RestApi) or its custom domain name (DomainName). For an edge-optimized API and its custom domain name, the endpoint type is <code>"EDGE"</code>. For a regional API and its custom domain name, the endpoint type is <code>REGIONAL</code>. For a private API, the endpoint type is <code>PRIVATE</code>.',
                  }),
              )
              .exactOptional(),
            vpcEndpointIds: z
              .intersection(
                ListOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of VpcEndpointIds of an API (RestApi) against which to create Route53 ALIASes. It is only supported for <code>PRIVATE</code> endpoint type.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The endpoint configuration to indicate the types of endpoints an API (RestApi) or its custom domain name (DomainName) has. ',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
          })
          .exactOptional(),
        securityPolicy: z
          .enum(['TLS_1_0', 'TLS_1_2'])
          .meta({
            description:
              'The Transport Layer Security (TLS) version + cipher suite for this DomainName. The valid values are <code>TLS_1_0</code> and <code>TLS_1_2</code>.',
          })
          .exactOptional(),
        mutualTlsAuthentication: z
          .object({
            truststoreUri: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An Amazon S3 URL that specifies the truststore for mutual TLS authentication, for example <code>s3://bucket-name/key-name</code>. The truststore can contain certificates from public or private certificate authorities. To update the truststore, upload a new version to S3, and then update your custom domain name to use the new version. To update the truststore, you must have permissions to access the S3 object.',
                  }),
              )
              .exactOptional(),
            truststoreVersion: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The version of the S3 object that contains your truststore. To specify a version, you must have versioning enabled for the S3 bucket',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The mutual TLS authentication configuration for a custom domain name. If specified, API Gateway performs two-way authentication between the client and the server. Clients must present a trusted certificate to access your API.',
          })
          .exactOptional(),
        ownershipVerificationCertificateArn: z
          .string()
          .meta({
            description:
              'The ARN of the public certificate issued by ACM to validate ownership of your custom domain. Only required when configuring mutual TLS and using an ACM imported or private CA certificate ARN as the regionalCertificateArn.',
          })
          .exactOptional(),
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
      z.object({
        restapi_id: z.string(),
        position: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        restapi_id: z.string(),
        name: z.string().meta({ description: 'The name of the model. Must be alphanumeric.' }),
        description: z
          .string()
          .meta({ description: 'The description of the model.' })
          .exactOptional(),
        schema: z
          .string()
          .meta({
            description:
              'The schema for the model. For <code>application/json</code> models, this should be JSON schema draft 4 model.',
          })
          .exactOptional(),
        contentType: z.string().meta({ description: 'The content-type for the model.' }),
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
      z.object({
        restapi_id: z.string(),
        position: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        restapi_id: z.string(),
        name: z
          .string()
          .meta({ description: 'The name of the to-be-created RequestValidator.' })
          .exactOptional(),
        validateRequestBody: z
          .boolean()
          .meta({
            description:
              'A Boolean flag to indicate whether to validate request body according to the configured model schema for the method (<code>true</code>) or not (<code>false</code>).',
          })
          .exactOptional(),
        validateRequestParameters: z
          .boolean()
          .meta({
            description:
              'A Boolean flag to indicate whether to validate request parameters, <code>true</code>, or not <code>false</code>.',
          })
          .exactOptional(),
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
      z.object({
        restapi_id: z.string(),
        parent_id: z.string(),
        pathPart: z.string().meta({ description: 'The last path segment for this resource.' }),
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
      z.object({
        position: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        name: z.string().meta({ description: 'The name of the RestApi.' }),
        description: z
          .string()
          .meta({ description: 'The description of the RestApi.' })
          .exactOptional(),
        version: z
          .string()
          .meta({ description: 'A version identifier for the API.' })
          .exactOptional(),
        cloneFrom: z
          .string()
          .meta({ description: 'The ID of the RestApi that you want to clone from.' })
          .exactOptional(),
        binaryMediaTypes: z
          .array(StringSchema)
          .meta({
            description:
              'The list of binary media types supported by the RestApi. By default, the RestApi supports only UTF-8-encoded text payloads.',
          })
          .exactOptional(),
        minimumCompressionSize: z
          .int()
          .meta({
            description:
              'A nullable integer that is used to enable compression (with non-negative between 0 and 10485760 (10M) bytes, inclusive) or disable compression (with a null value) on an API. When compression is enabled, compression or decompression is not applied on the payload if the payload size is smaller than this value. Setting it to zero allows compression for any payload size.',
          })
          .exactOptional(),
        apiKeySource: z
          .enum(['HEADER', 'AUTHORIZER'])
          .meta({
            description:
              'The source of the API key for metering requests according to a usage plan. Valid values are: &gt;<code>HEADER</code> to read the API key from the <code>X-API-Key</code> header of a request. <code>AUTHORIZER</code> to read the API key from the <code>UsageIdentifierKey</code> from a custom authorizer.',
          })
          .exactOptional(),
        endpointConfiguration: z
          .object({
            types: z
              .intersection(
                ListOfEndpointTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of endpoint types of an API (RestApi) or its custom domain name (DomainName). For an edge-optimized API and its custom domain name, the endpoint type is <code>"EDGE"</code>. For a regional API and its custom domain name, the endpoint type is <code>REGIONAL</code>. For a private API, the endpoint type is <code>PRIVATE</code>.',
                  }),
              )
              .exactOptional(),
            vpcEndpointIds: z
              .intersection(
                ListOfStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of VpcEndpointIds of an API (RestApi) against which to create Route53 ALIASes. It is only supported for <code>PRIVATE</code> endpoint type.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The endpoint configuration to indicate the types of endpoints an API (RestApi) or its custom domain name (DomainName) has. ',
          })
          .exactOptional(),
        policy: z
          .string()
          .meta({
            description:
              'A stringified JSON policy document that applies to this RestApi regardless of the caller and Method configuration.',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
          })
          .exactOptional(),
        disableExecuteApiEndpoint: z
          .boolean()
          .meta({
            description:
              'Specifies whether clients can invoke your API by using the default <code>execute-api</code> endpoint. By default, clients can invoke your API with the default <code>https://{api_id}.execute-api.{region}.amazonaws.com</code> endpoint. To require that clients use a custom domain name to invoke your API, disable the default endpoint',
          })
          .exactOptional(),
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
    .input(z.object({ restapi_id: z.string(), deploymentId: z.string().exactOptional() }))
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
      z.object({
        restapi_id: z.string(),
        stageName: z
          .string()
          .meta({
            description:
              'The name for the Stage resource. Stage names can only contain alphanumeric characters, hyphens, and underscores. Maximum length is 128 characters.',
          }),
        deploymentId: z
          .string()
          .meta({
            description: 'The identifier of the Deployment resource for the Stage resource.',
          }),
        description: z
          .string()
          .meta({ description: 'The description of the Stage resource.' })
          .exactOptional(),
        cacheClusterEnabled: z
          .boolean()
          .meta({ description: 'Whether cache clustering is enabled for the stage.' })
          .exactOptional(),
        cacheClusterSize: z
          .enum(['0.5', '1.6', '6.1', '13.5', '28.4', '58.2', '118', '237'])
          .meta({ description: 'Returns the size of the CacheCluster.' })
          .exactOptional(),
        variables: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'A map that defines the stage variables for the new Stage resource. Variable names can have alphanumeric and underscore characters, and the values must match <code>[A-Za-z0-9-._~:/?#&amp;=,]+</code>.',
          })
          .exactOptional(),
        documentationVersion: z
          .string()
          .meta({ description: 'The version of the associated API documentation.' })
          .exactOptional(),
        canarySettings: z
          .object({
            percentTraffic: z
              .intersection(
                DoubleSchema,
                z
                  .any()
                  .meta({
                    description: 'The percent (0-100) of traffic diverted to a canary deployment.',
                  }),
              )
              .exactOptional(),
            deploymentId: z
              .intersection(
                StringSchema,
                z.any().meta({ description: 'The ID of the canary deployment.' }),
              )
              .exactOptional(),
            stageVariableOverrides: z
              .intersection(
                MapOfStringToStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Stage variables overridden for a canary release deployment, including new stage variables introduced in the canary. These stage variables are represented as a string-to-string map between stage variable names and their values.',
                  }),
              )
              .exactOptional(),
            useStageCache: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A Boolean flag to indicate whether the canary deployment uses the stage cache or not.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configuration settings of a canary deployment.' })
          .exactOptional(),
        tracingEnabled: z
          .boolean()
          .meta({
            description: 'Specifies whether active tracing with X-ray is enabled for the Stage.',
          })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
          })
          .exactOptional(),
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
      z.object({
        position: z.string().exactOptional(),
        keyId: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        name: z.string().meta({ description: 'The name of the usage plan.' }),
        description: z
          .string()
          .meta({ description: 'The description of the usage plan.' })
          .exactOptional(),
        apiStages: z
          .array(ApiStageSchema)
          .meta({ description: 'The associated API stages of the usage plan.' })
          .exactOptional(),
        throttle: z
          .object({
            burstLimit: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The API target request burst rate limit. This allows more requests through for a period of time than the target rate limit.',
                  }),
              )
              .exactOptional(),
            rateLimit: z
              .intersection(
                DoubleSchema,
                z.any().meta({ description: 'The API target request rate limit.' }),
              )
              .exactOptional(),
          })
          .meta({ description: ' The API request rate limits.' })
          .exactOptional(),
        quota: z
          .object({
            limit: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The target maximum number of requests that can be made in a given time period.',
                  }),
              )
              .exactOptional(),
            offset: z
              .intersection(
                IntegerSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The number of requests subtracted from the given limit in the initial time period.',
                  }),
              )
              .exactOptional(),
            period: z
              .intersection(
                QuotaPeriodTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The time period in which the limit applies. Valid values are "DAY", "WEEK" or "MONTH".',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Quotas configured for a usage plan.' })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
          })
          .exactOptional(),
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
      z.object({
        usageplanId: z.string(),
        position: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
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
      z.object({
        usageplanId: z.string(),
        keyId: z
          .string()
          .meta({ description: 'The identifier of a UsagePlanKey resource for a plan customer.' }),
        keyType: z
          .string()
          .meta({ description: 'The type of a UsagePlanKey resource for a plan customer.' }),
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
      z.object({
        position: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        name: z.string().meta({ description: 'The name used to label and identify the VPC link.' }),
        description: z
          .string()
          .meta({ description: 'The description of the VPC link.' })
          .exactOptional(),
        targetArns: z
          .array(StringSchema)
          .meta({
            description:
              'The ARN of the network load balancer of the VPC targeted by the VPC link. The network load balancer must be owned by the same AWS account of the API owner.',
          }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
          })
          .exactOptional(),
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
    .input(z.object({ api_Key: z.string(), includeValue: z.stringbool().exactOptional() }))
    .output(ApiKeySchema),
  deleteApikeysApiKey: oc
    .route({
      method: 'DELETE',
      path: '/apikeys/{api_Key}',
      description: 'Deletes the ApiKey resource.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(z.object({ api_Key: z.string() })),
  patchApikeysApiKey: oc
    .route({
      method: 'PATCH',
      path: '/apikeys/{api_Key}',
      description: 'Changes information about an ApiKey resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        api_Key: z.string(),
        patchOperations: z
          .array(PatchOperationSchema)
          .meta({
            description:
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          })
          .exactOptional(),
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
    .input(z.object({ restapi_id: z.string(), authorizer_id: z.string() }))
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
      z.object({
        restapi_id: z.string(),
        authorizer_id: z.string(),
        headers: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'A key-value map of headers to simulate an incoming invocation request. This is where the incoming authorization token, or identity source, should be specified.',
          })
          .exactOptional(),
        multiValueHeaders: z
          .record(z.string(), ListOfStringSchema)
          .meta({
            description:
              'The headers as a map from string to list of values to simulate an incoming invocation request. This is where the incoming authorization token, or identity source, may be specified.',
          })
          .exactOptional(),
        pathWithQueryString: z
          .string()
          .meta({
            description:
              'The URI path, including query string, of the simulated invocation request. Use this to specify path parameters and query string parameters.',
          })
          .exactOptional(),
        body: z
          .string()
          .meta({ description: 'The simulated request body of an incoming invocation request.' })
          .exactOptional(),
        stageVariables: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'A key-value map of stage variables to simulate an invocation on a deployed Stage.',
          })
          .exactOptional(),
        additionalContext: z
          .record(z.string(), StringSchema)
          .meta({ description: 'A key-value map of additional context variables.' })
          .exactOptional(),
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
    .input(z.object({ restapi_id: z.string(), authorizer_id: z.string() })),
  patchRestapisRestapiIdAuthorizersAuthorizerId: oc
    .route({
      method: 'PATCH',
      path: '/restapis/{restapi_id}/authorizers/{authorizer_id}',
      description: 'Updates an existing Authorizer resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        restapi_id: z.string(),
        authorizer_id: z.string(),
        patchOperations: z
          .array(PatchOperationSchema)
          .meta({
            description:
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          })
          .exactOptional(),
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
    .input(z.object({ domain_name: z.string(), base_path: z.string() }))
    .output(BasePathMappingSchema),
  deleteDomainnamesDomainNameBasepathmappingsBasePath: oc
    .route({
      method: 'DELETE',
      path: '/domainnames/{domain_name}/basepathmappings/{base_path}',
      description: 'Deletes the BasePathMapping resource.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(z.object({ domain_name: z.string(), base_path: z.string() })),
  patchDomainnamesDomainNameBasepathmappingsBasePath: oc
    .route({
      method: 'PATCH',
      path: '/domainnames/{domain_name}/basepathmappings/{base_path}',
      description: 'Changes information about the BasePathMapping resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        domain_name: z.string(),
        base_path: z.string(),
        patchOperations: z
          .array(PatchOperationSchema)
          .meta({
            description:
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          })
          .exactOptional(),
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
    .input(z.object({ clientcertificate_id: z.string() }))
    .output(ClientCertificateSchema),
  deleteClientcertificatesClientcertificateId: oc
    .route({
      method: 'DELETE',
      path: '/clientcertificates/{clientcertificate_id}',
      description: 'Deletes the ClientCertificate resource.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(z.object({ clientcertificate_id: z.string() })),
  patchClientcertificatesClientcertificateId: oc
    .route({
      method: 'PATCH',
      path: '/clientcertificates/{clientcertificate_id}',
      description: 'Changes information about an ClientCertificate resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        clientcertificate_id: z.string(),
        patchOperations: z
          .array(PatchOperationSchema)
          .meta({
            description:
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          })
          .exactOptional(),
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
      z.object({
        restapi_id: z.string(),
        deployment_id: z.string(),
        embed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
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
    .input(z.object({ restapi_id: z.string(), deployment_id: z.string() })),
  patchRestapisRestapiIdDeploymentsDeploymentId: oc
    .route({
      method: 'PATCH',
      path: '/restapis/{restapi_id}/deployments/{deployment_id}',
      description: 'Changes information about a Deployment resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        restapi_id: z.string(),
        deployment_id: z.string(),
        patchOperations: z
          .array(PatchOperationSchema)
          .meta({
            description:
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          })
          .exactOptional(),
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
    .input(z.object({ restapi_id: z.string(), part_id: z.string() }))
    .output(DocumentationPartSchema),
  deleteRestapisRestapiIdDocumentationPartsPartId: oc
    .route({
      method: 'DELETE',
      path: '/restapis/{restapi_id}/documentation/parts/{part_id}',
      description: 'Deletes a documentation part',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(z.object({ restapi_id: z.string(), part_id: z.string() })),
  patchRestapisRestapiIdDocumentationPartsPartId: oc
    .route({
      method: 'PATCH',
      path: '/restapis/{restapi_id}/documentation/parts/{part_id}',
      description: 'Updates a documentation part.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        restapi_id: z.string(),
        part_id: z.string(),
        patchOperations: z
          .array(PatchOperationSchema)
          .meta({
            description:
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          })
          .exactOptional(),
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
    .input(z.object({ restapi_id: z.string(), doc_version: z.string() }))
    .output(DocumentationVersionSchema),
  deleteRestapisRestapiIdDocumentationVersionsDocVersion: oc
    .route({
      method: 'DELETE',
      path: '/restapis/{restapi_id}/documentation/versions/{doc_version}',
      description: 'Deletes a documentation version.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(z.object({ restapi_id: z.string(), doc_version: z.string() })),
  patchRestapisRestapiIdDocumentationVersionsDocVersion: oc
    .route({
      method: 'PATCH',
      path: '/restapis/{restapi_id}/documentation/versions/{doc_version}',
      description: 'Updates a documentation version.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        restapi_id: z.string(),
        doc_version: z.string(),
        patchOperations: z
          .array(PatchOperationSchema)
          .meta({
            description:
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          })
          .exactOptional(),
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
    .input(z.object({ domain_name: z.string() }))
    .output(DomainNameSchema),
  deleteDomainnamesDomainName: oc
    .route({
      method: 'DELETE',
      path: '/domainnames/{domain_name}',
      description: 'Deletes the DomainName resource.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(z.object({ domain_name: z.string() })),
  patchDomainnamesDomainName: oc
    .route({
      method: 'PATCH',
      path: '/domainnames/{domain_name}',
      description: 'Changes information about the DomainName resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        domain_name: z.string(),
        patchOperations: z
          .array(PatchOperationSchema)
          .meta({
            description:
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          })
          .exactOptional(),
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
      z.object({
        restapi_id: z.string(),
        response_type: z.enum([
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
        ]),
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
      z.object({
        restapi_id: z.string(),
        response_type: z.enum([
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
        ]),
        statusCode: z
          .string()
          .regex(/[1-5]\d\d/)
          .meta({ description: 'The status code.' })
          .exactOptional(),
        responseParameters: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'Response parameters (paths, query strings and headers) of the GatewayResponse as a string-to-string map of key-value pairs.',
          })
          .exactOptional(),
        responseTemplates: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'Response templates of the GatewayResponse as a string-to-string map of key-value pairs.',
          })
          .exactOptional(),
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
      z.object({
        restapi_id: z.string(),
        response_type: z.enum([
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
        ]),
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
      z.object({
        restapi_id: z.string(),
        response_type: z.enum([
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
        ]),
        patchOperations: z
          .array(PatchOperationSchema)
          .meta({
            description:
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          })
          .exactOptional(),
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
    .input(z.object({ restapi_id: z.string(), resource_id: z.string(), http_method: z.string() }))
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
      z.object({
        restapi_id: z.string(),
        resource_id: z.string(),
        http_method: z.string(),
        type: z
          .enum(['HTTP', 'AWS', 'MOCK', 'HTTP_PROXY', 'AWS_PROXY'])
          .meta({
            description:
              'The integration type. The valid value is <code>HTTP</code> for integrating an API method with an HTTP backend; <code>AWS</code> with any AWS service endpoints; <code>MOCK</code> for testing without actually invoking the backend; <code>HTTP_PROXY</code> for integrating with the HTTP proxy integration; <code>AWS_PROXY</code> for integrating with the Lambda proxy integration. ',
          }),
        httpMethod: z
          .string()
          .meta({ description: 'The HTTP method for the integration.' })
          .exactOptional(),
        uri: z
          .string()
          .meta({
            description:
              'Specifies Uniform Resource Identifier (URI) of the integration endpoint. For HTTP or <code>HTTP_PROXY</code> integrations, the URI must be a fully formed, encoded HTTP(S) URL according to the RFC-3986 specification, for either standard integration, where <code>connectionType</code> is not <code>VPC_LINK</code>, or private integration, where <code>connectionType</code> is <code>VPC_LINK</code>. For a private HTTP integration, the URI is not used for routing. For <code>AWS</code> or <code>AWS_PROXY</code> integrations, the URI is of the form <code>arn:aws:apigateway:{region}:{subdomain.service|service}:path|action/{service_api</code>}. Here, {Region} is the API Gateway region (e.g., us-east-1); {service} is the name of the integrated Amazon Web Services service (e.g., s3); and {subdomain} is a designated subdomain supported by certain Amazon Web Services service for fast host-name lookup. action can be used for an Amazon Web Services service action-based API, using an Action={name}&amp;{p1}={v1}&amp;p2={v2}... query string. The ensuing {service_api} refers to a supported action {name} plus any required input parameters. Alternatively, path can be used for an Amazon Web Services service path-based API. The ensuing service_api refers to the path to an Amazon Web Services service resource, including the region of the integrated Amazon Web Services service, if applicable. For example, for integration with the S3 API of <code>GetObject</code>, the <code>uri</code> can be either <code>arn:aws:apigateway:us-west-2:s3:action/GetObject&amp;Bucket={bucket}&amp;Key={key}</code> or <code>arn:aws:apigateway:us-west-2:s3:path/{bucket}/{key}</code>.',
          })
          .exactOptional(),
        connectionType: z
          .enum(['INTERNET', 'VPC_LINK'])
          .meta({
            description:
              'The type of the network connection to the integration endpoint. The valid value is <code>INTERNET</code> for connections through the public routable internet or <code>VPC_LINK</code> for private connections between API Gateway and a network load balancer in a VPC. The default value is <code>INTERNET</code>.',
          })
          .exactOptional(),
        connectionId: z
          .string()
          .meta({
            description:
              'The ID of the VpcLink used for the integration. Specify this value only if you specify <code>VPC_LINK</code> as the connection type.',
          })
          .exactOptional(),
        credentials: z
          .string()
          .meta({
            description: 'Specifies whether credentials are required for a put integration.',
          })
          .exactOptional(),
        requestParameters: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'A key-value map specifying request parameters that are passed from the method request to the back end. The key is an integration request parameter name and the associated value is a method request parameter value or static value that must be enclosed within single quotes and pre-encoded as required by the back end. The method request parameter value must match the pattern of <code>method.request.{location}.{name}</code>, where <code>location</code> is <code>querystring</code>, <code>path</code>, or <code>header</code> and <code>name</code> must be a valid and unique method request parameter name.',
          })
          .exactOptional(),
        requestTemplates: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'Represents a map of Velocity templates that are applied on the request payload based on the value of the Content-Type header sent by the client. The content type value is the key in this map, and the template (as a String) is the value.',
          })
          .exactOptional(),
        passthroughBehavior: z
          .string()
          .meta({
            description:
              'Specifies the pass-through behavior for incoming requests based on the Content-Type header in the request, and the available mapping templates specified as the <code>requestTemplates</code> property on the Integration resource. There are three valid values: <code>WHEN_NO_MATCH</code>, <code>WHEN_NO_TEMPLATES</code>, and <code>NEVER</code>. ',
          })
          .exactOptional(),
        cacheNamespace: z
          .string()
          .meta({
            description:
              'Specifies a group of related cached parameters. By default, API Gateway uses the resource ID as the <code>cacheNamespace</code>. You can specify the same <code>cacheNamespace</code> across resources to return the same cached data for requests to different resources.',
          })
          .exactOptional(),
        cacheKeyParameters: z
          .array(StringSchema)
          .meta({
            description:
              'A list of request parameters whose values API Gateway caches. To be valid values for <code>cacheKeyParameters</code>, these parameters must also be specified for Method <code>requestParameters</code>.',
          })
          .exactOptional(),
        contentHandling: z
          .enum(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT'])
          .meta({
            description:
              '<p>Specifies how to handle request payload content type conversions. Supported values are <code>CONVERT_TO_BINARY</code> and <code>CONVERT_TO_TEXT</code>, with the following behaviors:</p> <p>If this property is not defined, the request payload will be passed through from the method request to integration request without modification, provided that the <code>passthroughBehavior</code> is configured to support payload pass-through.</p>',
          })
          .exactOptional(),
        timeoutInMillis: z
          .int()
          .meta({
            description:
              'Custom timeout between 50 and 29,000 milliseconds. The default value is 29,000 milliseconds or 29 seconds.',
          })
          .exactOptional(),
        tlsConfig: z
          .object({
            insecureSkipVerification: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>Specifies whether or not API Gateway skips verification that the certificate for an integration endpoint is issued by a supported certificate authority. This isn’t recommended, but it enables you to use certificates that are signed by private certificate authorities, or certificates that are self-signed. If enabled, API Gateway still performs basic certificate validation, which includes checking the certificate's expiration date, hostname, and presence of a root certificate authority. Supported only for <code>HTTP</code> and <code>HTTP_PROXY</code> integrations.</p> <important> <p>Enabling <code>insecureSkipVerification</code> isn't recommended, especially for integrations with public HTTPS endpoints. If you enable <code>insecureSkipVerification</code>, you increase the risk of man-in-the-middle attacks.</p> </important>",
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies the TLS configuration for an integration.' })
          .exactOptional(),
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
    .input(z.object({ restapi_id: z.string(), resource_id: z.string(), http_method: z.string() })),
  patchRestapisRestapiIdResourcesResourceIdMethodsHttpMethodIntegration: oc
    .route({
      method: 'PATCH',
      path: '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}/integration',
      description: 'Represents an update integration.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        restapi_id: z.string(),
        resource_id: z.string(),
        http_method: z.string(),
        patchOperations: z
          .array(PatchOperationSchema)
          .meta({
            description:
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          })
          .exactOptional(),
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
      z.object({
        restapi_id: z.string(),
        resource_id: z.string(),
        http_method: z.string(),
        status_code: z
          .string()
          .regex(/[1-5]\d\d/)
          .meta({ description: 'The status code.' }),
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
      z.object({
        restapi_id: z.string(),
        resource_id: z.string(),
        http_method: z.string(),
        status_code: z
          .string()
          .regex(/[1-5]\d\d/)
          .meta({ description: 'The status code.' }),
        selectionPattern: z
          .string()
          .meta({ description: 'Specifies the selection pattern of a put integration response.' })
          .exactOptional(),
        responseParameters: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'A key-value map specifying response parameters that are passed to the method response from the back end. The key is a method response header parameter name and the mapped value is an integration response header value, a static value enclosed within a pair of single quotes, or a JSON expression from the integration response body. The mapping key must match the pattern of <code>method.response.header.{name}</code>, where <code>name</code> is a valid and unique header name. The mapped non-static value must match the pattern of <code>integration.response.header.{name}</code> or <code>integration.response.body.{JSON-expression}</code>, where <code>name</code> must be a valid and unique response header name and <code>JSON-expression</code> a valid JSON expression without the <code>$</code> prefix.',
          })
          .exactOptional(),
        responseTemplates: z
          .record(z.string(), StringSchema)
          .meta({ description: "Specifies a put integration response's templates." })
          .exactOptional(),
        contentHandling: z
          .enum(['CONVERT_TO_BINARY', 'CONVERT_TO_TEXT'])
          .meta({
            description:
              '<p>Specifies how to handle response payload content type conversions. Supported values are <code>CONVERT_TO_BINARY</code> and <code>CONVERT_TO_TEXT</code>, with the following behaviors:</p> <p>If this property is not defined, the response payload will be passed through from the integration response to the method response without modification.</p>',
          })
          .exactOptional(),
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
      z.object({
        restapi_id: z.string(),
        resource_id: z.string(),
        http_method: z.string(),
        status_code: z
          .string()
          .regex(/[1-5]\d\d/)
          .meta({ description: 'The status code.' }),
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
      z.object({
        restapi_id: z.string(),
        resource_id: z.string(),
        http_method: z.string(),
        status_code: z
          .string()
          .regex(/[1-5]\d\d/)
          .meta({ description: 'The status code.' }),
        patchOperations: z
          .array(PatchOperationSchema)
          .meta({
            description:
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          })
          .exactOptional(),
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
    .input(z.object({ restapi_id: z.string(), resource_id: z.string(), http_method: z.string() }))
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
      z.object({
        restapi_id: z.string(),
        resource_id: z.string(),
        http_method: z.string(),
        pathWithQueryString: z
          .string()
          .meta({
            description:
              'The URI path, including query string, of the simulated invocation request. Use this to specify path parameters and query string parameters.',
          })
          .exactOptional(),
        body: z
          .string()
          .meta({ description: 'The simulated request body of an incoming invocation request.' })
          .exactOptional(),
        headers: z
          .record(z.string(), StringSchema)
          .meta({
            description: 'A key-value map of headers to simulate an incoming invocation request.',
          })
          .exactOptional(),
        multiValueHeaders: z
          .record(z.string(), ListOfStringSchema)
          .meta({
            description:
              'The headers as a map from string to list of values to simulate an incoming invocation request.',
          })
          .exactOptional(),
        clientCertificateId: z
          .string()
          .meta({
            description:
              'A ClientCertificate identifier to use in the test invocation. API Gateway will use the certificate when making the HTTPS request to the defined back-end endpoint.',
          })
          .exactOptional(),
        stageVariables: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'A key-value map of stage variables to simulate an invocation on a deployed Stage.',
          })
          .exactOptional(),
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
      z.object({
        restapi_id: z.string(),
        resource_id: z.string(),
        http_method: z.string(),
        authorizationType: z
          .string()
          .meta({
            description:
              "The method's authorization type. Valid values are <code>NONE</code> for open access, <code>AWS_IAM</code> for using AWS IAM permissions, <code>CUSTOM</code> for using a custom authorizer, or <code>COGNITO_USER_POOLS</code> for using a Cognito user pool.",
          }),
        authorizerId: z
          .string()
          .meta({
            description:
              'Specifies the identifier of an Authorizer to use on this Method, if the type is CUSTOM or COGNITO_USER_POOLS. The authorizer identifier is generated by API Gateway when you created the authorizer.',
          })
          .exactOptional(),
        apiKeyRequired: z
          .boolean()
          .meta({ description: 'Specifies whether the method required a valid ApiKey.' })
          .exactOptional(),
        operationName: z
          .string()
          .meta({
            description:
              'A human-friendly operation identifier for the method. For example, you can assign the <code>operationName</code> of <code>ListPets</code> for the <code>GET /pets</code> method in the <code>PetStore</code> example.',
          })
          .exactOptional(),
        requestParameters: z
          .record(z.string(), NullableBooleanSchema)
          .meta({
            description:
              'A key-value map defining required or optional method request parameters that can be accepted by API Gateway. A key defines a method request parameter name matching the pattern of <code>method.request.{location}.{name}</code>, where <code>location</code> is <code>querystring</code>, <code>path</code>, or <code>header</code> and <code>name</code> is a valid and unique parameter name. The value associated with the key is a Boolean flag indicating whether the parameter is required (<code>true</code>) or optional (<code>false</code>). The method request parameter names defined here are available in Integration to be mapped to integration request parameters or body-mapping templates.',
          })
          .exactOptional(),
        requestModels: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              "Specifies the Model resources used for the request's content type. Request models are represented as a key/value map, with a content type as the key and a Model name as the value.",
          })
          .exactOptional(),
        requestValidatorId: z
          .string()
          .meta({
            description: 'The identifier of a RequestValidator for validating the method request.',
          })
          .exactOptional(),
        authorizationScopes: z
          .array(StringSchema)
          .meta({
            description:
              'A list of authorization scopes configured on the method. The scopes are used with a <code>COGNITO_USER_POOLS</code> authorizer to authorize the method invocation. The authorization works by matching the method scopes against the scopes parsed from the access token in the incoming request. The method invocation is authorized if any method scopes matches a claimed scope in the access token. Otherwise, the invocation is not authorized. When the method scope is configured, the client must provide an access token instead of an identity token for authorization purposes.',
          })
          .exactOptional(),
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
    .input(z.object({ restapi_id: z.string(), resource_id: z.string(), http_method: z.string() })),
  patchRestapisRestapiIdResourcesResourceIdMethodsHttpMethod: oc
    .route({
      method: 'PATCH',
      path: '/restapis/{restapi_id}/resources/{resource_id}/methods/{http_method}',
      description: 'Updates an existing Method resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        restapi_id: z.string(),
        resource_id: z.string(),
        http_method: z.string(),
        patchOperations: z
          .array(PatchOperationSchema)
          .meta({
            description:
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          })
          .exactOptional(),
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
      z.object({
        restapi_id: z.string(),
        resource_id: z.string(),
        http_method: z.string(),
        status_code: z
          .string()
          .regex(/[1-5]\d\d/)
          .meta({ description: 'The status code.' }),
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
      z.object({
        restapi_id: z.string(),
        resource_id: z.string(),
        http_method: z.string(),
        status_code: z
          .string()
          .regex(/[1-5]\d\d/)
          .meta({ description: 'The status code.' }),
        responseParameters: z
          .record(z.string(), NullableBooleanSchema)
          .meta({
            description:
              "A key-value map specifying required or optional response parameters that API Gateway can send back to the caller. A key defines a method response header name and the associated value is a Boolean flag indicating whether the method response parameter is required or not. The method response header names must match the pattern of <code>method.response.header.{name}</code>, where <code>name</code> is a valid and unique header name. The response parameter names defined here are available in the integration response to be mapped from an integration response header expressed in <code>integration.response.header.{name}</code>, a static value enclosed within a pair of single quotes (e.g., <code>'application/json'</code>), or a JSON expression from the back-end response payload in the form of <code>integration.response.body.{JSON-expression}</code>, where <code>JSON-expression</code> is a valid JSON expression without the <code>$</code> prefix.)",
          })
          .exactOptional(),
        responseModels: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              "Specifies the Model resources used for the response's content type. Response models are represented as a key/value map, with a content type as the key and a Model name as the value.",
          })
          .exactOptional(),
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
      z.object({
        restapi_id: z.string(),
        resource_id: z.string(),
        http_method: z.string(),
        status_code: z
          .string()
          .regex(/[1-5]\d\d/)
          .meta({ description: 'The status code.' }),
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
      z.object({
        restapi_id: z.string(),
        resource_id: z.string(),
        http_method: z.string(),
        status_code: z
          .string()
          .regex(/[1-5]\d\d/)
          .meta({ description: 'The status code.' }),
        patchOperations: z
          .array(PatchOperationSchema)
          .meta({
            description:
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          })
          .exactOptional(),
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
      z.object({
        restapi_id: z.string(),
        model_name: z.string(),
        flatten: z.stringbool().exactOptional(),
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
    .input(z.object({ restapi_id: z.string(), model_name: z.string() })),
  patchRestapisRestapiIdModelsModelName: oc
    .route({
      method: 'PATCH',
      path: '/restapis/{restapi_id}/models/{model_name}',
      description: 'Changes information about a model.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        restapi_id: z.string(),
        model_name: z.string(),
        patchOperations: z
          .array(PatchOperationSchema)
          .meta({
            description:
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          })
          .exactOptional(),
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
    .input(z.object({ restapi_id: z.string(), requestvalidator_id: z.string() }))
    .output(RequestValidatorSchema),
  deleteRestapisRestapiIdRequestvalidatorsRequestvalidatorId: oc
    .route({
      method: 'DELETE',
      path: '/restapis/{restapi_id}/requestvalidators/{requestvalidator_id}',
      description: 'Deletes a RequestValidator of a given RestApi.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(z.object({ restapi_id: z.string(), requestvalidator_id: z.string() })),
  patchRestapisRestapiIdRequestvalidatorsRequestvalidatorId: oc
    .route({
      method: 'PATCH',
      path: '/restapis/{restapi_id}/requestvalidators/{requestvalidator_id}',
      description: 'Updates a RequestValidator of a given RestApi.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        restapi_id: z.string(),
        requestvalidator_id: z.string(),
        patchOperations: z
          .array(PatchOperationSchema)
          .meta({
            description:
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          })
          .exactOptional(),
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
      z.object({
        restapi_id: z.string(),
        resource_id: z.string(),
        embed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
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
    .input(z.object({ restapi_id: z.string(), resource_id: z.string() })),
  patchRestapisRestapiIdResourcesResourceId: oc
    .route({
      method: 'PATCH',
      path: '/restapis/{restapi_id}/resources/{resource_id}',
      description: 'Changes information about a Resource resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        restapi_id: z.string(),
        resource_id: z.string(),
        patchOperations: z
          .array(PatchOperationSchema)
          .meta({
            description:
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          })
          .exactOptional(),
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
    .input(z.object({ restapi_id: z.string() }))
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
      z.object({
        restapi_id: z.string(),
        mode: z.enum(['merge', 'overwrite']).exactOptional(),
        failonwarnings: z.stringbool().exactOptional(),
        parameters: z.record(z.string(), StringSchema).exactOptional(),
        body: z
          .string()
          .meta({
            description:
              'The PUT request body containing external API definitions. Currently, only OpenAPI definition JSON/YAML files are supported. The maximum size of the API definition file is 6MB.',
          }),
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
    .input(z.object({ restapi_id: z.string() })),
  patchRestapisRestapiId: oc
    .route({
      method: 'PATCH',
      path: '/restapis/{restapi_id}',
      description: 'Changes information about the specified API.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        restapi_id: z.string(),
        patchOperations: z
          .array(PatchOperationSchema)
          .meta({
            description:
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          })
          .exactOptional(),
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
    .input(z.object({ restapi_id: z.string(), stage_name: z.string() }))
    .output(StageSchema),
  deleteRestapisRestapiIdStagesStageName: oc
    .route({
      method: 'DELETE',
      path: '/restapis/{restapi_id}/stages/{stage_name}',
      description: 'Deletes a Stage resource.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(z.object({ restapi_id: z.string(), stage_name: z.string() })),
  patchRestapisRestapiIdStagesStageName: oc
    .route({
      method: 'PATCH',
      path: '/restapis/{restapi_id}/stages/{stage_name}',
      description: 'Changes information about a Stage resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        restapi_id: z.string(),
        stage_name: z.string(),
        patchOperations: z
          .array(PatchOperationSchema)
          .meta({
            description:
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          })
          .exactOptional(),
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
    .input(z.object({ usageplanId: z.string() }))
    .output(UsagePlanSchema),
  deleteUsageplansUsageplanId: oc
    .route({
      method: 'DELETE',
      path: '/usageplans/{usageplanId}',
      description: 'Deletes a usage plan of a given plan Id.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(z.object({ usageplanId: z.string() })),
  patchUsageplansUsageplanId: oc
    .route({
      method: 'PATCH',
      path: '/usageplans/{usageplanId}',
      description: 'Updates a usage plan of a given plan Id.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        usageplanId: z.string(),
        patchOperations: z
          .array(PatchOperationSchema)
          .meta({
            description:
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          })
          .exactOptional(),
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
    .input(z.object({ usageplanId: z.string(), keyId: z.string() }))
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
    .input(z.object({ usageplanId: z.string(), keyId: z.string() })),
  getVpclinksVpclinkId: oc
    .route({
      method: 'GET',
      path: '/vpclinks/{vpclink_id}',
      description: "Gets a specified VPC link under the caller's account in a region.",
      successDescription: 'Success',
    })
    .input(z.object({ vpclink_id: z.string() }))
    .output(VpcLinkSchema),
  deleteVpclinksVpclinkId: oc
    .route({
      method: 'DELETE',
      path: '/vpclinks/{vpclink_id}',
      description: 'Deletes an existing VpcLink of a specified identifier.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(z.object({ vpclink_id: z.string() })),
  patchVpclinksVpclinkId: oc
    .route({
      method: 'PATCH',
      path: '/vpclinks/{vpclink_id}',
      description: 'Updates an existing VpcLink of a specified identifier.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        vpclink_id: z.string(),
        patchOperations: z
          .array(PatchOperationSchema)
          .meta({
            description:
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          })
          .exactOptional(),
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
    .input(z.object({ restapi_id: z.string(), stage_name: z.string() })),
  deleteRestapisRestapiIdStagesStageNameCacheData: oc
    .route({
      method: 'DELETE',
      path: '/restapis/{restapi_id}/stages/{stage_name}/cache/data',
      description: "Flushes a stage's cache.",
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(z.object({ restapi_id: z.string(), stage_name: z.string() })),
  getClientcertificates: oc
    .route({
      method: 'GET',
      path: '/clientcertificates',
      description: 'Gets a collection of ClientCertificate resources.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        position: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        description: z
          .string()
          .meta({ description: 'The description of the ClientCertificate.' })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
          })
          .exactOptional(),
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
      z.object({
        patchOperations: z
          .array(PatchOperationSchema)
          .meta({
            description:
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          })
          .exactOptional(),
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
      z.object({
        restapi_id: z.string(),
        stage_name: z.string(),
        export_type: z.string(),
        parameters: z.record(z.string(), StringSchema).exactOptional(),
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
      z.object({
        restapi_id: z.string(),
        position: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    .input(z.object({ restapi_id: z.string(), model_name: z.string() }))
    .output(TemplateSchema),
  getRestapisRestapiIdResources: oc
    .route({
      method: 'GET',
      path: '/restapis/{restapi_id}/resources',
      description: 'Lists information about a collection of Resource resources.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        restapi_id: z.string(),
        position: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        embed: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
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
      z.object({
        restapi_id: z.string(),
        stage_name: z.string(),
        sdk_type: z.string(),
        parameters: z.record(z.string(), StringSchema).exactOptional(),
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
    .input(z.object({ sdktype_id: z.string() }))
    .output(SdkTypeSchema),
  getSdktypes: oc
    .route({
      method: 'GET',
      path: '/sdktypes',
      description: 'Gets SDK types',
      successDescription: 'Success',
    })
    .input(
      z.object({
        position: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        resource_arn: z.string(),
        position: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        resource_arn: z.string(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({
            description:
              'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
          }),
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
      z.object({
        usageplanId: z.string(),
        keyId: z.string().exactOptional(),
        startDate: z.string(),
        endDate: z.string(),
        position: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        format: z.literal('csv'),
        failonwarnings: z.stringbool().exactOptional(),
        mode: z.literal('import'),
        body: z
          .string()
          .meta({
            description:
              'The payload of the POST request to import API keys. For the payload format, see API Key File Format.',
          }),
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
      z.object({
        failonwarnings: z.stringbool().exactOptional(),
        parameters: z.record(z.string(), StringSchema).exactOptional(),
        mode: z.literal('import'),
        body: z
          .string()
          .meta({
            description:
              'The POST request body containing external API definitions. Currently, only OpenAPI definition JSON/YAML files are supported. The maximum size of the API definition file is 6MB.',
          }),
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
      z.object({
        resource_arn: z.string(),
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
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
      z.object({
        usageplanId: z.string(),
        keyId: z.string(),
        patchOperations: z
          .array(PatchOperationSchema)
          .meta({
            description:
              'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          })
          .exactOptional(),
      }),
    )
    .output(UsageSchema),
}
