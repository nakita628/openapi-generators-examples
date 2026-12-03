import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  ApiVersionSchema,
  ConnectorProfileCredentialsSchema,
  ConnectorProfileNameSchema,
  ConnectorProfilePropertiesSchema,
  ConnectorTypeSchema,
  CreateConnectorProfileResponseSchema,
  CreateFlowResponseSchema,
  DeleteConnectorProfileResponseSchema,
  DeleteFlowResponseSchema,
  DescribeConnectorEntityResponseSchema,
  DescribeConnectorProfilesResponseSchema,
  DescribeConnectorResponseSchema,
  DescribeConnectorsResponseSchema,
  DescribeFlowExecutionRecordsResponseSchema,
  DescribeFlowResponseSchema,
  DestinationFlowConfigSchema,
  GlueDataCatalogConfigSchema,
  IncrementalPullConfigSchema,
  LambdaConnectorProvisioningConfigSchema,
  ListConnectorEntitiesResponseSchema,
  ListConnectorsResponseSchema,
  ListFlowsResponseSchema,
  ListTagsForResourceResponseSchema,
  RegisterConnectorResponseSchema,
  SourceConnectorPropertiesSchema,
  StartFlowResponseSchema,
  StopFlowResponseSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  TaskSchema,
  TriggerPropertiesSchema,
  TriggerTypeSchema,
  UnregisterConnectorResponseSchema,
  UntagResourceResponseSchema,
  UpdateConnectorProfileResponseSchema,
  UpdateConnectorRegistrationResponseSchema,
  UpdateFlowResponseSchema,
} from './components'

