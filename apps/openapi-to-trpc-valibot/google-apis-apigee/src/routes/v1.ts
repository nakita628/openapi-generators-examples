import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GoogleApiHttpBodySchema,
  GoogleCloudApigeeV1AddonsConfigSchema,
  GoogleCloudApigeeV1AliasSchema,
  GoogleCloudApigeeV1ApiCategorySchema,
  GoogleCloudApigeeV1ApiProductSchema,
  GoogleCloudApigeeV1ApiProxyRevisionSchema,
  GoogleCloudApigeeV1ApiResponseWrapperSchema,
  GoogleCloudApigeeV1AsyncQuerySchema,
  GoogleCloudApigeeV1AttributeSchema,
  GoogleCloudApigeeV1AttributesSchema,
  GoogleCloudApigeeV1CanaryEvaluationMetricLabelsSchema,
  GoogleCloudApigeeV1ComputeEnvironmentScoresRequestFilterSchema,
  GoogleCloudApigeeV1ComputeEnvironmentScoresResponseSchema,
  GoogleCloudApigeeV1CredentialSchema,
  GoogleCloudApigeeV1CustomReportMetricSchema,
  GoogleCloudApigeeV1CustomReportSchema,
  GoogleCloudApigeeV1DataCollectorSchema,
  GoogleCloudApigeeV1DatastoreConfigSchema,
  GoogleCloudApigeeV1DatastoreSchema,
  GoogleCloudApigeeV1DateRangeSchema,
  GoogleCloudApigeeV1DebugSessionSchema,
  GoogleCloudApigeeV1DeploymentChangeReportSchema,
  GoogleCloudApigeeV1DeploymentSchema,
  GoogleCloudApigeeV1DeveloperAppKeySchema,
  GoogleCloudApigeeV1DeveloperAppSchema,
  GoogleCloudApigeeV1DeveloperBalanceSchema,
  GoogleCloudApigeeV1DeveloperSchema,
  GoogleCloudApigeeV1DeveloperSubscriptionSchema,
  GoogleCloudApigeeV1ExportSchema,
  GoogleCloudApigeeV1GenerateDownloadUrlResponseSchema,
  GoogleCloudApigeeV1GenerateUploadUrlResponseSchema,
  GoogleCloudApigeeV1GraphQLOperationGroupSchema,
  GoogleCloudApigeeV1KeyValueEntrySchema,
  GoogleCloudApigeeV1KeyValueMapSchema,
  GoogleCloudApigeeV1KeystoreSchema,
  GoogleCloudApigeeV1ListApiCategoriesResponseSchema,
  GoogleCloudApigeeV1ListApiProductsResponseSchema,
  GoogleCloudApigeeV1ListApiProxiesResponseSchema,
  GoogleCloudApigeeV1ListArchiveDeploymentsResponseSchema,
  GoogleCloudApigeeV1ListAsyncQueriesResponseSchema,
  GoogleCloudApigeeV1ListCustomReportsResponseSchema,
  GoogleCloudApigeeV1ListDataCollectorsResponseSchema,
  GoogleCloudApigeeV1ListDatastoresResponseSchema,
  GoogleCloudApigeeV1ListDebugSessionsResponseSchema,
  GoogleCloudApigeeV1ListDeploymentsResponseSchema,
  GoogleCloudApigeeV1ListDeveloperAppsResponseSchema,
  GoogleCloudApigeeV1ListDeveloperSubscriptionsResponseSchema,
  GoogleCloudApigeeV1ListEndpointAttachmentsResponseSchema,
  GoogleCloudApigeeV1ListEnvironmentGroupsResponseSchema,
  GoogleCloudApigeeV1ListEnvironmentResourcesResponseSchema,
  GoogleCloudApigeeV1ListExportsResponseSchema,
  GoogleCloudApigeeV1ListInstanceAttachmentsResponseSchema,
  GoogleCloudApigeeV1ListInstancesResponseSchema,
  GoogleCloudApigeeV1ListKeyValueEntriesResponseSchema,
  GoogleCloudApigeeV1ListNatAddressesResponseSchema,
  GoogleCloudApigeeV1ListOfDevelopersResponseSchema,
  GoogleCloudApigeeV1ListOrganizationsResponseSchema,
  GoogleCloudApigeeV1ListRatePlansResponseSchema,
  GoogleCloudApigeeV1ListSecurityIncidentsResponseSchema,
  GoogleCloudApigeeV1ListSecurityProfileRevisionsResponseSchema,
  GoogleCloudApigeeV1ListSecurityProfilesResponseSchema,
  GoogleCloudApigeeV1ListSecurityReportsResponseSchema,
  GoogleCloudApigeeV1ListSharedFlowsResponseSchema,
  GoogleCloudApigeeV1ListTraceConfigOverridesResponseSchema,
  GoogleCloudApigeeV1MetricAggregationSchema,
  GoogleCloudApigeeV1OperationGroupSchema,
  GoogleCloudApigeeV1OrganizationProjectMappingSchema,
  GoogleCloudApigeeV1PropertiesSchema,
  GoogleCloudApigeeV1QueryMetricSchema,
  GoogleCloudApigeeV1QueryTabularStatsResponseSchema,
  GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSchema,
  GoogleCloudApigeeV1RatePlanSchema,
  GoogleCloudApigeeV1RateRangeSchema,
  GoogleCloudApigeeV1ReferenceSchema,
  GoogleCloudApigeeV1ReportInstanceStatusResponseSchema,
  GoogleCloudApigeeV1ReportPropertySchema,
  GoogleCloudApigeeV1ResourceFileSchema,
  GoogleCloudApigeeV1ResourceStatusSchema,
  GoogleCloudApigeeV1RevenueShareRangeSchema,
  GoogleCloudApigeeV1SecurityProfileEnvironmentAssociationSchema,
  GoogleCloudApigeeV1SecurityReportQueryMetricSchema,
  GoogleCloudApigeeV1SecurityReportSchema,
  GoogleCloudApigeeV1SharedFlowRevisionSchema,
  GoogleCloudApigeeV1SubscriptionSchema,
  GoogleCloudApigeeV1SyncAuthorizationSchema,
  GoogleCloudApigeeV1TargetServerSchema,
  GoogleCloudApigeeV1TestDatastoreResponseSchema,
  GoogleCloudApigeeV1TlsInfoSchema,
  GoogleCloudApigeeV1TraceConfigOverrideSchema,
  GoogleCloudApigeeV1TraceSamplingConfigSchema,
  GoogleIamV1PolicySchema,
  GoogleIamV1TestIamPermissionsResponseSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  GoogleProtobufEmptySchema,
  GoogleTypeIntervalSchema,
  GoogleTypeMoneySchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1Organizations: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          parent: v.string(),
          addonsConfig: v.pipe(
            GoogleCloudApigeeV1AddonsConfigSchema,
            v.description('Addon configurations of the Apigee organization.'),
          ),
          analyticsRegion: v.pipe(
            v.string(),
            v.description(
              'Required. DEPRECATED: This field will be deprecated once Apigee supports DRZ. Primary Google Cloud region for analytics data storage. For valid values, see [Create an Apigee organization](https://cloud.google.com/apigee/docs/api-platform/get-started/create-org).',
            ),
          ),
          apiConsumerDataEncryptionKeyName: v.pipe(
            v.string(),
            v.description(
              'Cloud KMS key name used for encrypting API consumer data. Required for US/EU regions when [BillingType](#BillingType) is `SUBSCRIPTION`. When [BillingType](#BillingType) is `EVALUATION` or the region is not US/EU, a Google-Managed encryption key will be used. Format: `projects/*/locations/*/keyRings/*/cryptoKeys/*`',
            ),
          ),
          apiConsumerDataLocation: v.pipe(
            v.string(),
            v.description(
              'This field is needed only for customers with control plane in US or EU. Apigee stores some control plane data only in single region. This field determines which single region Apigee should use. For example: "us-west1" when control plane is in US or "europe-west2" when control plane is in EU.',
            ),
          ),
          apigeeProjectId: v.pipe(
            v.string(),
            v.description(
              'Output only. Apigee Project ID associated with the organization. Use this project to allowlist Apigee in the Service Attachment when using private service connect with Apigee.',
            ),
            v.metadata({ readOnly: true }),
          ),
          attributes: v.pipe(v.array(v.string()), v.description('Not used by Apigee.')),
          authorizedNetwork: v.pipe(
            v.string(),
            v.description(
              'Compute Engine network used for Service Networking to be peered with Apigee runtime instances. See [Getting started with the Service Networking API](https://cloud.google.com/service-infrastructure/docs/service-networking/getting-started). Valid only when [RuntimeType](#RuntimeType) is set to `CLOUD`. The value must be set before the creation of a runtime instance and can be updated only when there are no runtime instances. For example: `default`. Apigee also supports shared VPC (that is, the host network project is not the same as the one that is peering with Apigee). See [Shared VPC overview](https://cloud.google.com/vpc/docs/shared-vpc). To use a shared VPC network, use the following format: `projects/{host-project-id}/{region}/networks/{network-name}`. For example: `projects/my-sharedvpc-host/global/networks/mynetwork` **Note:** Not supported for Apigee hybrid.',
            ),
          ),
          billingType: v.pipe(
            v.picklist(['BILLING_TYPE_UNSPECIFIED', 'SUBSCRIPTION', 'EVALUATION', 'PAYG']),
            v.description(
              'Billing type of the Apigee organization. See [Apigee pricing](https://cloud.google.com/apigee/pricing).',
            ),
          ),
          caCertificate: v.pipe(
            v.string(),
            v.description(
              'Output only. Base64-encoded public certificate for the root CA of the Apigee organization. Valid only when [RuntimeType](#RuntimeType) is `CLOUD`.',
            ),
            v.metadata({ readOnly: true }),
          ),
          controlPlaneEncryptionKeyName: v.pipe(
            v.string(),
            v.description(
              'Cloud KMS key name used for encrypting control plane data that is stored in a multi region. Required when [BillingType](#BillingType) is `SUBSCRIPTION`. When [BillingType](#BillingType) is `EVALUATION`, a Google-Managed encryption key will be used. Format: `projects/*/locations/*/keyRings/*/cryptoKeys/*`',
            ),
          ),
          createdAt: v.pipe(
            v.string(),
            v.description(
              'Output only. Time that the Apigee organization was created in milliseconds since epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
          customerName: v.pipe(v.string(), v.description('Not used by Apigee.')),
          description: v.pipe(v.string(), v.description('Description of the Apigee organization.')),
          displayName: v.pipe(
            v.string(),
            v.description(
              'Display name for the Apigee organization. Unused, but reserved for future use.',
            ),
          ),
          environments: v.pipe(
            v.array(v.string()),
            v.description('Output only. List of environments in the Apigee organization.'),
            v.metadata({ readOnly: true }),
          ),
          expiresAt: v.pipe(
            v.string(),
            v.description(
              'Output only. Time that the Apigee organization is scheduled for deletion.',
            ),
            v.metadata({ readOnly: true }),
          ),
          lastModifiedAt: v.pipe(
            v.string(),
            v.description(
              'Output only. Time that the Apigee organization was last modified in milliseconds since epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
          name: v.pipe(
            v.string(),
            v.description('Output only. Name of the Apigee organization.'),
            v.metadata({ readOnly: true }),
          ),
          portalDisabled: v.pipe(
            v.boolean(),
            v.description('Configuration for the Portals settings.'),
          ),
          projectId: v.pipe(
            v.string(),
            v.description('Output only. Project ID associated with the Apigee organization.'),
            v.metadata({ readOnly: true }),
          ),
          properties: v.pipe(
            GoogleCloudApigeeV1PropertiesSchema,
            v.description('Properties defined in the Apigee organization profile.'),
          ),
          runtimeDatabaseEncryptionKeyName: v.pipe(
            v.string(),
            v.description(
              'Cloud KMS key name used for encrypting the data that is stored and replicated across runtime instances. Update is not allowed after the organization is created. Required when [RuntimeType](#RuntimeType) is `CLOUD`. If not specified when [RuntimeType](#RuntimeType) is `TRIAL`, a Google-Managed encryption key will be used. For example: "projects/foo/locations/us/keyRings/bar/cryptoKeys/baz". **Note:** Not supported for Apigee hybrid.',
            ),
          ),
          runtimeType: v.pipe(
            v.picklist(['RUNTIME_TYPE_UNSPECIFIED', 'CLOUD', 'HYBRID']),
            v.description(
              'Required. Runtime type of the Apigee organization based on the Apigee subscription purchased.',
            ),
          ),
          state: v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'DELETING', 'UPDATING']),
            v.description(
              'Output only. State of the organization. Values other than ACTIVE means the resource is not ready to use.',
            ),
            v.metadata({ readOnly: true }),
          ),
          subscriptionType: v.pipe(
            v.picklist(['SUBSCRIPTION_TYPE_UNSPECIFIED', 'PAID', 'TRIAL']),
            v.description(
              'Output only. DEPRECATED: This will eventually be replaced by BillingType. Subscription type of the Apigee organization. Valid values include trial (free, limited, and for evaluation purposes only) or paid (full subscription has been purchased). See [Apigee pricing](https://cloud.google.com/apigee/pricing/).',
            ),
            v.metadata({ readOnly: true }),
          ),
          type: v.pipe(
            v.picklist(['TYPE_UNSPECIFIED', 'TYPE_TRIAL', 'TYPE_PAID', 'TYPE_INTERNAL']),
            v.description('Not used by Apigee.'),
          ),
        }),
      ),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InstanceReportStatus: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        instance: v.string(),
        instanceUid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A unique ID for the instance which is guaranteed to be unique in case the user installs multiple hybrid runtimes with the same instance ID.',
            ),
          ),
        ),
        reportTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The time the report was generated in the runtime. Used to prevent an old status from overwriting a newer one. An instance should space out it's status reports so that clock skew does not play a factor.",
            ),
          ),
        ),
        resources: v.optional(
          v.pipe(
            v.array(GoogleCloudApigeeV1ResourceStatusSchema),
            v.description('Status for config resources'),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1ReportInstanceStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        format: v.optional(v.picklist(['INGRESS_CONFIG_VIEW_UNSPECIFIED', 'BASIC', 'FULL'])),
        envgroupHostname: v.optional(v.string()),
        filter: v.optional(v.string()),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
        realtime: v.optional(v.boolean()),
        select: v.optional(v.string()),
        sort: v.optional(v.string()),
        sortby: v.optional(v.string()),
        timeRange: v.optional(v.string()),
        timeUnit: v.optional(v.string()),
        topk: v.optional(v.string()),
        tsAscending: v.optional(v.boolean()),
        tzo: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudApigeeV1ApiCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        ignoreExpiryValidation: v.optional(v.boolean()),
        ignoreNewlineValidation: v.optional(v.boolean()),
        chartType: v.optional(
          v.pipe(v.string(), v.description('This field contains the chart type for the report')),
        ),
        comments: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Legacy field: not used. This field contains a list of comments associated with custom report',
            ),
          ),
        ),
        createdAt: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Unix time when the app was created json key: createdAt'),
            v.metadata({ readOnly: true }),
          ),
        ),
        dimensions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('This contains the list of dimensions for the report'),
          ),
        ),
        displayName: v.optional(
          v.pipe(v.string(), v.description('This is the display name for the report')),
        ),
        environment: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Environment name'),
            v.metadata({ readOnly: true }),
          ),
        ),
        filter: v.optional(
          v.pipe(v.string(), v.description('This field contains the filter expression')),
        ),
        fromTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Legacy field: not used. Contains the from time for the report'),
          ),
        ),
        lastModifiedAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Modified time of this entity as milliseconds since epoch. json key: lastModifiedAt',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        lastViewedAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Last viewed time of this entity as milliseconds since epoch',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Legacy field: not used This field contains the limit for the result retrieved',
            ),
          ),
        ),
        metrics: v.optional(
          v.pipe(
            v.array(GoogleCloudApigeeV1CustomReportMetricSchema),
            v.description('Required. This contains the list of metrics'),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.description('Legacy field: not used. This field contains the offset for the data'),
          ),
        ),
        organization: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Organization name'),
            v.metadata({ readOnly: true }),
          ),
        ),
        properties: v.optional(
          v.pipe(
            v.array(GoogleCloudApigeeV1ReportPropertySchema),
            v.description('This field contains report properties such as ui metadata etc.'),
          ),
        ),
        sortByCols: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Legacy field: not used much. Contains the list of sort by columns'),
          ),
        ),
        sortOrder: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Legacy field: not used much. Contains the sort order for the sort columns',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Legacy field: not used. This field contains a list of tags associated with custom report',
            ),
          ),
        ),
        timeUnit: v.optional(
          v.pipe(
            v.string(),
            v.description('This field contains the time unit of aggregation for the report'),
          ),
        ),
        toTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Legacy field: not used. Contains the end time for the report'),
          ),
        ),
        topk: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Legacy field: not used. This field contains the top k parameter value for restricting the result',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1CustomReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        validate: v.optional(v.boolean()),
        contentType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The HTTP Content-Type header value specifying the content type of the body.',
            ),
          ),
        ),
        data: v.optional(
          v.pipe(v.string(), v.description('The HTTP request/response body as raw binary.')),
        ),
        extensions: v.optional(
          v.pipe(
            v.array(
              v.record(
                v.string(),
                v.pipe(
                  v.any(),
                  v.description('Properties of the object. Contains field @type with type URL.'),
                ),
              ),
            ),
            v.description(
              'Application specific response metadata. Must be set in the first response for streaming APIs.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1SharedFlowRevisionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        retention: v.optional(v.picklist(['DELETION_RETENTION_UNSPECIFIED', 'MINIMUM'])),
      }),
    )
    .output(GoogleCloudApigeeV1ApiResponseWrapperSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        updateMask: v.optional(v.string()),
        id: v.optional(v.pipe(v.string(), v.description('ID of the category (a UUID).'))),
        siteId: v.optional(v.pipe(v.string(), v.description('Name of the portal.'))),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Time the category was last modified in milliseconds since epoch.'),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1ApiCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameAttributes: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        attribute: v.optional(
          v.pipe(v.array(GoogleCloudApigeeV1AttributeSchema), v.description('List of attributes.')),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1AttributesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameCertificate: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(GoogleApiHttpBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameCsr: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(GoogleApiHttpBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1NameData: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameDeployments: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(GoogleCloudApigeeV1DeploymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameDeployments: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        override: v.optional(v.boolean()),
        serviceAccount: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudApigeeV1DeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1NameDeployments: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        sequencedRollout: v.optional(v.boolean()),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameDeploymentsGenerateDeployChangeReport: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        override: v.optional(v.boolean()),
      }),
    )
    .output(GoogleCloudApigeeV1DeploymentChangeReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameDeploymentsGenerateUndeployChangeReport: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(GoogleCloudApigeeV1DeploymentChangeReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameOperations: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleLongrunningListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameActivate: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameAdjust: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        adjustment: v.optional(
          v.pipe(
            GoogleTypeMoneySchema,
            v.description(
              '* A positive value of `adjustment` means that that the API provider wants to adjust the balance for an under-charged developer i.e. the balance of the developer will decrease. * A negative value of `adjustment` means that that the API provider wants to adjust the balance for an over-charged developer i.e. the balance of the developer will increase.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1DeveloperBalanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameCredit: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        transactionAmount: v.optional(
          v.pipe(
            GoogleTypeMoneySchema,
            v.description(
              'The amount of money to be credited. The wallet corresponding to the currency specified within `transaction_amount` will be updated. For example, if you specified `currency_code` within `transaction_amount` as "USD", then the amount would be added to the wallet which has the "USD" currency or if no such wallet exists, a new wallet will be created with the "USD" currency.',
            ),
          ),
        ),
        transactionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Each transaction_id uniquely identifies a credit balance request. If multiple requests are received with the same transaction_id, only one of them will be considered.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1DeveloperBalanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameExpire: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(GoogleCloudApigeeV1DeveloperSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameGenerateDownloadUrl: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(GoogleCloudApigeeV1GenerateDownloadUrlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameGetProjectMapping: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(GoogleCloudApigeeV1OrganizationProjectMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameGetSyncAuthorization: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(GoogleCloudApigeeV1SyncAuthorizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameListRevisions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudApigeeV1ListSecurityProfileRevisionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameSetSyncAuthorization: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Entity tag (ETag) used for optimistic concurrency control as a way to help prevent simultaneous updates from overwriting each other. For example, when you call [getSyncAuthorization](organizations/getSyncAuthorization) an ETag is returned in the response. Pass that ETag when calling the [setSyncAuthorization](organizations/setSyncAuthorization) to ensure that you are updating the correct version. If you don't pass the ETag in the call to `setSyncAuthorization`, then the existing authorization is overwritten indiscriminately. **Note**: We strongly recommend that you use the ETag in the read-modify-write cycle to avoid race conditions.",
            ),
          ),
        ),
        identities: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Required. Array of service accounts to grant access to control plane resources, each specified using the following format: `serviceAccount:` service-account-name. The service-account-name is formatted like an email address. For example: `my-synchronizer-manager-service_account@my_project_id.iam.gserviceaccount.com` You might specify multiple service accounts, for example, if you have multiple environments and wish to assign a unique service account to each one. The service accounts must have **Apigee Synchronizer Manager** role. See also [Create service accounts](https://cloud.google.com/apigee/docs/hybrid/latest/sa-about#create-the-service-accounts).',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1SyncAuthorizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrgenvSecurityStatsQueryTabularStats: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        orgenv: v.string(),
        dimensions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Required. List of dimension names to group the aggregations by.'),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Filter further on specific dimension values. Follows the same grammar as custom report's filter expressions. Example, apiproxy eq 'foobar'. https://cloud.google.com/apigee/docs/api-platform/analytics/analytics-reference#filters",
            ),
          ),
        ),
        metrics: v.optional(
          v.pipe(
            v.array(GoogleCloudApigeeV1MetricAggregationSchema),
            v.description('Required. List of metrics and their aggregations.'),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Page size represents the number of rows.'),
          ),
        ),
        pageToken: v.optional(v.pipe(v.string(), v.description('Identifies a sequence of rows.'))),
        timeRange: v.optional(
          v.pipe(GoogleTypeIntervalSchema, v.description('Time range for the stats.')),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1QueryTabularStatsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrgenvSecurityStatsQueryTimeSeriesStats: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        orgenv: v.string(),
        dimensions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of dimension names to group the aggregations by. If no dimensions are passed, a single trend line representing the requested metric aggregations grouped by environment is returned.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Filter further on specific dimension values. Follows the same grammar as custom report's filter expressions. Example, apiproxy eq 'foobar'. https://cloud.google.com/apigee/docs/api-platform/analytics/analytics-reference#filters",
            ),
          ),
        ),
        metrics: v.optional(
          v.pipe(
            v.array(GoogleCloudApigeeV1MetricAggregationSchema),
            v.description('Required. List of metrics and their aggregations.'),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Page size represents the number of time series sequences, one per unique set of dimensions and their values.',
            ),
          ),
        ),
        pageToken: v.optional(
          v.pipe(
            v.string(),
            v.description('Page token stands for a specific collection of time series sequences.'),
          ),
        ),
        timeRange: v.optional(
          v.pipe(GoogleTypeIntervalSchema, v.description('Required. Time range for the stats.')),
        ),
        timestampOrder: v.optional(
          v.pipe(
            v.picklist(['ORDER_UNSPECIFIED', 'ASCENDING', 'DESCENDING']),
            v.description(
              'Order the sequences in increasing or decreasing order of timestamps. Default is descending order of timestamps (latest first).',
            ),
          ),
        ),
        windowSize: v.optional(
          v.pipe(
            v.picklist(['WINDOW_SIZE_UNSPECIFIED', 'MINUTE', 'HOUR', 'DAY', 'MONTH']),
            v.description('Time buckets to group the stats by.'),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1QueryTimeSeriesStatsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrgSetAddons: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        org: v.string(),
        addonsConfig: v.optional(
          v.pipe(
            GoogleCloudApigeeV1AddonsConfigSchema,
            v.description('Required. Add-on configurations.'),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Parent: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
      }),
    )
    .output(GoogleCloudApigeeV1ListOrganizationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAliases: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        _password: v.optional(v.string()),
        alias: v.optional(v.string()),
        format: v.optional(v.string()),
        ignoreExpiryValidation: v.optional(v.boolean()),
        ignoreNewlineValidation: v.optional(v.boolean()),
        contentType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The HTTP Content-Type header value specifying the content type of the body.',
            ),
          ),
        ),
        data: v.optional(
          v.pipe(v.string(), v.description('The HTTP request/response body as raw binary.')),
        ),
        extensions: v.optional(
          v.pipe(
            v.array(
              v.record(
                v.string(),
                v.pipe(
                  v.any(),
                  v.description('Properties of the object. Contains field @type with type URL.'),
                ),
              ),
            ),
            v.description(
              'Application specific response metadata. Must be set in the first response for streaming APIs.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1AliasSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentAnalyticsDatastores: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        targetType: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudApigeeV1ListDatastoresResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAnalyticsDatastores: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Datastore create time, in milliseconds since the epoch of 1970-01-01T00:00:00Z',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        datastoreConfig: v.optional(
          v.pipe(
            GoogleCloudApigeeV1DatastoreConfigSchema,
            v.description('Datastore Configurations.'),
          ),
        ),
        displayName: v.optional(v.pipe(v.string(), v.description('Required. Display name in UI'))),
        lastUpdateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Datastore last update time, in milliseconds since the epoch of 1970-01-01T00:00:00Z',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        org: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Organization that the datastore belongs to'),
            v.metadata({ readOnly: true }),
          ),
        ),
        self: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Resource link of Datastore. Example: `/organizations/{org}/analytics/datastores/{uuid}`',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        targetType: v.optional(
          v.pipe(
            v.string(),
            v.description('Destination storage type. Supported types `gcs` or `bigquery`.'),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1DatastoreSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAnalyticsDatastoresTest: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Datastore create time, in milliseconds since the epoch of 1970-01-01T00:00:00Z',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        datastoreConfig: v.optional(
          v.pipe(
            GoogleCloudApigeeV1DatastoreConfigSchema,
            v.description('Datastore Configurations.'),
          ),
        ),
        displayName: v.optional(v.pipe(v.string(), v.description('Required. Display name in UI'))),
        lastUpdateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Datastore last update time, in milliseconds since the epoch of 1970-01-01T00:00:00Z',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        org: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Organization that the datastore belongs to'),
            v.metadata({ readOnly: true }),
          ),
        ),
        self: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Resource link of Datastore. Example: `/organizations/{org}/analytics/datastores/{uuid}`',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        targetType: v.optional(
          v.pipe(
            v.string(),
            v.description('Destination storage type. Supported types `gcs` or `bigquery`.'),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1TestDatastoreResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentAnalyticsExports: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
      }),
    )
    .output(GoogleCloudApigeeV1ListExportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAnalyticsExports: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        csvDelimiter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Delimiter used in the CSV file, if `outputFormat` is set to `csv`. Defaults to the `,` (comma) character. Supported delimiter characters include comma (`,`), pipe (`|`), and tab (`\\t`).',
            ),
          ),
        ),
        datastoreName: v.optional(
          v.pipe(v.string(), v.description('Required. Name of the preconfigured datastore.')),
        ),
        dateRange: v.optional(
          v.pipe(
            GoogleCloudApigeeV1DateRangeSchema,
            v.description('Required. Date range of the data to export.'),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Optional. Description of the export job.')),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('Required. Display name of the export job.')),
        ),
        outputFormat: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Output format of the export. Valid values include: `csv` or `json`. Defaults to `json`. Note: Configure the delimiter for CSV output using the `csvDelimiter` property.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1ExportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentApicategories: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
      }),
    )
    .output(GoogleCloudApigeeV1ListApiCategoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentApicategories: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        id: v.optional(v.pipe(v.string(), v.description('ID of the category (a UUID).'))),
        name: v.optional(v.pipe(v.string(), v.description('Name of the category.'))),
        siteId: v.optional(v.pipe(v.string(), v.description('Name of the portal.'))),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Time the category was last modified in milliseconds since epoch.'),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1ApiCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentApiproducts: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        attributename: v.optional(v.string()),
        attributevalue: v.optional(v.string()),
        count: v.optional(v.string()),
        expand: v.optional(v.boolean()),
        startKey: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudApigeeV1ListApiProductsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentApiproducts: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        apiResources: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Comma-separated list of API resources to be bundled in the API product. By default, the resource paths are mapped from the `proxy.pathsuffix` variable. The proxy path suffix is defined as the URI fragment following the ProxyEndpoint base path. For example, if the `apiResources` element is defined to be `/forecastrss` and the base path defined for the API proxy is `/weather`, then only requests to `/weather/forecastrss` are permitted by the API product. You can select a specific path, or you can select all subpaths with the following wildcard: - `/**`: Indicates that all sub-URIs are included. - `/*` : Indicates that only URIs one level down are included. By default, / supports the same resources as /** as well as the base path defined by the API proxy. For example, if the base path of the API proxy is `/v1/weatherapikey`, then the API product supports requests to `/v1/weatherapikey` and to any sub-URIs, such as `/v1/weatherapikey/forecastrss`, `/v1/weatherapikey/region/CA`, and so on. For more information, see Managing API products.',
            ),
          ),
        ),
        approvalType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Flag that specifies how API keys are approved to access the APIs defined by the API product. If set to `manual`, the consumer key is generated and returned in "pending" state. In this case, the API keys won\'t work until they have been explicitly approved. If set to `auto`, the consumer key is generated and returned in "approved" state and can be used immediately. **Note:** Typically, `auto` is used to provide access to free or trial API products that provide limited quota or capabilities.',
            ),
          ),
        ),
        attributes: v.optional(
          v.pipe(
            v.array(GoogleCloudApigeeV1AttributeSchema),
            v.description(
              'Array of attributes that may be used to extend the default API product profile with customer-specific metadata. You can specify a maximum of 18 attributes. Use this property to specify the access level of the API product as either `public`, `private`, or `internal`. Only products marked `public` are available to developers in the Apigee developer portal. For example, you can set a product to `internal` while it is in development and then change access to `public` when it is ready to release on the portal. API products marked as `private` do not appear on the portal, but can be accessed by external developers.',
            ),
          ),
        ),
        createdAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Response only. Creation time of this environment as milliseconds since epoch.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Description of the API product. Include key information about the API product that is not captured by other fields.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name displayed in the UI or developer portal to developers registering for API access.',
            ),
          ),
        ),
        environments: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Comma-separated list of environment names to which the API product is bound. Requests to environments that are not listed are rejected. By specifying one or more environments, you can bind the resources listed in the API product to a specific environment, preventing developers from accessing those resources through API proxies deployed in another environment. This setting is used, for example, to prevent resources associated with API proxies in `prod` from being accessed by API proxies deployed in `test`.',
            ),
          ),
        ),
        graphqlOperationGroup: v.optional(
          v.pipe(
            GoogleCloudApigeeV1GraphQLOperationGroupSchema,
            v.description(
              'Configuration used to group Apigee proxies or remote services with graphQL operation name, graphQL operation type and quotas. This grouping allows us to precisely set quota for a particular combination of graphQL name and operation type for a particular proxy request. If graphQL name is not set, this would imply quota will be applied on all graphQL requests matching the operation type.',
            ),
          ),
        ),
        lastModifiedAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Response only. Modified time of this environment as milliseconds since epoch.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Internal name of the API product. Characters you can use in the name are restricted to: `A-Z0-9._\\-$ %`. **Note:** The internal name cannot be edited when updating the API product.',
            ),
          ),
        ),
        operationGroup: v.optional(
          v.pipe(
            GoogleCloudApigeeV1OperationGroupSchema,
            v.description(
              'Configuration used to group Apigee proxies or remote services with resources, method types, and quotas. The resource refers to the resource URI (excluding the base path). With this grouping, the API product creator is able to fine-tune and give precise control over which REST methods have access to specific resources and how many calls can be made (using the `quota` setting). **Note:** The `api_resources` setting cannot be specified for both the API product and operation group; otherwise the call will fail.',
            ),
          ),
        ),
        proxies: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Comma-separated list of API proxy names to which this API product is bound. By specifying API proxies, you can associate resources in the API product with specific API proxies, preventing developers from accessing those resources through other API proxies. Apigee rejects requests to API proxies that are not listed. **Note:** The API proxy names must already exist in the specified environment as they will be validated upon creation.',
            ),
          ),
        ),
        quota: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Number of request messages permitted per app by this API product for the specified `quotaInterval` and `quotaTimeUnit`. For example, a `quota` of 50, for a `quotaInterval` of 12 and a `quotaTimeUnit` of hours means 50 requests are allowed every 12 hours.',
            ),
          ),
        ),
        quotaCounterScope: v.optional(
          v.pipe(
            v.picklist(['QUOTA_COUNTER_SCOPE_UNSPECIFIED', 'PROXY', 'OPERATION']),
            v.description(
              'Scope of the quota decides how the quota counter gets applied and evaluate for quota violation. If the Scope is set as PROXY, then all the operations defined for the APIproduct that are associated with the same proxy will share the same quota counter set at the APIproduct level, making it a global counter at a proxy level. If the Scope is set as OPERATION, then each operations get the counter set at the API product dedicated, making it a local counter. Note that, the QuotaCounterScope applies only when an operation does not have dedicated quota set for itself.',
            ),
          ),
        ),
        quotaInterval: v.optional(
          v.pipe(
            v.string(),
            v.description('Time interval over which the number of request messages is calculated.'),
          ),
        ),
        quotaTimeUnit: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Time unit defined for the `quotaInterval`. Valid values include `minute`, `hour`, `day`, or `month`.',
            ),
          ),
        ),
        scopes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Comma-separated list of OAuth scopes that are validated at runtime. Apigee validates that the scopes in any access token presented match the scopes defined in the OAuth policy associated with the API product.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1ApiProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentApis: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        includeMetaData: v.optional(v.boolean()),
        includeRevisions: v.optional(v.boolean()),
      }),
    )
    .output(GoogleCloudApigeeV1ListApiProxiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentApis: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        action: v.optional(v.string()),
        name: v.optional(v.string()),
        validate: v.optional(v.boolean()),
        contentType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The HTTP Content-Type header value specifying the content type of the body.',
            ),
          ),
        ),
        data: v.optional(
          v.pipe(v.string(), v.description('The HTTP request/response body as raw binary.')),
        ),
        extensions: v.optional(
          v.pipe(
            v.array(
              v.record(
                v.string(),
                v.pipe(
                  v.any(),
                  v.description('Properties of the object. Contains field @type with type URL.'),
                ),
              ),
            ),
            v.description(
              'Application specific response metadata. Must be set in the first response for streaming APIs.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1ApiProxyRevisionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentApps: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        count: v.optional(v.string()),
        expand: v.optional(v.boolean()),
        shallowExpand: v.optional(v.boolean()),
        startKey: v.optional(v.string()),
        includeCred: v.optional(v.boolean()),
        keyStatus: v.optional(v.string()),
        rows: v.optional(v.string()),
        status: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudApigeeV1ListDeveloperAppsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentApps: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        apiProducts: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('List of API products associated with the developer app.'),
          ),
        ),
        appFamily: v.optional(v.pipe(v.string(), v.description('Developer app family.'))),
        appId: v.optional(v.pipe(v.string(), v.description('ID of the developer app.'))),
        attributes: v.optional(
          v.pipe(
            v.array(GoogleCloudApigeeV1AttributeSchema),
            v.description('List of attributes for the developer app.'),
          ),
        ),
        callbackUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Callback URL used by OAuth 2.0 authorization servers to communicate authorization codes back to developer apps.',
            ),
          ),
        ),
        createdAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Time the developer app was created in milliseconds since epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        credentials: v.optional(
          v.pipe(
            v.array(GoogleCloudApigeeV1CredentialSchema),
            v.description(
              'Output only. Set of credentials for the developer app consisting of the consumer key/secret pairs associated with the API products.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        developerId: v.optional(v.pipe(v.string(), v.description('ID of the developer.'))),
        keyExpiresIn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Expiration time, in milliseconds, for the consumer key that is generated for the developer app. If not set or left to the default value of `-1`, the API key never expires. The expiration time can't be updated after it is set.",
            ),
          ),
        ),
        lastModifiedAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Time the developer app was modified in milliseconds since epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Name of the developer app.'))),
        scopes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Scopes to apply to the developer app. The specified scopes must already exist for the API product that you associate with the developer app.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Status of the credential. Valid values include `approved` or `revoked`.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1DeveloperAppSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentArchiveDeployments: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudApigeeV1ListArchiveDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentArchiveDeployments: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        createdAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time at which the Archive Deployment was created in milliseconds since the epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        gcsUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Input only. The Google Cloud Storage signed URL returned from GenerateUploadUrl and used to upload the Archive zip file.',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'User-supplied key-value pairs used to organize ArchiveDeployments. Label keys must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: \\p{Ll}\\p{Lo}{0,62} Label values must be between 1 and 63 characters long, have a UTF-8 encoding of maximum 128 bytes, and must conform to the following PCRE regular expression: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} No more than 64 labels can be associated with a given store.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the Archive Deployment in the following format: `organizations/{org}/environments/{env}/archiveDeployments/{id}`.',
            ),
          ),
        ),
        operation: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. A reference to the LRO that created this Archive Deployment in the following format: `organizations/{org}/operations/{id}`',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        updatedAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time at which the Archive Deployment was updated in milliseconds since the epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentArchiveDeploymentsGenerateUploadUrl: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
      }),
    )
    .output(GoogleCloudApigeeV1GenerateUploadUrlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentAttachments: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudApigeeV1ListInstanceAttachmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAttachments: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        createdAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Time the attachment was created in milliseconds since epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        environment: v.optional(
          v.pipe(v.string(), v.description('ID of the attached environment.')),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. ID of the attachment.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentAttributes: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
      }),
    )
    .output(GoogleCloudApigeeV1AttributesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAttributes: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        attribute: v.optional(
          v.pipe(v.array(GoogleCloudApigeeV1AttributeSchema), v.description('List of attributes.')),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1AttributesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentCanaryevaluations: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        control: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. The stable version that is serving requests.'),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Create time of the canary evaluation.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        endTime: v.optional(
          v.pipe(v.string(), v.description("Required. End time for the evaluation's analysis.")),
        ),
        metricLabels: v.optional(
          v.pipe(
            GoogleCloudApigeeV1CanaryEvaluationMetricLabelsSchema,
            v.description(
              'Required. Labels used to filter the metrics used for a canary evaluation.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Name of the canary evalution.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        startTime: v.optional(
          v.pipe(
            v.string(),
            v.description("Required. Start time for the canary evaluation's analysis."),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'RUNNING', 'SUCCEEDED']),
            v.description('Output only. The current state of the canary evaluation.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        treatment: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. The newer version that is serving requests.'),
          ),
        ),
        verdict: v.optional(
          v.pipe(
            v.picklist(['VERDICT_UNSPECIFIED', 'NONE', 'FAIL', 'PASS']),
            v.description(
              'Output only. The resulting verdict of the canary evaluations: NONE, PASS, or FAIL.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentDatacollectors: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudApigeeV1ListDataCollectorsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentDatacollectors: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        dataCollectorId: v.optional(v.string()),
        createdAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time at which the data collector was created in milliseconds since the epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A description of the data collector.')),
        ),
        lastModifiedAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time at which the Data Collector was last updated in milliseconds since the epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('ID of the data collector. Must begin with `dc_`.')),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['TYPE_UNSPECIFIED', 'INTEGER', 'FLOAT', 'STRING', 'BOOLEAN', 'DATETIME']),
            v.description('Immutable. The type of data this data collector will collect.'),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1DataCollectorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentDebugsessions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudApigeeV1ListDebugSessionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentDebugsessions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        timeout: v.optional(v.string()),
        count: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Optional. The number of request to be traced. Min = 1, Max = 15, Default = 10.',
            ),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The first transaction creation timestamp, recorded by UAP.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. A conditional statement which is evaluated against the request message to determine if it should be traced. Syntax matches that of on API Proxy bundle flow Condition.',
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('A unique ID for this DebugSession.'))),
        tracesize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Optional. The maximum number of bytes captured from the response payload. Min = 0, Max = 5120, Default = 5120.',
            ),
          ),
        ),
        validity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              "Optional. The length of time, in seconds, that this debug session is valid, starting from when it's received in the control plane. Min = 1, Max = 15, Default = 10.",
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1DebugSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentDeployments: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        sharedFlows: v.optional(v.boolean()),
      }),
    )
    .output(GoogleCloudApigeeV1ListDeploymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentDevelopers: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        app: v.optional(v.string()),
        count: v.optional(v.string()),
        expand: v.optional(v.boolean()),
        ids: v.optional(v.string()),
        includeCompany: v.optional(v.boolean()),
        startKey: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudApigeeV1ListOfDevelopersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentDevelopers: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        accessType: v.optional(v.pipe(v.string(), v.description('Access type.'))),
        appFamily: v.optional(v.pipe(v.string(), v.description('Developer app family.'))),
        apps: v.optional(
          v.pipe(v.array(v.string()), v.description('List of apps associated with the developer.')),
        ),
        attributes: v.optional(
          v.pipe(
            v.array(GoogleCloudApigeeV1AttributeSchema),
            v.description(
              'Optional. Developer attributes (name/value pairs). The custom attribute limit is 18.',
            ),
          ),
        ),
        companies: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('List of companies associated with the developer.'),
          ),
        ),
        createdAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Time at which the developer was created in milliseconds since epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        developerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'ID of the developer. **Note**: IDs are generated internally by Apigee and are not guaranteed to stay the same over time.',
            ),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Email address of the developer. This value is used to uniquely identify the developer in Apigee hybrid. Note that the email address has to be in lowercase only.',
            ),
          ),
        ),
        firstName: v.optional(
          v.pipe(v.string(), v.description('Required. First name of the developer.')),
        ),
        lastModifiedAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Time at which the developer was last modified in milliseconds since epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        lastName: v.optional(
          v.pipe(v.string(), v.description('Required. Last name of the developer.')),
        ),
        organizationName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Name of the Apigee organization in which the developer resides.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Status of the developer. Valid values are `active` and `inactive`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        userName: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. User name of the developer. Not used by Apigee hybrid.'),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1DeveloperSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentEndpointAttachments: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudApigeeV1ListEndpointAttachmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentEndpointAttachments: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        endpointAttachmentId: v.optional(v.string()),
        connectionState: v.optional(
          v.pipe(
            v.picklist([
              'CONNECTION_STATE_UNSPECIFIED',
              'UNAVAILABLE',
              'PENDING',
              'ACCEPTED',
              'REJECTED',
              'CLOSED',
              'FROZEN',
              'NEEDS_ATTENTION',
            ]),
            v.description(
              'Output only. State of the endpoint attachment connection to the service attachment.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        host: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Host that can be used in either the HTTP target endpoint directly or as the host in target server.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        location: v.optional(
          v.pipe(v.string(), v.description('Required. Location of the endpoint attachment.')),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the endpoint attachment. Use the following structure in your request: `organizations/{org}/endpointAttachments/{endpoint_attachment}`',
            ),
          ),
        ),
        serviceAttachment: v.optional(
          v.pipe(v.string(), v.description('Format: projects/*/regions/*/serviceAttachments/*')),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'DELETING', 'UPDATING']),
            v.description(
              'Output only. State of the endpoint attachment. Values other than `ACTIVE` mean the resource is not ready to use.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentEntries: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudApigeeV1ListKeyValueEntriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentEntries: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Resource URI that can be used to identify the scope of the key value map entries.',
            ),
          ),
        ),
        value: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Data or payload that is being retrieved and associated with the unique key.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1KeyValueEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentEnvgroups: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudApigeeV1ListEnvironmentGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentEnvgroups: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        name: v.optional(v.string()),
        createdAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time at which the environment group was created as milliseconds since epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        hostnames: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Required. Host names for this environment group.'),
          ),
        ),
        lastModifiedAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time at which the environment group was last updated as milliseconds since epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'DELETING', 'UPDATING']),
            v.description(
              'Output only. State of the environment group. Values other than ACTIVE means the resource is not ready to use.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentEnvironments: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        name: v.optional(v.string()),
        attachTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The time when environment was attached to the security profile.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        securityProfileRevisionId: v.optional(
          v.pipe(v.string(), v.description('Revision ID of the security profile.')),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1SecurityProfileEnvironmentAssociationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentHostQueries: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        dataset: v.optional(v.string()),
        envgroupHostname: v.optional(v.string()),
        from: v.optional(v.string()),
        inclQueriesWithoutReport: v.optional(v.string()),
        status: v.optional(v.string()),
        submittedBy: v.optional(v.string()),
        to: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudApigeeV1ListAsyncQueriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentHostQueries: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        csvDelimiter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Delimiter used in the CSV file, if `outputFormat` is set to `csv`. Defaults to the `,` (comma) character. Supported delimiter characters include comma (`,`), pipe (`|`), and tab (`\\t`).',
            ),
          ),
        ),
        dimensions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of dimensions. https://docs.apigee.com/api-platform/analytics/analytics-reference#dimensions',
            ),
          ),
        ),
        envgroupHostname: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Hostname needs to be specified if query intends to run at host level. This field is only allowed when query is submitted by CreateHostAsyncQuery where analytics data will be grouped by organization and hostname.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean expression that can be used to filter data. Filter expressions can be combined using AND/OR terms and should be fully parenthesized to avoid ambiguity. See Analytics metrics, dimensions, and filters reference https://docs.apigee.com/api-platform/analytics/analytics-reference for more information on the fields available to filter on. For more information on the tokens that you use to build filter expressions, see Filter expression syntax. https://docs.apigee.com/api-platform/analytics/asynch-reports-api#filter-expression-syntax',
            ),
          ),
        ),
        groupByTimeUnit: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Time unit used to group the result set. Valid values include: second, minute, hour, day, week, or month. If a query includes groupByTimeUnit, then the result is an aggregation based on the specified time unit and the resultant timestamp does not include milliseconds precision. If a query omits groupByTimeUnit, then the resultant timestamp includes milliseconds precision.',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Maximum number of rows that can be returned in the result.'),
          ),
        ),
        metrics: v.optional(
          v.pipe(
            v.array(GoogleCloudApigeeV1QueryMetricSchema),
            v.description('A list of Metrics.'),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Asynchronous Query Name.'))),
        outputFormat: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Valid values include: `csv` or `json`. Defaults to `json`. Note: Configure the delimiter for CSV output using the csvDelimiter property.',
            ),
          ),
        ),
        reportDefinitionId: v.optional(
          v.pipe(v.string(), v.description('Asynchronous Report ID.')),
        ),
        timeRange: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Required. Time range for the query. Can use the following predefined strings to specify the time range: `last60minutes` `last24hours` `last7days` Or, specify the timeRange as a structure describing start and end timestamps in the ISO format: yyyy-mm-ddThh:mm:ssZ. Example: "timeRange": { "start": "2018-07-29T00:13:00Z", "end": "2018-08-01T00:18:00Z" }',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1AsyncQuerySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentHostSecurityReports: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        dataset: v.optional(v.string()),
        envgroupHostname: v.optional(v.string()),
        from: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        status: v.optional(v.string()),
        submittedBy: v.optional(v.string()),
        to: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudApigeeV1ListSecurityReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentHostSecurityReports: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        csvDelimiter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Delimiter used in the CSV file, if `outputFormat` is set to `csv`. Defaults to the `,` (comma) character. Supported delimiter characters include comma (`,`), pipe (`|`), and tab (`\\t`).',
            ),
          ),
        ),
        dimensions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of dimensions. https://docs.apigee.com/api-platform/analytics/analytics-reference#dimensions',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description('Security Report display name which users can specify.'),
          ),
        ),
        envgroupHostname: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Hostname needs to be specified if query intends to run at host level. This field is only allowed when query is submitted by CreateHostSecurityReport where analytics data will be grouped by organization and hostname.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean expression that can be used to filter data. Filter expressions can be combined using AND/OR terms and should be fully parenthesized to avoid ambiguity. See Analytics metrics, dimensions, and filters reference https://docs.apigee.com/api-platform/analytics/analytics-reference for more information on the fields available to filter on. For more information on the tokens that you use to build filter expressions, see Filter expression syntax. https://docs.apigee.com/api-platform/analytics/asynch-reports-api#filter-expression-syntax',
            ),
          ),
        ),
        groupByTimeUnit: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Time unit used to group the result set. Valid values include: second, minute, hour, day, week, or month. If a query includes groupByTimeUnit, then the result is an aggregation based on the specified time unit and the resultant timestamp does not include milliseconds precision. If a query omits groupByTimeUnit, then the resultant timestamp includes milliseconds precision.',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Maximum number of rows that can be returned in the result.'),
          ),
        ),
        metrics: v.optional(
          v.pipe(
            v.array(GoogleCloudApigeeV1SecurityReportQueryMetricSchema),
            v.description('A list of Metrics.'),
          ),
        ),
        mimeType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Valid values include: `csv` or `json`. Defaults to `json`. Note: Configure the delimiter for CSV output using the csvDelimiter property.',
            ),
          ),
        ),
        reportDefinitionId: v.optional(v.pipe(v.string(), v.description('Report Definition ID.'))),
        timeRange: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Required. Time range for the query. Can use the following predefined strings to specify the time range: `last60minutes` `last24hours` `last7days` Or, specify the timeRange as a structure describing start and end timestamps in the ISO format: yyyy-mm-ddThh:mm:ssZ. Example: "timeRange": { "start": "2018-07-29T00:13:00Z", "end": "2018-08-01T00:18:00Z" }',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1SecurityReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentInstances: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudApigeeV1ListInstancesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentInstances: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        consumerAcceptList: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Optional. Customer accept list represents the list of projects (id/number) on customer side that can privately connect to the service attachment. It is an optional field which the customers can provide during the instance creation. By default, the customer project associated with the Apigee organization will be included to the list.',
            ),
          ),
        ),
        createdAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Time the instance was created in milliseconds since epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Optional. Description of the instance.')),
        ),
        diskEncryptionKeyName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Customer Managed Encryption Key (CMEK) used for disk and volume encryption. Required for Apigee paid subscriptions only. Use the following format: `projects/([^/]+)/locations/([^/]+)/keyRings/([^/]+)/cryptoKeys/([^/]+)`',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(v.string(), v.description('Optional. Display name for the instance.')),
        ),
        host: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Internal hostname or IP address of the Apigee endpoint used by clients to connect to the service.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        ipRange: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Comma-separated list of CIDR blocks of length 22 and/or 28 used to create the Apigee instance. Providing CIDR ranges is optional. You can provide just /22 or /28 or both (or neither). Ranges you provide should be freely available as part of a larger named range you have allocated to the Service Networking peering. If this parameter is not provided, Apigee automatically requests an available /22 and /28 CIDR block from Service Networking. Use the /22 CIDR block for configuring your firewall needs to allow traffic from Apigee. Input formats: `a.b.c.d/22` or `e.f.g.h/28` or `a.b.c.d/22,e.f.g.h/28`',
            ),
          ),
        ),
        lastModifiedAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Time the instance was last modified in milliseconds since epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. Compute Engine location where the instance resides.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Resource ID of the instance. Values must match the regular expression `^a-z{0,30}[a-z\\d]$`.',
            ),
          ),
        ),
        peeringCidrRange: v.optional(
          v.pipe(
            v.picklist([
              'CIDR_RANGE_UNSPECIFIED',
              'SLASH_16',
              'SLASH_17',
              'SLASH_18',
              'SLASH_19',
              'SLASH_20',
              'SLASH_22',
              'SLASH_23',
            ]),
            v.description(
              'Optional. Size of the CIDR block range that will be reserved by the instance. PAID organizations support `SLASH_16` to `SLASH_20` and defaults to `SLASH_16`. Evaluation organizations support only `SLASH_23`.',
            ),
          ),
        ),
        port: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Port number of the exposed Apigee endpoint.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        runtimeVersion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Version of the runtime system running in the instance. The runtime system is the set of components that serve the API Proxy traffic in your Environments.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        serviceAttachment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Resource name of the service attachment created for the instance in the format: `projects/*/regions/*/serviceAttachments/*` Apigee customers can privately forward traffic to this service attachment using the PSC endpoints.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'CREATING', 'ACTIVE', 'DELETING', 'UPDATING']),
            v.description(
              'Output only. State of the instance. Values other than `ACTIVE` means the resource is not ready to use.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentKeys: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        apiProducts: v.optional(
          v.pipe(
            v.array(v.any()),
            v.description(
              'List of API products for which the credential can be used. **Note**: Do not specify the list of API products when creating a consumer key and secret for a developer app. Instead, use the UpdateDeveloperAppKey API to make the association after the consumer key and secret are created.',
            ),
          ),
        ),
        attributes: v.optional(
          v.pipe(
            v.array(GoogleCloudApigeeV1AttributeSchema),
            v.description('List of attributes associated with the credential.'),
          ),
        ),
        consumerKey: v.optional(v.pipe(v.string(), v.description('Consumer key.'))),
        consumerSecret: v.optional(v.pipe(v.string(), v.description('Secret key.'))),
        expiresAt: v.optional(
          v.pipe(
            v.string(),
            v.description('Time the developer app expires in milliseconds since epoch.'),
          ),
        ),
        expiresInSeconds: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Input only. Expiration time, in seconds, for the consumer key. If not set or left to the default value of `-1`, the API key never expires. The expiration time can't be updated after it is set.",
            ),
          ),
        ),
        issuedAt: v.optional(
          v.pipe(
            v.string(),
            v.description('Time the developer app was created in milliseconds since epoch.'),
          ),
        ),
        scopes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Scopes to apply to the app. The specified scope names must already be defined for the API product that you associate with the app.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Status of the credential. Valid values include `approved` or `revoked`.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1DeveloperAppKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentKeysCreate: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        apiProducts: v.optional(
          v.pipe(
            v.array(v.any()),
            v.description(
              'List of API products for which the credential can be used. **Note**: Do not specify the list of API products when creating a consumer key and secret for a developer app. Instead, use the UpdateDeveloperAppKey API to make the association after the consumer key and secret are created.',
            ),
          ),
        ),
        attributes: v.optional(
          v.pipe(
            v.array(GoogleCloudApigeeV1AttributeSchema),
            v.description('List of attributes associated with the credential.'),
          ),
        ),
        consumerKey: v.optional(v.pipe(v.string(), v.description('Consumer key.'))),
        consumerSecret: v.optional(v.pipe(v.string(), v.description('Secret key.'))),
        expiresAt: v.optional(
          v.pipe(
            v.string(),
            v.description('Time the developer app expires in milliseconds since epoch.'),
          ),
        ),
        expiresInSeconds: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Input only. Expiration time, in seconds, for the consumer key. If not set or left to the default value of `-1`, the API key never expires. The expiration time can't be updated after it is set.",
            ),
          ),
        ),
        issuedAt: v.optional(
          v.pipe(
            v.string(),
            v.description('Time the developer app was created in milliseconds since epoch.'),
          ),
        ),
        scopes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Scopes to apply to the app. The specified scope names must already be defined for the API product that you associate with the app.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Status of the credential. Valid values include `approved` or `revoked`.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1DeveloperAppKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentKeystores: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        name: v.optional(v.string()),
        aliases: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Output only. Aliases in this keystore.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1KeystoreSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentKeyvaluemaps: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        encrypted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Required. Flag that specifies whether entry values will be encrypted. This field is retained for backward compatibility and the value of encrypted will always be `true`. Apigee X and hybrid do not support unencrypted key value maps.',
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Required. ID of the key value map.'))),
      }),
    )
    .output(GoogleCloudApigeeV1KeyValueMapSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentNatAddresses: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudApigeeV1ListNatAddressesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentNatAddresses: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        ipAddress: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The static IPV4 address.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('Required. Resource ID of the NAT address.')),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'CREATING', 'RESERVED', 'ACTIVE', 'DELETING']),
            v.description('Output only. State of the nat address.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentOverrides: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudApigeeV1ListTraceConfigOverridesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentOverrides: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        apiProxy: v.optional(
          v.pipe(
            v.string(),
            v.description('ID of the API proxy that will have its trace configuration overridden.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'ID of the trace configuration override specified as a system-generated UUID.',
            ),
          ),
        ),
        samplingConfig: v.optional(
          v.pipe(
            GoogleCloudApigeeV1TraceSamplingConfigSchema,
            v.description('Trace configuration to override.'),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1TraceConfigOverrideSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentQueries: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        dataset: v.optional(v.string()),
        from: v.optional(v.string()),
        inclQueriesWithoutReport: v.optional(v.string()),
        status: v.optional(v.string()),
        submittedBy: v.optional(v.string()),
        to: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudApigeeV1ListAsyncQueriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentQueries: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        csvDelimiter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Delimiter used in the CSV file, if `outputFormat` is set to `csv`. Defaults to the `,` (comma) character. Supported delimiter characters include comma (`,`), pipe (`|`), and tab (`\\t`).',
            ),
          ),
        ),
        dimensions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of dimensions. https://docs.apigee.com/api-platform/analytics/analytics-reference#dimensions',
            ),
          ),
        ),
        envgroupHostname: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Hostname needs to be specified if query intends to run at host level. This field is only allowed when query is submitted by CreateHostAsyncQuery where analytics data will be grouped by organization and hostname.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean expression that can be used to filter data. Filter expressions can be combined using AND/OR terms and should be fully parenthesized to avoid ambiguity. See Analytics metrics, dimensions, and filters reference https://docs.apigee.com/api-platform/analytics/analytics-reference for more information on the fields available to filter on. For more information on the tokens that you use to build filter expressions, see Filter expression syntax. https://docs.apigee.com/api-platform/analytics/asynch-reports-api#filter-expression-syntax',
            ),
          ),
        ),
        groupByTimeUnit: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Time unit used to group the result set. Valid values include: second, minute, hour, day, week, or month. If a query includes groupByTimeUnit, then the result is an aggregation based on the specified time unit and the resultant timestamp does not include milliseconds precision. If a query omits groupByTimeUnit, then the resultant timestamp includes milliseconds precision.',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Maximum number of rows that can be returned in the result.'),
          ),
        ),
        metrics: v.optional(
          v.pipe(
            v.array(GoogleCloudApigeeV1QueryMetricSchema),
            v.description('A list of Metrics.'),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Asynchronous Query Name.'))),
        outputFormat: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Valid values include: `csv` or `json`. Defaults to `json`. Note: Configure the delimiter for CSV output using the csvDelimiter property.',
            ),
          ),
        ),
        reportDefinitionId: v.optional(
          v.pipe(v.string(), v.description('Asynchronous Report ID.')),
        ),
        timeRange: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Required. Time range for the query. Can use the following predefined strings to specify the time range: `last60minutes` `last24hours` `last7days` Or, specify the timeRange as a structure describing start and end timestamps in the ISO format: yyyy-mm-ddThh:mm:ssZ. Example: "timeRange": { "start": "2018-07-29T00:13:00Z", "end": "2018-08-01T00:18:00Z" }',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1AsyncQuerySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentRateplans: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        count: v.optional(v.pipe(v.number(), v.integer())),
        expand: v.optional(v.boolean()),
        orderBy: v.optional(v.string()),
        startKey: v.optional(v.string()),
        state: v.optional(v.picklist(['STATE_UNSPECIFIED', 'DRAFT', 'PUBLISHED'])),
      }),
    )
    .output(GoogleCloudApigeeV1ListRatePlansResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentRateplans: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        apiproduct: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the API product that the rate plan is associated with.'),
          ),
        ),
        billingPeriod: v.optional(
          v.pipe(
            v.picklist(['BILLING_PERIOD_UNSPECIFIED', 'WEEKLY', 'MONTHLY']),
            v.description('Frequency at which the customer will be billed.'),
          ),
        ),
        consumptionPricingRates: v.optional(
          v.pipe(
            v.array(GoogleCloudApigeeV1RateRangeSchema),
            v.description(
              'API call volume ranges and the fees charged when the total number of API calls is within a given range. The method used to calculate the final fee depends on the selected pricing model. For example, if the pricing model is `STAIRSTEP` and the ranges are defined as follows: ``` { "start": 1, "end": 100, "fee": 75 }, { "start": 101, "end": 200, "fee": 100 }, } ``` Then the following fees would be charged based on the total number of API calls (assuming the currency selected is `USD`): * 1 call costs $75 * 50 calls cost $75 * 150 calls cost $100 The number of API calls cannot exceed 200.',
            ),
          ),
        ),
        consumptionPricingType: v.optional(
          v.pipe(
            v.picklist([
              'CONSUMPTION_PRICING_TYPE_UNSPECIFIED',
              'FIXED_PER_UNIT',
              'BANDED',
              'TIERED',
              'STAIRSTEP',
            ]),
            v.description('Pricing model used for consumption-based charges.'),
          ),
        ),
        createdAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Time that the rate plan was created in milliseconds since epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        currencyCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Currency to be used for billing. Consists of a three-letter code as defined by the [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) standard.',
            ),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('Description of the rate plan.'))),
        displayName: v.optional(
          v.pipe(v.string(), v.description('Display name of the rate plan.')),
        ),
        endTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Time when the rate plan will expire in milliseconds since epoch. Set to 0 or `null` to indicate that the rate plan should never expire.',
            ),
          ),
        ),
        fixedFeeFrequency: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Frequency at which the fixed fee is charged.'),
          ),
        ),
        fixedRecurringFee: v.optional(
          v.pipe(
            GoogleTypeMoneySchema,
            v.description(
              'Fixed amount that is charged at a defined interval and billed in advance of use of the API product. The fee will be prorated for the first billing period.',
            ),
          ),
        ),
        lastModifiedAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Time the rate plan was last modified in milliseconds since epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Name of the rate plan.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        paymentFundingModel: v.optional(
          v.pipe(
            v.picklist(['PAYMENT_FUNDING_MODEL_UNSPECIFIED', 'PREPAID', 'POSTPAID']),
            v.description(
              'DEPRECATED: This field is no longer supported and will eventually be removed when Apigee Hybrid 1.5/1.6 is no longer supported. Instead, use the `billingType` field inside `DeveloperMonetizationConfig` resource. Flag that specifies the billing account type, prepaid or postpaid.',
            ),
          ),
        ),
        revenueShareRates: v.optional(
          v.pipe(
            v.array(GoogleCloudApigeeV1RevenueShareRangeSchema),
            v.description('Details of the revenue sharing model.'),
          ),
        ),
        revenueShareType: v.optional(
          v.pipe(
            v.picklist(['REVENUE_SHARE_TYPE_UNSPECIFIED', 'FIXED', 'VOLUME_BANDED']),
            v.description('Method used to calculate the revenue that is shared with developers.'),
          ),
        ),
        setupFee: v.optional(
          v.pipe(
            GoogleTypeMoneySchema,
            v.description('Initial, one-time fee paid when purchasing the API product.'),
          ),
        ),
        startTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Time when the rate plan becomes active in milliseconds since epoch.'),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['STATE_UNSPECIFIED', 'DRAFT', 'PUBLISHED']),
            v.description('Current state of the rate plan (draft or published).'),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1RatePlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentReferences: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional. A human-readable description of this reference.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The resource id of this reference. Values must match the regular expression [\\w\\s\\-.]+.',
            ),
          ),
        ),
        refers: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The id of the resource to which this reference refers. Must be the id of a resource that exists in the parent environment and is of the given resource_type.',
            ),
          ),
        ),
        resourceType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The type of resource referred to by this reference. Valid values are 'KeyStore' or 'TrustStore'.",
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1ReferenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentReports: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        expand: v.optional(v.boolean()),
      }),
    )
    .output(GoogleCloudApigeeV1ListCustomReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentReports: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        chartType: v.optional(
          v.pipe(v.string(), v.description('This field contains the chart type for the report')),
        ),
        comments: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Legacy field: not used. This field contains a list of comments associated with custom report',
            ),
          ),
        ),
        createdAt: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Unix time when the app was created json key: createdAt'),
            v.metadata({ readOnly: true }),
          ),
        ),
        dimensions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('This contains the list of dimensions for the report'),
          ),
        ),
        displayName: v.optional(
          v.pipe(v.string(), v.description('This is the display name for the report')),
        ),
        environment: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Environment name'),
            v.metadata({ readOnly: true }),
          ),
        ),
        filter: v.optional(
          v.pipe(v.string(), v.description('This field contains the filter expression')),
        ),
        fromTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Legacy field: not used. Contains the from time for the report'),
          ),
        ),
        lastModifiedAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Modified time of this entity as milliseconds since epoch. json key: lastModifiedAt',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        lastViewedAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Last viewed time of this entity as milliseconds since epoch',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Legacy field: not used This field contains the limit for the result retrieved',
            ),
          ),
        ),
        metrics: v.optional(
          v.pipe(
            v.array(GoogleCloudApigeeV1CustomReportMetricSchema),
            v.description('Required. This contains the list of metrics'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Unique identifier for the report T his is a legacy field used to encode custom report unique id',
            ),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.description('Legacy field: not used. This field contains the offset for the data'),
          ),
        ),
        organization: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Organization name'),
            v.metadata({ readOnly: true }),
          ),
        ),
        properties: v.optional(
          v.pipe(
            v.array(GoogleCloudApigeeV1ReportPropertySchema),
            v.description('This field contains report properties such as ui metadata etc.'),
          ),
        ),
        sortByCols: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Legacy field: not used much. Contains the list of sort by columns'),
          ),
        ),
        sortOrder: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Legacy field: not used much. Contains the sort order for the sort columns',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Legacy field: not used. This field contains a list of tags associated with custom report',
            ),
          ),
        ),
        timeUnit: v.optional(
          v.pipe(
            v.string(),
            v.description('This field contains the time unit of aggregation for the report'),
          ),
        ),
        toTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Legacy field: not used. Contains the end time for the report'),
          ),
        ),
        topk: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Legacy field: not used. This field contains the top k parameter value for restricting the result',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1CustomReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentResourcefiles: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        type: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudApigeeV1ListEnvironmentResourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentResourcefiles: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        name: v.optional(v.string()),
        type: v.optional(v.string()),
        contentType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The HTTP Content-Type header value specifying the content type of the body.',
            ),
          ),
        ),
        data: v.optional(
          v.pipe(v.string(), v.description('The HTTP request/response body as raw binary.')),
        ),
        extensions: v.optional(
          v.pipe(
            v.array(
              v.record(
                v.string(),
                v.pipe(
                  v.any(),
                  v.description('Properties of the object. Contains field @type with type URL.'),
                ),
              ),
            ),
            v.description(
              'Application specific response metadata. Must be set in the first response for streaming APIs.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1ResourceFileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentResourcefilesType: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        type: v.string(),
      }),
    )
    .output(GoogleCloudApigeeV1ListEnvironmentResourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentResourcefilesTypeName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        type: v.string(),
        name: v.string(),
      }),
    )
    .output(GoogleApiHttpBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ParentResourcefilesTypeName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        type: v.string(),
        name: v.string(),
        contentType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The HTTP Content-Type header value specifying the content type of the body.',
            ),
          ),
        ),
        data: v.optional(
          v.pipe(v.string(), v.description('The HTTP request/response body as raw binary.')),
        ),
        extensions: v.optional(
          v.pipe(
            v.array(
              v.record(
                v.string(),
                v.pipe(
                  v.any(),
                  v.description('Properties of the object. Contains field @type with type URL.'),
                ),
              ),
            ),
            v.description(
              'Application specific response metadata. Must be set in the first response for streaming APIs.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1ResourceFileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ParentResourcefilesTypeName: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        type: v.string(),
        name: v.string(),
      }),
    )
    .output(GoogleCloudApigeeV1ResourceFileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentSecurityIncidents: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudApigeeV1ListSecurityIncidentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentSecurityProfiles: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudApigeeV1ListSecurityProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentSecurityReports: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        dataset: v.optional(v.string()),
        from: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        status: v.optional(v.string()),
        submittedBy: v.optional(v.string()),
        to: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudApigeeV1ListSecurityReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentSecurityReports: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        csvDelimiter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Delimiter used in the CSV file, if `outputFormat` is set to `csv`. Defaults to the `,` (comma) character. Supported delimiter characters include comma (`,`), pipe (`|`), and tab (`\\t`).',
            ),
          ),
        ),
        dimensions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of dimensions. https://docs.apigee.com/api-platform/analytics/analytics-reference#dimensions',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description('Security Report display name which users can specify.'),
          ),
        ),
        envgroupHostname: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Hostname needs to be specified if query intends to run at host level. This field is only allowed when query is submitted by CreateHostSecurityReport where analytics data will be grouped by organization and hostname.',
            ),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Boolean expression that can be used to filter data. Filter expressions can be combined using AND/OR terms and should be fully parenthesized to avoid ambiguity. See Analytics metrics, dimensions, and filters reference https://docs.apigee.com/api-platform/analytics/analytics-reference for more information on the fields available to filter on. For more information on the tokens that you use to build filter expressions, see Filter expression syntax. https://docs.apigee.com/api-platform/analytics/asynch-reports-api#filter-expression-syntax',
            ),
          ),
        ),
        groupByTimeUnit: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Time unit used to group the result set. Valid values include: second, minute, hour, day, week, or month. If a query includes groupByTimeUnit, then the result is an aggregation based on the specified time unit and the resultant timestamp does not include milliseconds precision. If a query omits groupByTimeUnit, then the resultant timestamp includes milliseconds precision.',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Maximum number of rows that can be returned in the result.'),
          ),
        ),
        metrics: v.optional(
          v.pipe(
            v.array(GoogleCloudApigeeV1SecurityReportQueryMetricSchema),
            v.description('A list of Metrics.'),
          ),
        ),
        mimeType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Valid values include: `csv` or `json`. Defaults to `json`. Note: Configure the delimiter for CSV output using the csvDelimiter property.',
            ),
          ),
        ),
        reportDefinitionId: v.optional(v.pipe(v.string(), v.description('Report Definition ID.'))),
        timeRange: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Required. Time range for the query. Can use the following predefined strings to specify the time range: `last60minutes` `last24hours` `last7days` Or, specify the timeRange as a structure describing start and end timestamps in the ISO format: yyyy-mm-ddThh:mm:ssZ. Example: "timeRange": { "start": "2018-07-29T00:13:00Z", "end": "2018-08-01T00:18:00Z" }',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1SecurityReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentSharedflows: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        includeMetaData: v.optional(v.boolean()),
        includeRevisions: v.optional(v.boolean()),
      }),
    )
    .output(GoogleCloudApigeeV1ListSharedFlowsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentSharedflows: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        action: v.optional(v.string()),
        name: v.optional(v.string()),
        contentType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The HTTP Content-Type header value specifying the content type of the body.',
            ),
          ),
        ),
        data: v.optional(
          v.pipe(v.string(), v.description('The HTTP request/response body as raw binary.')),
        ),
        extensions: v.optional(
          v.pipe(
            v.array(
              v.record(
                v.string(),
                v.pipe(
                  v.any(),
                  v.description('Properties of the object. Contains field @type with type URL.'),
                ),
              ),
            ),
            v.description(
              'Application specific response metadata. Must be set in the first response for streaming APIs.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1SharedFlowRevisionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentSubscriptions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        count: v.optional(v.pipe(v.number(), v.integer())),
        startKey: v.optional(v.string()),
      }),
    )
    .output(GoogleCloudApigeeV1ListDeveloperSubscriptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentSubscriptions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        apiproduct: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the API product for which the developer is purchasing a subscription.',
            ),
          ),
        ),
        createdAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Time when the API product subscription was created in milliseconds since epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Time when the API product subscription ends in milliseconds since epoch.',
            ),
          ),
        ),
        lastModifiedAt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Time when the API product subscription was last modified in milliseconds since epoch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. Name of the API product subscription.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        startTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Time when the API product subscription starts in milliseconds since epoch.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1DeveloperSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentTargetservers: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        name: v.optional(v.string()),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional. A human-readable description of this TargetServer.'),
          ),
        ),
        host: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The host name this target connects to. Value must be a valid hostname as described by RFC-1123.',
            ),
          ),
        ),
        isEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. Enabling/disabling a TargetServer is useful when TargetServers are used in load balancing configurations, and one or more TargetServers need to taken out of rotation periodically. Defaults to true.',
            ),
          ),
        ),
        port: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Required. The port number this target connects to on the given host. Value must be between 1 and 65535, inclusive.',
            ),
          ),
        ),
        protocol: v.optional(
          v.pipe(
            v.picklist(['PROTOCOL_UNSPECIFIED', 'HTTP', 'GRPC']),
            v.description('Immutable. The protocol used by this TargetServer.'),
          ),
        ),
        sSLInfo: v.optional(
          v.pipe(
            GoogleCloudApigeeV1TlsInfoSchema,
            v.description(
              'Optional. Specifies TLS configuration info for this TargetServer. The JSON name is `sSLInfo` for legacy/backwards compatibility reasons -- Edge originally supported SSL, and the name is still used for TLS configuration.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1TargetServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentSubscribe: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
      }),
    )
    .output(GoogleCloudApigeeV1SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentUnsubscribe: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Full name of the Pub/Sub subcription. Use the following structure in your request: `subscription "projects/foo/subscription/bar"`',
            ),
          ),
        ),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProfileEnvironmentComputeEnvironmentScores: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        profileEnvironment: v.string(),
        filters: v.optional(
          v.pipe(
            v.array(GoogleCloudApigeeV1ComputeEnvironmentScoresRequestFilterSchema),
            v.description(
              'Optional. Filters are used to filter scored components. Return all the components if no filter is mentioned. Example: [{ "scorePath": "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/source" }, { "scorePath": "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/target", }] This will return components with path: "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/source" OR "/org@myorg/envgroup@myenvgroup/env@myenv/proxies/proxy@myproxy/target"',
            ),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Optional. The maximum number of subcomponents to be returned in a single page. The service may return fewer than this value. If unspecified, at most 100 subcomponents will be returned in a single page.',
            ),
          ),
        ),
        pageToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
            ),
          ),
        ),
        timeRange: v.optional(
          v.pipe(
            GoogleTypeIntervalSchema,
            v.description(
              'Required. Time range for score calculation. At most 14 days of scores will be returned.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleCloudApigeeV1ComputeEnvironmentScoresResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectProvisionOrganization: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        project: v.string(),
        analyticsRegion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Primary Cloud Platform region for analytics data storage. For valid values, see [Create an organization](https://cloud.google.com/apigee/docs/hybrid/latest/precog-provision). Defaults to `us-west1`.',
            ),
          ),
        ),
        authorizedNetwork: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Compute Engine network used for Service Networking to be peered with Apigee runtime instances. See [Getting started with the Service Networking API](https://cloud.google.com/service-infrastructure/docs/service-networking/getting-started). Apigee also supports shared VPC (that is, the host network project is not the same as the one that is peering with Apigee). See [Shared VPC overview](https://cloud.google.com/vpc/docs/shared-vpc). To use a shared VPC network, use the following format: `projects/{host-project-id}/{region}/networks/{network-name}`. For example: `projects/my-sharedvpc-host/global/networks/mynetwork`',
            ),
          ),
        ),
        runtimeLocation: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Cloud Platform location for the runtime instance. Defaults to zone `us-west1-a`. If a region is provided, `EVAL` organizations will use the region for automatically selecting a zone for the runtime instance.',
            ),
          ),
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ResourceGetIamPolicy: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resource: v.string(),
        'options.requestedPolicyVersion': v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(GoogleIamV1PolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceSetIamPolicy: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resource: v.string(),
        policy: v.optional(
          v.pipe(
            GoogleIamV1PolicySchema,
            v.description(
              'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
            ),
          ),
        ),
        updateMask: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
            ),
          ),
        ),
      }),
    )
    .output(GoogleIamV1PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceTestIamPermissions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        resource: v.string(),
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
            ),
          ),
        ),
      }),
    )
    .output(GoogleIamV1TestIamPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