export const contract = {
  postCreateConnectorProfile: oc
    .route({
      method: 'POST',
      path: '/create-connector-profile',
      description:
        ' Creates a new connector profile associated with your Amazon Web Services account. There is a soft quota of 100 connector profiles per Amazon Web Services account. If you need more connector profiles than this quota allows, you can submit a request to the Amazon AppFlow team through the Amazon AppFlow support channel. In each connector profile that you create, you can provide the credentials and properties for only one connector.',
      successDescription: 'Success',
    })
    .input(
      type({
        connectorProfileName: type('string')
          .and(/[\w\/!@#+=.-]+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in your Amazon Web Services account. ',
          ),
        'kmsArn?': type('string')
          .and(/arn:aws:kms:.*:[0-9]+:.*/)
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            " The ARN (Amazon Resource Name) of the Key Management Service (KMS) key you provide for encryption. This is required if you do not want to use the Amazon AppFlow-managed KMS key. If you don't provide anything here, Amazon AppFlow uses the Amazon AppFlow-managed KMS key. ",
          ),
        connectorType: type
          .enumerated(
            'Salesforce',
            'Singular',
            'Slack',
            'Redshift',
            'S3',
            'Marketo',
            'Googleanalytics',
            'Zendesk',
            'Servicenow',
            'Datadog',
            'Trendmicro',
            'Snowflake',
            'Dynatrace',
            'Infornexus',
            'Amplitude',
            'Veeva',
            'EventBridge',
            'LookoutMetrics',
            'Upsolver',
            'Honeycode',
            'CustomerProfiles',
            'SAPOData',
            'CustomConnector',
            'Pardot',
          )
          .describe(' The type of connector, such as Salesforce, Amplitude, and so on. '),
        'connectorLabel?': type('string')
          .and(/[a-zA-Z0-9][\w!@#.-]+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
          ),
        connectionMode: type("'Public' | 'Private'").describe(
          ' Indicates the connection mode and specifies whether it is public or private. Private flows use Amazon Web Services PrivateLink to route data over Amazon Web Services infrastructure without exposing it to the public internet. ',
        ),
        connectorProfileConfig: type({
          'connectorProfileProperties?': type(ConnectorProfilePropertiesSchema).and(
            type('unknown').describe(
              ' The connector-specific properties of the profile configuration. ',
            ),
          ),
          'connectorProfileCredentials?': type(ConnectorProfileCredentialsSchema).and(
            type('unknown').describe(
              ' The connector-specific credentials required by each connector. ',
            ),
          ),
        }).describe(
          ' Defines the connector-specific configuration and credentials for the connector profile. ',
        ),
        'clientToken?': type('string')
          .and(/[ -~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>CreateConnectorProfile</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>CreateConnectorProfile</code>. The token is active for 8 hours.</p>",
          ),
      }),
    )
    .output(CreateConnectorProfileResponseSchema),
  postCreateFlow: oc
    .route({
      method: 'POST',
      path: '/create-flow',
      description:
        ' Enables your application to create a new flow using Amazon AppFlow. You must create a connector profile before calling this API. Please note that the Request Syntax below shows syntax for multiple destinations, however, you can only transfer data to one item in this list at a time. Amazon AppFlow does not currently support flows to multiple destinations at once. ',
      successDescription: 'Success',
    })
    .input(
      type({
        flowName: type('string')
          .and(/[a-zA-Z0-9][\w!@#.-]+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
          ),
        'description?': type('string')
          .and(/[\w!@#\-.?,\s]*/)
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(' A description of the flow you want to create. '),
        'kmsArn?': type('string')
          .and(/arn:aws:kms:.*:[0-9]+:.*/)
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            " The ARN (Amazon Resource Name) of the Key Management Service (KMS) key you provide for encryption. This is required if you do not want to use the Amazon AppFlow-managed KMS key. If you don't provide anything here, Amazon AppFlow uses the Amazon AppFlow-managed KMS key. ",
          ),
        triggerConfig: type({
          'triggerType?': type(TriggerTypeSchema).and(
            type('unknown').describe(
              ' Specifies the type of flow trigger. This can be <code>OnDemand</code>, <code>Scheduled</code>, or <code>Event</code>. ',
            ),
          ),
          'triggerProperties?': type(TriggerPropertiesSchema).and(
            type('unknown').describe(
              ' Specifies the configuration details of a schedule-triggered flow as defined by the user. Currently, these settings only apply to the <code>Scheduled</code> trigger type. ',
            ),
          ),
        }).describe(
          ' The trigger settings that determine how and when Amazon AppFlow runs the specified flow. ',
        ),
        sourceFlowConfig: type({
          'connectorType?': type(ConnectorTypeSchema).and(
            type('unknown').describe(
              ' The type of connector, such as Salesforce, Amplitude, and so on. ',
            ),
          ),
          'apiVersion?': type(ApiVersionSchema).and(
            type('unknown').describe(
              "The API version of the connector when it's used as a source in the flow.",
            ),
          ),
          'connectorProfileName?': type(ConnectorProfileNameSchema).and(
            type('unknown').describe(
              ' The name of the connector profile. This name must be unique for each connector profile in the Amazon Web Services account. ',
            ),
          ),
          'sourceConnectorProperties?': type(SourceConnectorPropertiesSchema).and(
            type('unknown').describe(
              ' Specifies the information that is required to query a particular source connector. ',
            ),
          ),
          'incrementalPullConfig?': type(IncrementalPullConfigSchema).and(
            type('unknown').describe(
              ' Defines the configuration for a scheduled incremental data pull. If a valid configuration is provided, the fields specified in the configuration are used when querying for the incremental data pull. ',
            ),
          ),
        }).describe(
          ' Contains information about the configuration of the source connector used in the flow. ',
        ),
        destinationFlowConfigList: type(DestinationFlowConfigSchema)
          .array()
          .describe(
            ' The configuration that controls how Amazon AppFlow places data in the destination connector. ',
          ),
        tasks: type(TaskSchema)
          .array()
          .describe(
            ' A list of tasks that Amazon AppFlow performs while transferring the data in the flow run. ',
          ),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          ' The tags used to organize, track, or control access for your flow. ',
        ),
        'metadataCatalogConfig?': type({
          'glueDataCatalog?': type(GlueDataCatalogConfigSchema).and(
            type('unknown').describe(
              'Specifies the configuration that Amazon AppFlow uses when it catalogs your data with the Glue Data Catalog.',
            ),
          ),
        }).describe(
          'Specifies the configuration that Amazon AppFlow uses when it catalogs your data. When Amazon AppFlow catalogs your data, it stores metadata in a data catalog.',
        ),
        'clientToken?': type('string')
          .and(/[ -~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>CreateFlow</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>CreateFlow</code>. The token is active for 8 hours.</p>",
          ),
      }),
    )
    .output(CreateFlowResponseSchema),
  postDeleteConnectorProfile: oc
    .route({
      method: 'POST',
      path: '/delete-connector-profile',
      description: ' Enables you to delete an existing connector profile. ',
      successDescription: 'Success',
    })
    .input(
      type({
        connectorProfileName: type('string')
          .and(/[\w\/!@#+=.-]+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in your account. ',
          ),
        'forceDelete?': type('boolean').describe(
          ' Indicates whether Amazon AppFlow should delete the profile, even if it is currently in use in one or more flows. ',
        ),
      }),
    )
    .output(DeleteConnectorProfileResponseSchema),
  postDeleteFlow: oc
    .route({
      method: 'POST',
      path: '/delete-flow',
      description:
        ' Enables your application to delete an existing flow. Before deleting the flow, Amazon AppFlow validates the request by checking the flow configuration and status. You can delete flows one at a time. ',
      successDescription: 'Success',
    })
    .input(
      type({
        flowName: type('string')
          .and(/[a-zA-Z0-9][\w!@#.-]+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
          ),
        'forceDelete?': type('boolean').describe(
          ' Indicates whether Amazon AppFlow should delete the flow, even if it is currently in use. ',
        ),
      }),
    )
    .output(DeleteFlowResponseSchema),
  postDescribeConnector: oc
    .route({
      method: 'POST',
      path: '/describe-connector',
      description:
        'Describes the given custom connector registered in your Amazon Web Services account. This API can be used for custom connectors that are registered in your account and also for Amazon authored connectors.',
      successDescription: 'Success',
    })
    .input(
      type({
        connectorType: type
          .enumerated(
            'Salesforce',
            'Singular',
            'Slack',
            'Redshift',
            'S3',
            'Marketo',
            'Googleanalytics',
            'Zendesk',
            'Servicenow',
            'Datadog',
            'Trendmicro',
            'Snowflake',
            'Dynatrace',
            'Infornexus',
            'Amplitude',
            'Veeva',
            'EventBridge',
            'LookoutMetrics',
            'Upsolver',
            'Honeycode',
            'CustomerProfiles',
            'SAPOData',
            'CustomConnector',
            'Pardot',
          )
          .describe(
            'The connector type, such as CUSTOMCONNECTOR, Saleforce, Marketo. Please choose CUSTOMCONNECTOR for Lambda based custom connectors.',
          ),
        'connectorLabel?': type('string')
          .and(/[a-zA-Z0-9][\w!@#.-]+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
          ),
      }),
    )
    .output(DescribeConnectorResponseSchema),
  postDescribeConnectorEntity: oc
    .route({
      method: 'POST',
      path: '/describe-connector-entity',
      description:
        ' Provides details regarding the entity used with the connector, with a description of the data model for each field in that entity. ',
      successDescription: 'Success',
    })
    .input(
      type({
        connectorEntityName: type('string')
          .and(/\S+/)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(' The entity name for that connector. '),
        'connectorType?': type
          .enumerated(
            'Salesforce',
            'Singular',
            'Slack',
            'Redshift',
            'S3',
            'Marketo',
            'Googleanalytics',
            'Zendesk',
            'Servicenow',
            'Datadog',
            'Trendmicro',
            'Snowflake',
            'Dynatrace',
            'Infornexus',
            'Amplitude',
            'Veeva',
            'EventBridge',
            'LookoutMetrics',
            'Upsolver',
            'Honeycode',
            'CustomerProfiles',
            'SAPOData',
            'CustomConnector',
            'Pardot',
          )
          .describe(
            ' The type of connector application, such as Salesforce, Amplitude, and so on. ',
          ),
        'connectorProfileName?': type('string')
          .and(/[\w\/!@#+=.-]+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
          ),
        'apiVersion?': type('string')
          .and(/\S+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The version of the API that's used by the connector."),
      }),
    )
    .output(DescribeConnectorEntityResponseSchema),
  postDescribeConnectorProfiles: oc
    .route({
      method: 'POST',
      path: '/describe-connector-profiles',
      description:
        '<p> Returns a list of <code>connector-profile</code> details matching the provided <code>connector-profile</code> names and <code>connector-types</code>. Both input lists are optional, and you can use them to filter the result. </p> <p>If no names or <code>connector-types</code> are provided, returns all connector profiles in a paginated form. If there is no match, this operation returns an empty list.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        'maxResults?': type('string'),
        'nextToken?': type('string'),
        'connectorProfileNames?': type(type(ConnectorProfileNameSchema).array())
          .and(type('0 <= unknown[] <= 100'))
          .describe(
            ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
          ),
        'connectorType?': type
          .enumerated(
            'Salesforce',
            'Singular',
            'Slack',
            'Redshift',
            'S3',
            'Marketo',
            'Googleanalytics',
            'Zendesk',
            'Servicenow',
            'Datadog',
            'Trendmicro',
            'Snowflake',
            'Dynatrace',
            'Infornexus',
            'Amplitude',
            'Veeva',
            'EventBridge',
            'LookoutMetrics',
            'Upsolver',
            'Honeycode',
            'CustomerProfiles',
            'SAPOData',
            'CustomConnector',
            'Pardot',
          )
          .describe(' The type of connector, such as Salesforce, Amplitude, and so on. '),
        'connectorLabel?': type('string')
          .and(/[a-zA-Z0-9][\w!@#.-]+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'The name of the connector. The name is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account. Only needed if calling for CUSTOMCONNECTOR connector type/.',
          ),
      }),
    )
    .output(DescribeConnectorProfilesResponseSchema),
  postDescribeConnectors: oc
    .route({
      method: 'POST',
      path: '/describe-connectors',
      description:
        " Describes the connectors vended by Amazon AppFlow for specified connector types. If you don't specify a connector type, this operation describes all connectors vended by Amazon AppFlow. If there are more connectors than can be returned in one page, the response contains a <code>nextToken</code> object, which can be be passed in to the next call to the <code>DescribeConnectors</code> API operation to retrieve the next page. ",
      successDescription: 'Success',
    })
    .input(
      type({
        'maxResults?': type('string'),
        'nextToken?': type('string'),
        'connectorTypes?': type(type(ConnectorTypeSchema).array())
          .and(type('0 <= unknown[] <= 100'))
          .describe(' The type of connector, such as Salesforce, Amplitude, and so on. '),
      }),
    )
    .output(DescribeConnectorsResponseSchema),
  postDescribeFlow: oc
    .route({
      method: 'POST',
      path: '/describe-flow',
      description: ' Provides a description of the specified flow. ',
      successDescription: 'Success',
    })
    .input(
      type({
        flowName: type('string')
          .and(/[a-zA-Z0-9][\w!@#.-]+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
          ),
      }),
    )
    .output(DescribeFlowResponseSchema),
  postDescribeFlowExecutionRecords: oc
    .route({
      method: 'POST',
      path: '/describe-flow-execution-records',
      description: ' Fetches the execution history of the flow. ',
      successDescription: 'Success',
    })
    .input(
      type({
        'maxResults?': type('string'),
        'nextToken?': type('string'),
        flowName: type('string')
          .and(/[a-zA-Z0-9][\w!@#.-]+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
          ),
      }),
    )
    .output(DescribeFlowExecutionRecordsResponseSchema),
  postListConnectorEntities: oc
    .route({
      method: 'POST',
      path: '/list-connector-entities',
      description:
        ' Returns the list of available connector entities supported by Amazon AppFlow. For example, you can query Salesforce for <i>Account</i> and <i>Opportunity</i> entities, or query ServiceNow for the <i>Incident</i> entity. ',
      successDescription: 'Success',
    })
    .input(
      type({
        'connectorProfileName?': type('string')
          .and(/[\w\/!@#+=.-]+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            ' The name of the connector profile. The name is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account, and is used to query the downstream connector. ',
          ),
        'connectorType?': type
          .enumerated(
            'Salesforce',
            'Singular',
            'Slack',
            'Redshift',
            'S3',
            'Marketo',
            'Googleanalytics',
            'Zendesk',
            'Servicenow',
            'Datadog',
            'Trendmicro',
            'Snowflake',
            'Dynatrace',
            'Infornexus',
            'Amplitude',
            'Veeva',
            'EventBridge',
            'LookoutMetrics',
            'Upsolver',
            'Honeycode',
            'CustomerProfiles',
            'SAPOData',
            'CustomConnector',
            'Pardot',
          )
          .describe(' The type of connector, such as Salesforce, Amplitude, and so on. '),
        'entitiesPath?': type('string')
          .and(/[\s\w\/!@#+=,.-]*/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            ' This optional parameter is specific to connector implementation. Some connectors support multiple levels or categories of entities. You can find out the list of roots for such providers by sending a request without the <code>entitiesPath</code> parameter. If the connector supports entities at different roots, this initial request returns the list of roots. Otherwise, this request returns all entities supported by the provider. ',
          ),
        'apiVersion?': type('string')
          .and(/\S+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe("The version of the API that's used by the connector."),
        'maxResults?': type('number.integer >= 1 & number.integer <= 10000').describe(
          'The maximum number of items that the operation returns in the response.',
        ),
        'nextToken?': type('string')
          .and(/\S+/)
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'A token that was provided by your prior <code>ListConnectorEntities</code> operation if the response was too big for the page size. You specify this token to get the next page of results in paginated response.',
          ),
      }),
    )
    .output(ListConnectorEntitiesResponseSchema),
  postListConnectors: oc
    .route({
      method: 'POST',
      path: '/list-connectors',
      description:
        'Returns the list of all registered custom connectors in your Amazon Web Services account. This API lists only custom connectors registered in this account, not the Amazon Web Services authored connectors. ',
      successDescription: 'Success',
    })
    .input(type({ 'maxResults?': type('string'), 'nextToken?': type('string') }))
    .output(ListConnectorsResponseSchema),
  postListFlows: oc
    .route({
      method: 'POST',
      path: '/list-flows',
      description: ' Lists all of the flows associated with your account. ',
      successDescription: 'Success',
    })
    .input(type({ 'maxResults?': type('string'), 'nextToken?': type('string') }))
    .output(ListFlowsResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description: ' Retrieves the tags that are associated with a specified flow. ',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .and(/arn:aws:.*:.*:[0-9]+:.*/)
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description: ' Applies a tag to the specified flow. ',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .and(/arn:aws:.*:.*:[0-9]+:.*/)
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        tags: type({ '[string]': TagValueSchema }).describe(
          ' The tags used to organize, track, or control access for your flow. ',
        ),
      }),
    )
    .output(TagResourceResponseSchema),
  postRegisterConnector: oc
    .route({
      method: 'POST',
      path: '/register-connector',
      description:
        'Registers a new custom connector with your Amazon Web Services account. Before you can register the connector, you must deploy the associated AWS lambda function in your account.',
      successDescription: 'Success',
    })
    .input(
      type({
        'connectorLabel?': type('string')
          .and(/[a-zA-Z0-9][\w!@#.-]+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            ' The name of the connector. The name is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account.',
          ),
        'description?': type('string')
          .and(/[\s\w\/!@#+=.-]*/)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe("A description about the connector that's being registered."),
        'connectorProvisioningType?': type("'LAMBDA'").describe(
          'The type of provisioning that the connector supports, such as Lambda.',
        ),
        'connectorProvisioningConfig?': type({
          'lambda?': type(LambdaConnectorProvisioningConfigSchema).and(
            type('unknown').describe(
              'Contains information about the configuration of the lambda which is being registered as the connector.',
            ),
          ),
        }).describe(
          'Contains information about the configuration of the connector being registered.',
        ),
        'clientToken?': type('string')
          .and(/[ -~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>RegisterConnector</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>RegisterConnector</code>. The token is active for 8 hours.</p>",
          ),
      }),
    )
    .output(RegisterConnectorResponseSchema),
  postStartFlow: oc
    .route({
      method: 'POST',
      path: '/start-flow',
      description:
        ' Activates an existing flow. For on-demand flows, this operation runs the flow immediately. For schedule and event-triggered flows, this operation activates the flow. ',
      successDescription: 'Success',
    })
    .input(
      type({
        flowName: type('string')
          .and(/[a-zA-Z0-9][\w!@#.-]+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
          ),
        'clientToken?': type('string')
          .and(/[ -~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>StartFlow</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs for flows that run on a schedule or based on an event. However, the error doesn't occur for flows that run on demand. You set the conditions that initiate your flow for the <code>triggerConfig</code> parameter.</p> <p>If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>StartFlow</code>. The token is active for 8 hours.</p>",
          ),
      }),
    )
    .output(StartFlowResponseSchema),
  postStopFlow: oc
    .route({
      method: 'POST',
      path: '/stop-flow',
      description:
        ' Deactivates the existing flow. For on-demand flows, this operation returns an <code>unsupportedOperationException</code> error message. For schedule and event-triggered flows, this operation deactivates the flow. ',
      successDescription: 'Success',
    })
    .input(
      type({
        flowName: type('string')
          .and(/[a-zA-Z0-9][\w!@#.-]+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
          ),
      }),
    )
    .output(StopFlowResponseSchema),
  postUnregisterConnector: oc
    .route({
      method: 'POST',
      path: '/unregister-connector',
      description:
        'Unregisters the custom connector registered in your account that matches the connector label provided in the request.',
      successDescription: 'Success',
    })
    .input(
      type({
        connectorLabel: type('string')
          .and(/[a-zA-Z0-9][\w!@#.-]+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'The label of the connector. The label is unique for each <code>ConnectorRegistration</code> in your Amazon Web Services account.',
          ),
        'forceDelete?': type('boolean').describe(
          'Indicates whether Amazon AppFlow should unregister the connector, even if it is currently in use in one or more connector profiles. The default value is false.',
        ),
      }),
    )
    .output(UnregisterConnectorResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}#tagKeys',
      description: ' Removes a tag from the specified flow. ',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .and(/arn:aws:.*:.*:[0-9]+:.*/)
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        tagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 50')),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
  postUpdateConnectorProfile: oc
    .route({
      method: 'POST',
      path: '/update-connector-profile',
      description: ' Updates a given connector profile associated with your account. ',
      successDescription: 'Success',
    })
    .input(
      type({
        connectorProfileName: type('string')
          .and(/[\w\/!@#+=.-]+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            ' The name of the connector profile and is unique for each <code>ConnectorProfile</code> in the Amazon Web Services account. ',
          ),
        connectionMode: type("'Public' | 'Private'").describe(
          ' Indicates the connection mode and if it is public or private. ',
        ),
        connectorProfileConfig: type({
          'connectorProfileProperties?': type(ConnectorProfilePropertiesSchema).and(
            type('unknown').describe(
              ' The connector-specific properties of the profile configuration. ',
            ),
          ),
          'connectorProfileCredentials?': type(ConnectorProfileCredentialsSchema).and(
            type('unknown').describe(
              ' The connector-specific credentials required by each connector. ',
            ),
          ),
        }).describe(
          ' Defines the connector-specific configuration and credentials for the connector profile. ',
        ),
        'clientToken?': type('string')
          .and(/[ -~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateConnectorProfile</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateConnectorProfile</code>. The token is active for 8 hours.</p>",
          ),
      }),
    )
    .output(UpdateConnectorProfileResponseSchema),
  postUpdateConnectorRegistration: oc
    .route({
      method: 'POST',
      path: '/update-connector-registration',
      description:
        "<p>Updates a custom connector that you've previously registered. This operation updates the connector with one of the following:</p> <ul> <li> <p>The latest version of the AWS Lambda function that's assigned to the connector</p> </li> <li> <p>A new AWS Lambda function that you specify</p> </li> </ul>",
      successDescription: 'Success',
    })
    .input(
      type({
        connectorLabel: type('string')
          .and(/[a-zA-Z0-9][\w!@#.-]+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'The name of the connector. The name is unique for each connector registration in your AWS account.',
          ),
        'description?': type('string')
          .and(/[\s\w\/!@#+=.-]*/)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe("A description about the update that you're applying to the connector."),
        'connectorProvisioningConfig?': type({
          'lambda?': type(LambdaConnectorProvisioningConfigSchema).and(
            type('unknown').describe(
              'Contains information about the configuration of the lambda which is being registered as the connector.',
            ),
          ),
        }).describe(
          'Contains information about the configuration of the connector being registered.',
        ),
        'clientToken?': type('string')
          .and(/[ -~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateConnectorRegistration</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateConnectorRegistration</code>. The token is active for 8 hours.</p>",
          ),
      }),
    )
    .output(UpdateConnectorRegistrationResponseSchema),
  postUpdateFlow: oc
    .route({
      method: 'POST',
      path: '/update-flow',
      description: ' Updates an existing flow. ',
      successDescription: 'Success',
    })
    .input(
      type({
        flowName: type('string')
          .and(/[a-zA-Z0-9][\w!@#.-]+/)
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
          ),
        'description?': type('string')
          .and(/[\w!@#\-.?,\s]*/)
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(' A description of the flow. '),
        triggerConfig: type({
          'triggerType?': type(TriggerTypeSchema).and(
            type('unknown').describe(
              ' Specifies the type of flow trigger. This can be <code>OnDemand</code>, <code>Scheduled</code>, or <code>Event</code>. ',
            ),
          ),
          'triggerProperties?': type(TriggerPropertiesSchema).and(
            type('unknown').describe(
              ' Specifies the configuration details of a schedule-triggered flow as defined by the user. Currently, these settings only apply to the <code>Scheduled</code> trigger type. ',
            ),
          ),
        }).describe(
          ' The trigger settings that determine how and when Amazon AppFlow runs the specified flow. ',
        ),
        sourceFlowConfig: type({
          'connectorType?': type(ConnectorTypeSchema).and(
            type('unknown').describe(
              ' The type of connector, such as Salesforce, Amplitude, and so on. ',
            ),
          ),
          'apiVersion?': type(ApiVersionSchema).and(
            type('unknown').describe(
              "The API version of the connector when it's used as a source in the flow.",
            ),
          ),
          'connectorProfileName?': type(ConnectorProfileNameSchema).and(
            type('unknown').describe(
              ' The name of the connector profile. This name must be unique for each connector profile in the Amazon Web Services account. ',
            ),
          ),
          'sourceConnectorProperties?': type(SourceConnectorPropertiesSchema).and(
            type('unknown').describe(
              ' Specifies the information that is required to query a particular source connector. ',
            ),
          ),
          'incrementalPullConfig?': type(IncrementalPullConfigSchema).and(
            type('unknown').describe(
              ' Defines the configuration for a scheduled incremental data pull. If a valid configuration is provided, the fields specified in the configuration are used when querying for the incremental data pull. ',
            ),
          ),
        }).describe(
          ' Contains information about the configuration of the source connector used in the flow. ',
        ),
        destinationFlowConfigList: type(DestinationFlowConfigSchema)
          .array()
          .describe(
            ' The configuration that controls how Amazon AppFlow transfers data to the destination connector. ',
          ),
        tasks: type(TaskSchema)
          .array()
          .describe(
            ' A list of tasks that Amazon AppFlow performs while transferring the data in the flow run. ',
          ),
        'metadataCatalogConfig?': type({
          'glueDataCatalog?': type(GlueDataCatalogConfigSchema).and(
            type('unknown').describe(
              'Specifies the configuration that Amazon AppFlow uses when it catalogs your data with the Glue Data Catalog.',
            ),
          ),
        }).describe(
          'Specifies the configuration that Amazon AppFlow uses when it catalogs your data. When Amazon AppFlow catalogs your data, it stores metadata in a data catalog.',
        ),
        'clientToken?': type('string')
          .and(/[ -~]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            "<p>The <code>clientToken</code> parameter is an idempotency token. It ensures that your <code>UpdateFlow</code> request completes only once. You choose the value to pass. For example, if you don't receive a response from your request, you can safely retry the request with the same <code>clientToken</code> parameter value.</p> <p>If you omit a <code>clientToken</code> value, the Amazon Web Services SDK that you are using inserts a value for you. This way, the SDK can safely retry requests multiple times after a network error. You must provide your own value for other use cases.</p> <p>If you specify input parameters that differ from your first request, an error occurs. If you use a different value for <code>clientToken</code>, Amazon AppFlow considers it a new call to <code>UpdateFlow</code>. The token is active for 8 hours.</p>",
          ),
      }),
    )
    .output(UpdateFlowResponseSchema),
}
