import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AbortCriteriaListSchema,
  AcmCertificateArnSchema,
  ActionListSchema,
  ActionSchema,
  AddThingToBillingGroupResponseSchema,
  AddThingToThingGroupResponseSchema,
  AddThingsToThingGroupParamsSchema,
  AggregationTypeNameSchema,
  AggregationTypeValuesSchema,
  AlertTargetSchema,
  AllowAuthorizerOverrideSchema,
  AssociateTargetsWithJobResponseSchema,
  AttachSecurityProfileResponseSchema,
  AttachThingPrincipalResponseSchema,
  AttributePayloadSchema,
  AttributesSchema,
  AuditCheckConfigurationSchema,
  AuditCheckNameSchema,
  AuditCheckToReasonCodeFilterSchema,
  AuditNotificationTargetSchema,
  AuditTaskIdSchema,
  AuthInfoSchema,
  AuthorizerNameSchema,
  AwsAccountIdSchema,
  AwsArnSchema,
  AwsIotSqlVersionSchema,
  AwsJobAbortCriteriaListSchema,
  AwsJobExponentialRolloutRateSchema,
  AwsJobTimeoutInProgressTimeoutInMinutesSchema,
  BehaviorMetricSchema,
  BehaviorNameSchema,
  BehaviorSchema,
  BillingGroupDescriptionSchema,
  CancelAuditMitigationActionsTaskResponseSchema,
  CancelAuditTaskResponseSchema,
  CancelDetectMitigationActionsTaskResponseSchema,
  CancelJobResponseSchema,
  CertificateArnSchema,
  CertificateIdSchema,
  ClearDefaultAuthorizerResponseSchema,
  ClientIdSchema,
  CognitoIdentityPoolIdSchema,
  ConfigurationSchema,
  ConfirmTopicRuleDestinationResponseSchema,
  CreateAuditSuppressionResponseSchema,
  CreateAuthorizerResponseSchema,
  CreateBillingGroupResponseSchema,
  CreateCertificateFromCsrResponseSchema,
  CreateCustomMetricResponseSchema,
  CreateDimensionResponseSchema,
  CreateDomainConfigurationResponseSchema,
  CreateDynamicThingGroupResponseSchema,
  CreateFleetMetricResponseSchema,
  CreateJobResponseSchema,
  CreateJobTemplateResponseSchema,
  CreateKeysAndCertificateResponseSchema,
  CreateMitigationActionResponseSchema,
  CreateOTAUpdateResponseSchema,
  CreatePolicyResponseSchema,
  CreatePolicyVersionResponseSchema,
  CreateProvisioningClaimResponseSchema,
  CreateProvisioningTemplateResponseSchema,
  CreateProvisioningTemplateVersionResponseSchema,
  CreateRoleAliasResponseSchema,
  CreateScheduledAuditResponseSchema,
  CreateSecurityProfileResponseSchema,
  CreateStreamResponseSchema,
  CreateThingGroupResponseSchema,
  CreateThingResponseSchema,
  CreateThingTypeResponseSchema,
  CreateTopicRuleDestinationResponseSchema,
  DeleteAccountAuditConfigurationResponseSchema,
  DeleteAuditSuppressionResponseSchema,
  DeleteAuthorizerResponseSchema,
  DeleteBillingGroupResponseSchema,
  DeleteCACertificateResponseSchema,
  DeleteCustomMetricResponseSchema,
  DeleteDimensionResponseSchema,
  DeleteDomainConfigurationResponseSchema,
  DeleteDynamicThingGroupResponseSchema,
  DeleteMitigationActionResponseSchema,
  DeleteOTAUpdateResponseSchema,
  DeleteProvisioningTemplateResponseSchema,
  DeleteProvisioningTemplateVersionResponseSchema,
  DeleteRegistrationCodeResponseSchema,
  DeleteRoleAliasResponseSchema,
  DeleteScheduledAuditResponseSchema,
  DeleteSecurityProfileResponseSchema,
  DeleteStreamResponseSchema,
  DeleteThingGroupResponseSchema,
  DeleteThingResponseSchema,
  DeleteThingTypeResponseSchema,
  DeleteTopicRuleDestinationResponseSchema,
  DeprecateThingTypeResponseSchema,
  DescribeAccountAuditConfigurationResponseSchema,
  DescribeAuditFindingResponseSchema,
  DescribeAuditMitigationActionsTaskResponseSchema,
  DescribeAuditSuppressionResponseSchema,
  DescribeAuditTaskResponseSchema,
  DescribeAuthorizerResponseSchema,
  DescribeBillingGroupResponseSchema,
  DescribeCACertificateResponseSchema,
  DescribeCertificateResponseSchema,
  DescribeCustomMetricResponseSchema,
  DescribeDefaultAuthorizerResponseSchema,
  DescribeDetectMitigationActionsTaskResponseSchema,
  DescribeDimensionResponseSchema,
  DescribeDomainConfigurationResponseSchema,
  DescribeEndpointResponseSchema,
  DescribeEventConfigurationsResponseSchema,
  DescribeFleetMetricResponseSchema,
  DescribeIndexResponseSchema,
  DescribeJobExecutionResponseSchema,
  DescribeJobResponseSchema,
  DescribeJobTemplateResponseSchema,
  DescribeManagedJobTemplateResponseSchema,
  DescribeMitigationActionResponseSchema,
  DescribeProvisioningTemplateResponseSchema,
  DescribeProvisioningTemplateVersionResponseSchema,
  DescribeRoleAliasResponseSchema,
  DescribeScheduledAuditResponseSchema,
  DescribeSecurityProfileResponseSchema,
  DescribeStreamResponseSchema,
  DescribeThingGroupResponseSchema,
  DescribeThingRegistrationTaskResponseSchema,
  DescribeThingResponseSchema,
  DescribeThingTypeResponseSchema,
  DescriptionSchema,
  DetachSecurityProfileResponseSchema,
  DetachThingPrincipalResponseSchema,
  DetailsValueSchema,
  DeviceDefenderIndexingModeSchema,
  DimensionStringValueSchema,
  EnableIoTLoggingParamsSchema,
  ExpiresInSecSchema,
  ExpiresInSecondsSchema,
  ExponentialRolloutRateSchema,
  FieldsSchema,
  FindingIdsSchema,
  FlagSchema,
  GetBehaviorModelTrainingSummariesResponseSchema,
  GetBucketsAggregationResponseSchema,
  GetCardinalityResponseSchema,
  GetEffectivePoliciesResponseSchema,
  GetIndexingConfigurationResponseSchema,
  GetJobDocumentResponseSchema,
  GetLoggingOptionsResponseSchema,
  GetOTAUpdateResponseSchema,
  GetPercentilesResponseSchema,
  GetPolicyResponseSchema,
  GetPolicyVersionResponseSchema,
  GetRegistrationCodeResponseSchema,
  GetStatisticsResponseSchema,
  GetTopicRuleDestinationResponseSchema,
  GetTopicRuleResponseSchema,
  GetV2LoggingOptionsResponseSchema,
  HttpHeadersSchema,
  HttpQueryStringSchema,
  HttpUrlDestinationConfigurationSchema,
  InProgressTimeoutInMinutesSchema,
  IndexingFilterSchema,
  IsDisabledSchema,
  IssuerCertificateIdentifierSchema,
  JobEndBehaviorSchema,
  KeyValueSchema,
  ListActiveViolationsResponseSchema,
  ListAttachedPoliciesResponseSchema,
  ListAuditFindingsResponseSchema,
  ListAuditMitigationActionsExecutionsResponseSchema,
  ListAuditMitigationActionsTasksResponseSchema,
  ListAuditSuppressionsResponseSchema,
  ListAuditTasksResponseSchema,
  ListAuthorizersResponseSchema,
  ListBillingGroupsResponseSchema,
  ListCACertificatesResponseSchema,
  ListCertificatesByCAResponseSchema,
  ListCertificatesResponseSchema,
  ListCustomMetricsResponseSchema,
  ListDetectMitigationActionsExecutionsResponseSchema,
  ListDetectMitigationActionsTasksResponseSchema,
  ListDimensionsResponseSchema,
  ListDomainConfigurationsResponseSchema,
  ListFleetMetricsResponseSchema,
  ListIndicesResponseSchema,
  ListJobExecutionsForJobResponseSchema,
  ListJobExecutionsForThingResponseSchema,
  ListJobTemplatesResponseSchema,
  ListJobsResponseSchema,
  ListManagedJobTemplatesResponseSchema,
  ListMetricValuesResponseSchema,
  ListMitigationActionsResponseSchema,
  ListOTAUpdatesResponseSchema,
  ListOutgoingCertificatesResponseSchema,
  ListPoliciesResponseSchema,
  ListPolicyPrincipalsResponseSchema,
  ListPolicyVersionsResponseSchema,
  ListPrincipalPoliciesResponseSchema,
  ListPrincipalThingsResponseSchema,
  ListProvisioningTemplateVersionsResponseSchema,
  ListProvisioningTemplatesResponseSchema,
  ListRelatedResourcesForAuditFindingResponseSchema,
  ListRoleAliasesResponseSchema,
  ListScheduledAuditsResponseSchema,
  ListSecurityProfilesForTargetResponseSchema,
  ListSecurityProfilesResponseSchema,
  ListStreamsResponseSchema,
  ListTagsForResourceResponseSchema,
  ListTargetsForPolicyResponseSchema,
  ListTargetsForSecurityProfileResponseSchema,
  ListThingGroupsForThingResponseSchema,
  ListThingGroupsResponseSchema,
  ListThingPrincipalsResponseSchema,
  ListThingRegistrationTaskReportsResponseSchema,
  ListThingRegistrationTasksResponseSchema,
  ListThingTypesResponseSchema,
  ListThingsInBillingGroupResponseSchema,
  ListThingsInThingGroupResponseSchema,
  ListThingsResponseSchema,
  ListTopicRuleDestinationsResponseSchema,
  ListTopicRulesResponseSchema,
  ListV2LoggingLevelsResponseSchema,
  ListViolationEventsResponseSchema,
  LogLevelSchema,
  LogTargetNameSchema,
  LogTargetTypeSchema,
  MaintenanceWindowSchema,
  MaintenanceWindowsSchema,
  MaxJobExecutionsPerMinSchema,
  MaximumPerMinuteSchema,
  MetricToRetainSchema,
  MitigationActionNameListSchema,
  MitigationActionNameSchema,
  MqttClientIdSchema,
  MqttPasswordSchema,
  MqttUsernameSchema,
  NamedShadowIndexingModeSchema,
  OTAUpdateFileSchema,
  ParameterValueSchema,
  PayloadVersionSchema,
  PercentSchema,
  PolicyNameSchema,
  PolicyVersionIdentifierSchema,
  ProtocolSchema,
  PublishFindingToSnsParamsSchema,
  PutVerificationStateOnViolationResponseSchema,
  RegisterCACertificateResponseSchema,
  RegisterCertificateResponseSchema,
  RegisterCertificateWithoutCAResponseSchema,
  RegisterThingResponseSchema,
  RemoveThingFromBillingGroupResponseSchema,
  RemoveThingFromThingGroupResponseSchema,
  ReplaceDefaultPolicyVersionParamsSchema,
  RetryCriteriaListSchema,
  RoleAliasArnSchema,
  RoleArnSchema,
  SQLSchema,
  SearchIndexResponseSchema,
  SearchableAttributesSchema,
  SecurityProfileNameSchema,
  ServerNameSchema,
  SetDefaultAuthorizerResponseSchema,
  StartAuditMitigationActionsTaskResponseSchema,
  StartDetectMitigationActionsTaskResponseSchema,
  StartOnDemandAuditTaskResponseSchema,
  StartThingRegistrationTaskResponseSchema,
  StopThingRegistrationTaskResponseSchema,
  StreamFileSchema,
  StringDateTimeSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagSchema,
  TargetArnSchema,
  TargetSchema,
  TargetViolationIdsForDetectMitigationActionsSchema,
  TemplateBodySchema,
  TemplateNameSchema,
  TermsAggregationSchema,
  TestAuthorizationResponseSchema,
  TestInvokeAuthorizerResponseSchema,
  ThingConnectivityIndexingModeSchema,
  ThingGroupDescriptionSchema,
  ThingGroupIndexingModeSchema,
  ThingGroupNameSchema,
  ThingIndexingModeSchema,
  ThingTypeDescriptionSchema,
  TimestampSchema,
  TransferCertificateResponseSchema,
  UntagResourceResponseSchema,
  UpdateAccountAuditConfigurationResponseSchema,
  UpdateAuditSuppressionResponseSchema,
  UpdateAuthorizerResponseSchema,
  UpdateBillingGroupResponseSchema,
  UpdateCACertificateParamsSchema,
  UpdateCustomMetricResponseSchema,
  UpdateDeviceCertificateParamsSchema,
  UpdateDimensionResponseSchema,
  UpdateDomainConfigurationResponseSchema,
  UpdateDynamicThingGroupResponseSchema,
  UpdateEventConfigurationsResponseSchema,
  UpdateIndexingConfigurationResponseSchema,
  UpdateMitigationActionResponseSchema,
  UpdateProvisioningTemplateResponseSchema,
  UpdateRoleAliasResponseSchema,
  UpdateScheduledAuditResponseSchema,
  UpdateSecurityProfileResponseSchema,
  UpdateStreamResponseSchema,
  UpdateThingGroupResponseSchema,
  UpdateThingGroupsForThingResponseSchema,
  UpdateThingResponseSchema,
  UpdateTopicRuleDestinationResponseSchema,
  ValidateSecurityProfileBehaviorsResponseSchema,
  ValueSchema,
  VpcDestinationConfigurationSchema,
} from './components'

export const contract = {
  patchAcceptCertificateTransferCertificateId: oc
    .route({
      method: 'PATCH',
      path: '/accept-certificate-transfer/{certificateId}',
      description:
        '<p>Accepts a pending certificate transfer. The default state of the certificate is INACTIVE.</p> <p>To check for pending certificate transfers, call <a>ListCertificates</a> to enumerate your certificates.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">AcceptCertificateTransfer</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        certificateId: v.pipe(v.string(), v.regex(/(0x)?[a-fA-F0-9]+/), v.codePoints(64)),
        setAsActive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  putBillingGroupsAddThingToBillingGroup: oc
    .route({
      method: 'PUT',
      path: '/billing-groups/addThingToBillingGroup',
      description:
        '<p>Adds a thing to a billing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">AddThingToBillingGroup</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          billingGroupName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description(
              '<p>The name of the billing group.</p> <note> <p>This call is asynchronous. It might take several seconds for the detachment to propagate.</p> </note>',
            ),
          ),
          billingGroupArn: v.pipe(v.string(), v.description('The ARN of the billing group.')),
          thingName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description('The name of the thing to be added to the billing group.'),
          ),
          thingArn: v.pipe(
            v.string(),
            v.description('The ARN of the thing to be added to the billing group.'),
          ),
        }),
      ),
    )
    .output(AddThingToBillingGroupResponseSchema),
  putThingGroupsAddThingToThingGroup: oc
    .route({
      method: 'PUT',
      path: '/thing-groups/addThingToThingGroup',
      description:
        '<p>Adds a thing to a thing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">AddThingToThingGroup</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          thingGroupName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description('The name of the group to which you are adding a thing.'),
          ),
          thingGroupArn: v.pipe(
            v.string(),
            v.description('The ARN of the group to which you are adding a thing.'),
          ),
          thingName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description('The name of the thing to add to a group.'),
          ),
          thingArn: v.pipe(v.string(), v.description('The ARN of the thing to add to a group.')),
          overrideDynamicGroups: v.pipe(
            v.boolean(),
            v.description(
              'Override dynamic thing groups with static thing groups when 10-group limit is reached. If a thing belongs to 10 thing groups, and one or more of those groups are dynamic thing groups, adding a thing to a static group removes the thing from the last dynamic group.',
            ),
          ),
        }),
      ),
    )
    .output(AddThingToThingGroupResponseSchema),
  postJobsJobIdTargets: oc
    .route({
      method: 'POST',
      path: '/jobs/{jobId}/targets',
      description:
        '<p>Associates a group with a continuous job. The following criteria must be met: </p> <ul> <li> <p>The job must have been created with the <code>targetSelection</code> field set to "CONTINUOUS".</p> </li> <li> <p>The job status must currently be "IN_PROGRESS".</p> </li> <li> <p>The total number of targets associated with a job must not exceed 100.</p> </li> </ul> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">AssociateTargetsWithJob</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        namespaceId: v.optional(v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/))),
        targets: v.pipe(
          v.pipe(v.array(TargetArnSchema), v.minLength(1)),
          v.description('A list of thing group ARNs that define the targets of the job.'),
        ),
        comment: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[^\p{C}]+/u), v.maxCodePoints(2028)),
            v.description(
              'An optional comment string describing why the job was associated with the targets.',
            ),
          ),
        ),
      }),
    )
    .output(AssociateTargetsWithJobResponseSchema),
  postTargetPoliciesPolicyName: oc
    .route({
      method: 'POST',
      path: '/target-policies/{policyName}',
      description:
        '<p>Detaches a policy from the specified target.</p> <note> <p>Because of the distributed nature of Amazon Web Services, it can take up to five minutes after a policy is detached before it\'s ready to be deleted.</p> </note> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DetachPolicy</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        policyName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        target: v.pipe(
          v.string(),
          v.description('The target from which the policy will be detached.'),
        ),
      }),
    ),
  putTargetPoliciesPolicyName: oc
    .route({
      method: 'PUT',
      path: '/target-policies/{policyName}',
      description:
        '<p>Attaches the specified policy to the specified principal (certificate or other credential).</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">AttachPolicy</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        policyName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        target: v.pipe(
          v.string(),
          v.description(
            'The <a href="https://docs.aws.amazon.com/iot/latest/developerguide/security-iam.html">identity</a> to which the policy is attached. For example, a thing group or a certificate.',
          ),
        ),
      }),
    ),
  putPrincipalPoliciesPolicyNameXAmznIotPrincipal: oc
    .route({
      method: 'PUT',
      path: '/principal-policies/{policyName}#x-amzn-iot-principal',
      description:
        '<p>Attaches the specified policy to the specified principal (certificate or other credential).</p> <p> <b>Note:</b> This action is deprecated and works as expected for backward compatibility, but we won\'t add enhancements. Use <a>AttachPolicy</a> instead.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">AttachPrincipalPolicy</a> action.</p>',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        policyName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
  deletePrincipalPoliciesPolicyNameXAmznIotPrincipal: oc
    .route({
      method: 'DELETE',
      path: '/principal-policies/{policyName}#x-amzn-iot-principal',
      description:
        '<p>Removes the specified policy from the specified certificate.</p> <p> <b>Note:</b> This action is deprecated and works as expected for backward compatibility, but we won\'t add enhancements. Use <a>DetachPolicy</a> instead.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DetachPrincipalPolicy</a> action.</p>',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        policyName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
  putSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArn: oc
    .route({
      method: 'PUT',
      path: '/security-profiles/{securityProfileName}/targets#securityProfileTargetArn',
      description:
        '<p>Associates a Device Defender security profile with a thing group or this account. Each thing group or account can have up to five security profiles associated with it.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">AttachSecurityProfile</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        securityProfileName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        securityProfileTargetArn: v.string(),
      }),
    )
    .output(AttachSecurityProfileResponseSchema),
  deleteSecurityProfilesSecurityProfileNameTargetsSecurityProfileTargetArn: oc
    .route({
      method: 'DELETE',
      path: '/security-profiles/{securityProfileName}/targets#securityProfileTargetArn',
      description:
        '<p>Disassociates a Device Defender security profile from a thing group or from this account.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DetachSecurityProfile</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        securityProfileName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        securityProfileTargetArn: v.string(),
      }),
    )
    .output(DetachSecurityProfileResponseSchema),
  putThingsThingNamePrincipalsXAmznPrincipal: oc
    .route({
      method: 'PUT',
      path: '/things/{thingName}/principals#x-amzn-principal',
      description:
        '<p>Attaches the specified principal to the specified thing. A principal can be X.509 certificates, Amazon Cognito identities or federated identities.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">AttachThingPrincipal</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        thingName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(AttachThingPrincipalResponseSchema),
  deleteThingsThingNamePrincipalsXAmznPrincipal: oc
    .route({
      method: 'DELETE',
      path: '/things/{thingName}/principals#x-amzn-principal',
      description:
        '<p>Detaches the specified principal from the specified thing. A principal can be X.509 certificates, IAM users, groups, and roles, Amazon Cognito identities or federated identities.</p> <note> <p>This call is asynchronous. It might take several seconds for the detachment to propagate.</p> </note> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DetachThingPrincipal</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        thingName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DetachThingPrincipalResponseSchema),
  putAuditMitigationactionsTasksTaskIdCancel: oc
    .route({
      method: 'PUT',
      path: '/audit/mitigationactions/tasks/{taskId}/cancel',
      description:
        '<p>Cancels a mitigation action task that is in progress. If the task is not in progress, an InvalidRequestException occurs.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CancelAuditMitigationActionsTask</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        taskId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(CancelAuditMitigationActionsTaskResponseSchema),
  putAuditTasksTaskIdCancel: oc
    .route({
      method: 'PUT',
      path: '/audit/tasks/{taskId}/cancel',
      description:
        '<p>Cancels an audit that is in progress. The audit can be either scheduled or on demand. If the audit isn\'t in progress, an "InvalidRequestException" occurs.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CancelAuditTask</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        taskId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(40),
        ),
      }),
    )
    .output(CancelAuditTaskResponseSchema),
  patchCancelCertificateTransferCertificateId: oc
    .route({
      method: 'PATCH',
      path: '/cancel-certificate-transfer/{certificateId}',
      description:
        '<p>Cancels a pending transfer for the specified certificate.</p> <p> <b>Note</b> Only the transfer source account can use this operation to cancel a transfer. (Transfer destinations can use <a>RejectCertificateTransfer</a> instead.) After transfer, IoT returns the certificate to the source account in the INACTIVE state. After the destination account has accepted the transfer, the transfer cannot be cancelled.</p> <p>After a certificate transfer is cancelled, the status of the certificate changes from PENDING_TRANSFER to INACTIVE.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CancelCertificateTransfer</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        certificateId: v.pipe(v.string(), v.regex(/(0x)?[a-fA-F0-9]+/), v.codePoints(64)),
      }),
    ),
  putDetectMitigationactionsTasksTaskIdCancel: oc
    .route({
      method: 'PUT',
      path: '/detect/mitigationactions/tasks/{taskId}/cancel',
      description:
        '<p> Cancels a Device Defender ML Detect mitigation action. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CancelDetectMitigationActionsTask</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        taskId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(CancelDetectMitigationActionsTaskResponseSchema),
  putJobsJobIdCancel: oc
    .route({
      method: 'PUT',
      path: '/jobs/{jobId}/cancel',
      description:
        '<p>Cancels a job.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CancelJob</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        reasonCode: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\p{Upper}\p{Digit}_]+/u), v.maxCodePoints(128)),
            v.description('(Optional)A reason code string that explains why the job was canceled.'),
          ),
        ),
        comment: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[^\p{C}]+/u), v.maxCodePoints(2028)),
            v.description('An optional comment string describing why the job was canceled.'),
          ),
        ),
      }),
    )
    .output(CancelJobResponseSchema),
  putThingsThingNameJobsJobIdCancel: oc
    .route({
      method: 'PUT',
      path: '/things/{thingName}/jobs/{jobId}/cancel',
      description:
        '<p>Cancels the execution of a job for a given thing.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CancelJobExecution</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        thingName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expectedVersion: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              '(Optional) The expected current version of the job execution. Each time you update the job execution, its version is incremented. If the version of the job execution stored in Jobs does not match, the update is rejected with a VersionMismatch error, and an ErrorResponse that contains the current job execution status data is returned. (This makes it unnecessary to perform a separate DescribeJobExecution request in order to obtain the job execution status data.)',
            ),
          ),
        ),
        statusDetails: v.optional(
          v.pipe(
            v.record(v.string(), DetailsValueSchema),
            v.description(
              'A collection of name/value pairs that describe the status of the job execution. If not specified, the statusDetails are unchanged. You can specify at most 10 name/value pairs.',
            ),
          ),
        ),
      }),
    ),
  getDefaultAuthorizer: oc
    .route({
      method: 'GET',
      path: '/default-authorizer',
      description:
        '<p>Describes the default authorizer.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeDefaultAuthorizer</a> action.</p>',
      successDescription: 'Success',
    })
    .output(DescribeDefaultAuthorizerResponseSchema),
  postDefaultAuthorizer: oc
    .route({
      method: 'POST',
      path: '/default-authorizer',
      description:
        '<p>Sets the default authorizer. This will be used if a websocket connection is made without specifying an authorizer.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">SetDefaultAuthorizer</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        authorizerName: v.pipe(
          v.pipe(v.string(), v.regex(/[\w=,@-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The authorizer name.'),
        ),
      }),
    )
    .output(SetDefaultAuthorizerResponseSchema),
  deleteDefaultAuthorizer: oc
    .route({
      method: 'DELETE',
      path: '/default-authorizer',
      description:
        '<p>Clears the default authorizer.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ClearDefaultAuthorizer</a> action.</p>',
      successDescription: 'Success',
    })
    .output(ClearDefaultAuthorizerResponseSchema),
  getConfirmdestinationConfirmationToken: oc
    .route({
      method: 'GET',
      path: '/confirmdestination/{confirmationToken}',
      description:
        '<p>Confirms a topic rule destination. When you create a rule requiring a destination, IoT sends a confirmation message to the endpoint or base address you specify. The message includes a token which you pass back when calling <code>ConfirmTopicRuleDestination</code> to confirm that you own or have access to the endpoint.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ConfirmTopicRuleDestination</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        confirmationToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
      }),
    )
    .output(ConfirmTopicRuleDestinationResponseSchema),
  postAuditSuppressionsCreate: oc
    .route({
      method: 'POST',
      path: '/audit/suppressions/create',
      description:
        '<p> Creates a Device Defender audit suppression. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateAuditSuppression</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        checkName: v.pipe(
          v.string(),
          v.description(
            'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
          ),
        ),
        resourceIdentifier: v.pipe(
          v.partial(
            v.object({
              deviceCertificateId: v.intersect([
                CertificateIdSchema,
                v.pipe(
                  v.any(),
                  v.description('The ID of the certificate attached to the resource.'),
                ),
              ]),
              caCertificateId: v.intersect([
                CertificateIdSchema,
                v.pipe(
                  v.any(),
                  v.description('The ID of the CA certificate used to authorize the certificate.'),
                ),
              ]),
              cognitoIdentityPoolId: v.intersect([
                CognitoIdentityPoolIdSchema,
                v.pipe(v.any(), v.description('The ID of the Amazon Cognito identity pool.')),
              ]),
              clientId: v.intersect([
                ClientIdSchema,
                v.pipe(v.any(), v.description('The client ID.')),
              ]),
              policyVersionIdentifier: v.intersect([
                PolicyVersionIdentifierSchema,
                v.pipe(
                  v.any(),
                  v.description('The version of the policy associated with the resource.'),
                ),
              ]),
              account: v.intersect([
                AwsAccountIdSchema,
                v.pipe(
                  v.any(),
                  v.description('The account with which the resource is associated.'),
                ),
              ]),
              iamRoleArn: v.intersect([
                RoleArnSchema,
                v.pipe(
                  v.any(),
                  v.description('The ARN of the IAM role that has overly permissive actions.'),
                ),
              ]),
              roleAliasArn: v.intersect([
                RoleAliasArnSchema,
                v.pipe(
                  v.any(),
                  v.description('The ARN of the role alias that has overly permissive actions.'),
                ),
              ]),
              issuerCertificateIdentifier: v.intersect([
                IssuerCertificateIdentifierSchema,
                v.pipe(v.any(), v.description('The issuer certificate identifier.')),
              ]),
              deviceCertificateArn: v.intersect([
                CertificateArnSchema,
                v.pipe(v.any(), v.description('The ARN of the identified device certificate.')),
              ]),
            }),
          ),
          v.description('Information that identifies the noncompliant resource.'),
        ),
        expirationDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(' The epoch timestamp in seconds at which this suppression expires. '),
          ),
        ),
        suppressIndefinitely: v.optional(
          v.pipe(
            v.boolean(),
            v.description(' Indicates whether a suppression should exist indefinitely or not. '),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\p{Graph}\x20]*/u), v.maxCodePoints(1000)),
            v.description(' The description of the audit suppression. '),
          ),
        ),
        clientRequestToken: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            ' Each audit supression must have a unique client request token. If you try to create a new audit suppression with the same token as one that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request.',
          ),
        ),
      }),
    )
    .output(CreateAuditSuppressionResponseSchema),
  getAuthorizerAuthorizerName: oc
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
    .output(DescribeAuthorizerResponseSchema),
  postAuthorizerAuthorizerName: oc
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
    .output(CreateAuthorizerResponseSchema),
  putAuthorizerAuthorizerName: oc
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
    .output(UpdateAuthorizerResponseSchema),
  deleteAuthorizerAuthorizerName: oc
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
    .output(DeleteAuthorizerResponseSchema),
  getBillingGroupsBillingGroupName: oc
    .route({
      method: 'GET',
      path: '/billing-groups/{billingGroupName}',
      description:
        '<p>Returns information about a billing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeBillingGroup</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        billingGroupName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DescribeBillingGroupResponseSchema),
  postBillingGroupsBillingGroupName: oc
    .route({
      method: 'POST',
      path: '/billing-groups/{billingGroupName}',
      description:
        '<p>Creates a billing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateBillingGroup</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        billingGroupName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        billingGroupProperties: v.optional(
          v.pipe(
            v.partial(
              v.object({
                billingGroupDescription: v.intersect([
                  BillingGroupDescriptionSchema,
                  v.pipe(v.any(), v.description('The description of the billing group.')),
                ]),
              }),
            ),
            v.description('The properties of a billing group.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description('Metadata which can be used to manage the billing group.'),
          ),
        ),
      }),
    )
    .output(CreateBillingGroupResponseSchema),
  deleteBillingGroupsBillingGroupName: oc
    .route({
      method: 'DELETE',
      path: '/billing-groups/{billingGroupName}',
      description:
        '<p>Deletes the billing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteBillingGroup</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        billingGroupName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        expectedVersion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(DeleteBillingGroupResponseSchema),
  patchBillingGroupsBillingGroupName: oc
    .route({
      method: 'PATCH',
      path: '/billing-groups/{billingGroupName}',
      description:
        '<p>Updates information about the billing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateBillingGroup</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        billingGroupName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        billingGroupProperties: v.pipe(
          v.partial(
            v.object({
              billingGroupDescription: v.intersect([
                BillingGroupDescriptionSchema,
                v.pipe(v.any(), v.description('The description of the billing group.')),
              ]),
            }),
          ),
          v.description('The properties of a billing group.'),
        ),
        expectedVersion: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The expected version of the billing group. If the version of the billing group does not match the expected version specified in the request, the <code>UpdateBillingGroup</code> request is rejected with a <code>VersionConflictException</code>.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateBillingGroupResponseSchema),
  getCertificates: oc
    .route({
      method: 'GET',
      path: '/certificates',
      description:
        '<p>Lists the certificates registered in your Amazon Web Services account.</p> <p>The results are paginated with a default page size of 25. You can use the returned marker to retrieve additional results.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListCertificates</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        marker: v.optional(
          v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/]+={0,2}/), v.maxCodePoints(1024)),
        ),
        isAscendingOrder: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ListCertificatesResponseSchema),
  postCertificates: oc
    .route({
      method: 'POST',
      path: '/certificates',
      description:
        '<p>Creates an X.509 certificate using the specified certificate signing request. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateCertificateFromCsr</a> action. </p> <note> <p>The CSR must include a public key that is either an RSA key with a length of at least 2048 bits or an ECC key from NIST P-25 or NIST P-384 curves. For supported certificates, consult <a href="https://docs.aws.amazon.com/iot/latest/developerguide/x509-client-certs.html#x509-cert-algorithms"> Certificate signing algorithms supported by IoT</a>. </p> </note> <note> <p>Reusing the same certificate signing request (CSR) results in a distinct certificate.</p> </note> <p>You can create multiple certificates in a batch by creating a directory, copying multiple <code>.csr</code> files into that directory, and then specifying that directory on the command line. The following commands show how to create a batch of certificates given a batch of CSRs. In the following commands, we assume that a set of CSRs are located inside of the directory my-csr-directory:</p> <p>On Linux and OS X, the command is: </p> <p> <code>$ ls my-csr-directory/ | xargs -I {} aws iot create-certificate-from-csr --certificate-signing-request file://my-csr-directory/{}</code> </p> <p>This command lists all of the CSRs in my-csr-directory and pipes each CSR file name to the <code>aws iot create-certificate-from-csr</code> Amazon Web Services CLI command to create a certificate for the corresponding CSR. </p> <p>You can also run the <code>aws iot create-certificate-from-csr</code> part of the command in parallel to speed up the certificate creation process:</p> <p> <code>$ ls my-csr-directory/ | xargs -P 10 -I {} aws iot create-certificate-from-csr --certificate-signing-request file://my-csr-directory/{} </code> </p> <p>On Windows PowerShell, the command to create certificates for all CSRs in my-csr-directory is:</p> <p> <code>&gt; ls -Name my-csr-directory | %{aws iot create-certificate-from-csr --certificate-signing-request file://my-csr-directory/$_} </code> </p> <p>On a Windows command prompt, the command to create certificates for all CSRs in my-csr-directory is:</p> <p> <code>&gt; forfiles /p my-csr-directory /c "cmd /c aws iot create-certificate-from-csr --certificate-signing-request file://@path" </code> </p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        setAsActive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        certificateSigningRequest: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(4096)),
          v.description('The certificate signing request (CSR).'),
        ),
      }),
    )
    .output(CreateCertificateFromCsrResponseSchema),
  getCustomMetricMetricName: oc
    .route({
      method: 'GET',
      path: '/custom-metric/{metricName}',
      description:
        '<p> Gets information about a Device Defender detect custom metric. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeCustomMetric</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        metricName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DescribeCustomMetricResponseSchema),
  postCustomMetricMetricName: oc
    .route({
      method: 'POST',
      path: '/custom-metric/{metricName}',
      description:
        '<p> Use this API to define a Custom Metric published by your devices to Device Defender. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateCustomMetric</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        metricName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        displayName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\p{Graph}\x20]*/u), v.maxCodePoints(128)),
            v.description(
              " The friendly name in the console for the custom metric. This name doesn't have to be unique. Don't use this name as the metric identifier in the device metric report. You can update the friendly name after you define it.",
            ),
          ),
        ),
        metricType: v.pipe(
          v.picklist(['string-list', 'ip-address-list', 'number-list', 'number']),
          v.description(
            '<p> The type of the custom metric. </p> <important> <p>The type <code>number</code> only takes a single metric value as an input, but when you submit the metrics value in the DeviceMetrics report, you must pass it as an array with a single value.</p> </important>',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description(' Metadata that can be used to manage the custom metric. '),
          ),
        ),
        clientRequestToken: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'Each custom metric must have a unique client request token. If you try to create a new custom metric that already exists with a different token, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request. ',
          ),
        ),
      }),
    )
    .output(CreateCustomMetricResponseSchema),
  deleteCustomMetricMetricName: oc
    .route({
      method: 'DELETE',
      path: '/custom-metric/{metricName}',
      description:
        '<p> Deletes a Device Defender detect custom metric. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteCustomMetric</a> action.</p> <note> <p>Before you can delete a custom metric, you must first remove the custom metric from all security profiles it\'s a part of. The security profile associated with the custom metric can be found using the <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_ListSecurityProfiles.html">ListSecurityProfiles</a> API with <code>metricName</code> set to your custom metric name.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        metricName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DeleteCustomMetricResponseSchema),
  patchCustomMetricMetricName: oc
    .route({
      method: 'PATCH',
      path: '/custom-metric/{metricName}',
      description:
        '<p>Updates a Device Defender detect custom metric. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateCustomMetric</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        metricName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        displayName: v.pipe(
          v.pipe(v.string(), v.regex(/[\p{Graph}\x20]*/u), v.maxCodePoints(128)),
          v.description(
            " Field represents a friendly name in the console for the custom metric, it doesn't have to be unique. Don't use this name as the metric identifier in the device metric report. Can be updated. ",
          ),
        ),
      }),
    )
    .output(UpdateCustomMetricResponseSchema),
  getDimensionsName: oc
    .route({
      method: 'GET',
      path: '/dimensions/{name}',
      description:
        '<p>Provides details about a dimension that is defined in your Amazon Web Services accounts.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeDimension</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DescribeDimensionResponseSchema),
  postDimensionsName: oc
    .route({
      method: 'POST',
      path: '/dimensions/{name}',
      description:
        '<p>Create a dimension that you can use to limit the scope of a metric used in a security profile for IoT Device Defender. For example, using a <code>TOPIC_FILTER</code> dimension, you can narrow down the scope of the metric only to MQTT topics whose name match the pattern specified in the dimension.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateDimension</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        type: v.pipe(
          v.literal('TOPIC_FILTER'),
          v.description(
            'Specifies the type of dimension. Supported types: <code>TOPIC_FILTER.</code> ',
          ),
        ),
        stringValues: v.pipe(
          v.pipe(v.array(DimensionStringValueSchema), v.minLength(1), v.maxLength(100)),
          v.description(
            'Specifies the value or list of values for the dimension. For <code>TOPIC_FILTER</code> dimensions, this is a pattern used to match the MQTT topic (for example, "admin/#").',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description('Metadata that can be used to manage the dimension.'),
          ),
        ),
        clientRequestToken: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'Each dimension must have a unique client request token. If you try to create a new dimension with the same token as a dimension that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request.',
          ),
        ),
      }),
    )
    .output(CreateDimensionResponseSchema),
  deleteDimensionsName: oc
    .route({
      method: 'DELETE',
      path: '/dimensions/{name}',
      description:
        '<p>Removes the specified dimension from your Amazon Web Services accounts.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteDimension</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DeleteDimensionResponseSchema),
  patchDimensionsName: oc
    .route({
      method: 'PATCH',
      path: '/dimensions/{name}',
      description:
        '<p>Updates the definition for a dimension. You cannot change the type of a dimension after it is created (you can delete it and recreate it).</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateDimension</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        stringValues: v.pipe(
          v.pipe(v.array(DimensionStringValueSchema), v.minLength(1), v.maxLength(100)),
          v.description(
            'Specifies the value or list of values for the dimension. For <code>TOPIC_FILTER</code> dimensions, this is a pattern used to match the MQTT topic (for example, "admin/#").',
          ),
        ),
      }),
    )
    .output(UpdateDimensionResponseSchema),
  getDomainConfigurationsDomainConfigurationName: oc
    .route({
      method: 'GET',
      path: '/domainConfigurations/{domainConfigurationName}',
      description:
        '<p>Gets summary information about a domain configuration.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeDomainConfiguration</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        domainConfigurationName: v.pipe(
          v.string(),
          v.regex(/[\w.:-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DescribeDomainConfigurationResponseSchema),
  postDomainConfigurationsDomainConfigurationName: oc
    .route({
      method: 'POST',
      path: '/domainConfigurations/{domainConfigurationName}',
      description:
        '<p>Creates a domain configuration.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateDomainConfiguration</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        domainConfigurationName: v.pipe(
          v.string(),
          v.regex(/[\w.-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        domainName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(253)),
            v.description('The name of the domain.'),
          ),
        ),
        serverCertificateArns: v.optional(
          v.pipe(
            v.pipe(v.array(AcmCertificateArnSchema), v.minLength(0), v.maxLength(1)),
            v.description(
              'The ARNs of the certificates that IoT passes to the device during the TLS handshake. Currently you can specify only one certificate ARN. This value is not required for Amazon Web Services-managed domains.',
            ),
          ),
        ),
        validationCertificateArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /arn:aws(-cn|-us-gov|-iso-b|-iso)?:acm:[a-z]{2}-(gov-|iso-|isob-)?[a-z]{4,9}-\d{1}:\d{12}:certificate\/[a-zA-Z0-9\/-]+/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(2048),
            ),
            v.description(
              'The certificate used to validate the server certificate and prove domain name ownership. This certificate must be signed by a public certificate authority. This value is not required for Amazon Web Services-managed domains.',
            ),
          ),
        ),
        authorizerConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                defaultAuthorizerName: v.intersect([
                  AuthorizerNameSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The name of the authorization service for a domain configuration.',
                    ),
                  ),
                ]),
                allowAuthorizerOverride: v.intersect([
                  AllowAuthorizerOverrideSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "A Boolean that specifies whether the domain configuration's authorization service can be overridden.",
                    ),
                  ),
                ]),
              }),
            ),
            v.description('An object that specifies the authorization service for a domain.'),
          ),
        ),
        serviceType: v.optional(
          v.pipe(
            v.picklist(['DATA', 'CREDENTIAL_PROVIDER', 'JOBS']),
            v.description(
              '<p>The type of service delivered by the endpoint.</p> <note> <p>Amazon Web Services IoT Core currently supports only the <code>DATA</code> service type.</p> </note>',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description(
              '<p>Metadata which can be used to manage the domain configuration.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
            ),
          ),
        ),
      }),
    )
    .output(CreateDomainConfigurationResponseSchema),
  putDomainConfigurationsDomainConfigurationName: oc
    .route({
      method: 'PUT',
      path: '/domainConfigurations/{domainConfigurationName}',
      description:
        '<p>Updates values stored in the domain configuration. Domain configurations for default endpoints can\'t be updated.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateDomainConfiguration</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        domainConfigurationName: v.pipe(
          v.string(),
          v.regex(/[\w.:-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        authorizerConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                defaultAuthorizerName: v.intersect([
                  AuthorizerNameSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The name of the authorization service for a domain configuration.',
                    ),
                  ),
                ]),
                allowAuthorizerOverride: v.intersect([
                  AllowAuthorizerOverrideSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "A Boolean that specifies whether the domain configuration's authorization service can be overridden.",
                    ),
                  ),
                ]),
              }),
            ),
            v.description('An object that specifies the authorization service for a domain.'),
          ),
        ),
        domainConfigurationStatus: v.optional(
          v.pipe(
            v.picklist(['ENABLED', 'DISABLED']),
            v.description('The status to which the domain configuration should be updated.'),
          ),
        ),
        removeAuthorizerConfig: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Removes the authorization configuration from a domain.'),
          ),
        ),
      }),
    )
    .output(UpdateDomainConfigurationResponseSchema),
  deleteDomainConfigurationsDomainConfigurationName: oc
    .route({
      method: 'DELETE',
      path: '/domainConfigurations/{domainConfigurationName}',
      description:
        '<p>Deletes the specified domain configuration.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteDomainConfiguration</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        domainConfigurationName: v.pipe(
          v.string(),
          v.regex(/[\w.-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DeleteDomainConfigurationResponseSchema),
  postDynamicThingGroupsThingGroupName: oc
    .route({
      method: 'POST',
      path: '/dynamic-thing-groups/{thingGroupName}',
      description:
        '<p>Creates a dynamic thing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateDynamicThingGroup</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        thingGroupName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        thingGroupProperties: v.optional(
          v.pipe(
            v.partial(
              v.object({
                thingGroupDescription: v.intersect([
                  ThingGroupDescriptionSchema,
                  v.pipe(v.any(), v.description('The thing group description.')),
                ]),
                attributePayload: v.intersect([
                  AttributePayloadSchema,
                  v.pipe(v.any(), v.description('The thing group attributes in JSON format.')),
                ]),
              }),
            ),
            v.description('Thing group properties.'),
          ),
        ),
        indexName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description(
              '<p>The dynamic thing group index name.</p> <note> <p>Currently one index is supported: <code>AWS_Things</code>.</p> </note>',
            ),
          ),
        ),
        queryString: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            '<p>The dynamic thing group search query string.</p> <p>See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/query-syntax.html">Query Syntax</a> for information about query string syntax.</p>',
          ),
        ),
        queryVersion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>The dynamic thing group query version.</p> <note> <p>Currently one query version is supported: "2017-09-30". If not specified, the query version defaults to this value.</p> </note>',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description('Metadata which can be used to manage the dynamic thing group.'),
          ),
        ),
      }),
    )
    .output(CreateDynamicThingGroupResponseSchema),
  deleteDynamicThingGroupsThingGroupName: oc
    .route({
      method: 'DELETE',
      path: '/dynamic-thing-groups/{thingGroupName}',
      description:
        '<p>Deletes a dynamic thing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteDynamicThingGroup</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        thingGroupName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        expectedVersion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(DeleteDynamicThingGroupResponseSchema),
  patchDynamicThingGroupsThingGroupName: oc
    .route({
      method: 'PATCH',
      path: '/dynamic-thing-groups/{thingGroupName}',
      description:
        '<p>Updates a dynamic thing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateDynamicThingGroup</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        thingGroupName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        thingGroupProperties: v.pipe(
          v.partial(
            v.object({
              thingGroupDescription: v.intersect([
                ThingGroupDescriptionSchema,
                v.pipe(v.any(), v.description('The thing group description.')),
              ]),
              attributePayload: v.intersect([
                AttributePayloadSchema,
                v.pipe(v.any(), v.description('The thing group attributes in JSON format.')),
              ]),
            }),
          ),
          v.description('Thing group properties.'),
        ),
        expectedVersion: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The expected version of the dynamic thing group to update.'),
          ),
        ),
        indexName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description(
              '<p>The dynamic thing group index to update.</p> <note> <p>Currently one index is supported: <code>AWS_Things</code>.</p> </note>',
            ),
          ),
        ),
        queryString: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('The dynamic thing group search query string to update.'),
          ),
        ),
        queryVersion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>The dynamic thing group query version to update.</p> <note> <p>Currently one query version is supported: "2017-09-30". If not specified, the query version defaults to this value.</p> </note>',
            ),
          ),
        ),
      }),
    )
    .output(UpdateDynamicThingGroupResponseSchema),
  getFleetMetricMetricName: oc
    .route({
      method: 'GET',
      path: '/fleet-metric/{metricName}',
      description:
        '<p>Gets information about the specified fleet metric.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeFleetMetric</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        metricName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_\-\.]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DescribeFleetMetricResponseSchema),
  putFleetMetricMetricName: oc
    .route({
      method: 'PUT',
      path: '/fleet-metric/{metricName}',
      description:
        '<p>Creates a fleet metric.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateFleetMetric</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        metricName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_\-\.]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        queryString: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The search query string.'),
        ),
        aggregationType: v.pipe(
          v.partial(
            v.object({
              name: v.intersect([
                AggregationTypeNameSchema,
                v.pipe(v.any(), v.description('The name of the aggregation type.')),
              ]),
              values: v.intersect([
                AggregationTypeValuesSchema,
                v.pipe(v.any(), v.description('A list of the values of aggregation types.')),
              ]),
            }),
          ),
          v.description('The type of aggregation queries.'),
        ),
        period: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(86400)),
          v.description(
            'The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be multiple of 60.',
          ),
        ),
        aggregationField: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The field to aggregate.'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\p{Graph}\x20]*/u), v.maxCodePoints(1024)),
            v.description('The fleet metric description.'),
          ),
        ),
        queryVersion: v.optional(v.pipe(v.string(), v.description('The query version.'))),
        indexName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description('The name of the index to search.'),
          ),
        ),
        unit: v.optional(
          v.pipe(
            v.picklist([
              'Seconds',
              'Microseconds',
              'Milliseconds',
              'Bytes',
              'Kilobytes',
              'Megabytes',
              'Gigabytes',
              'Terabytes',
              'Bits',
              'Kilobits',
              'Megabits',
              'Gigabits',
              'Terabits',
              'Percent',
              'Count',
              'Bytes/Second',
              'Kilobytes/Second',
              'Megabytes/Second',
              'Gigabytes/Second',
              'Terabytes/Second',
              'Bits/Second',
              'Kilobits/Second',
              'Megabits/Second',
              'Gigabits/Second',
              'Terabits/Second',
              'Count/Second',
              'None',
            ]),
            v.description(
              'Used to support unit transformation such as milliseconds to seconds. The unit must be supported by <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW metric</a>. Default to null.',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description('Metadata, which can be used to manage the fleet metric.'),
          ),
        ),
      }),
    )
    .output(CreateFleetMetricResponseSchema),
  deleteFleetMetricMetricName: oc
    .route({
      method: 'DELETE',
      path: '/fleet-metric/{metricName}',
      description:
        '<p>Deletes the specified fleet metric. Returns successfully with no error if the deletion is successful or you specify a fleet metric that doesn\'t exist.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteFleetMetric</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        metricName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_\-\.]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        expectedVersion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
  patchFleetMetricMetricName: oc
    .route({
      method: 'PATCH',
      path: '/fleet-metric/{metricName}',
      description:
        '<p>Updates the data for a fleet metric.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateFleetMetric</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        metricName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_\-\.]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        queryString: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('The search query string.')),
        ),
        aggregationType: v.optional(
          v.pipe(
            v.partial(
              v.object({
                name: v.intersect([
                  AggregationTypeNameSchema,
                  v.pipe(v.any(), v.description('The name of the aggregation type.')),
                ]),
                values: v.intersect([
                  AggregationTypeValuesSchema,
                  v.pipe(v.any(), v.description('A list of the values of aggregation types.')),
                ]),
              }),
            ),
            v.description('The type of aggregation queries.'),
          ),
        ),
        period: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(86400)),
            v.description(
              'The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be multiple of 60.',
            ),
          ),
        ),
        aggregationField: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('The field to aggregate.')),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\p{Graph}\x20]*/u), v.maxCodePoints(1024)),
            v.description('The description of the fleet metric.'),
          ),
        ),
        queryVersion: v.optional(v.pipe(v.string(), v.description('The version of the query.'))),
        indexName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The name of the index to search.'),
        ),
        unit: v.optional(
          v.pipe(
            v.picklist([
              'Seconds',
              'Microseconds',
              'Milliseconds',
              'Bytes',
              'Kilobytes',
              'Megabytes',
              'Gigabytes',
              'Terabytes',
              'Bits',
              'Kilobits',
              'Megabits',
              'Gigabits',
              'Terabits',
              'Percent',
              'Count',
              'Bytes/Second',
              'Kilobytes/Second',
              'Megabytes/Second',
              'Gigabytes/Second',
              'Terabytes/Second',
              'Bits/Second',
              'Kilobits/Second',
              'Megabits/Second',
              'Gigabits/Second',
              'Terabits/Second',
              'Count/Second',
              'None',
            ]),
            v.description(
              'Used to support unit transformation such as milliseconds to seconds. The unit must be supported by <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW metric</a>.',
            ),
          ),
        ),
        expectedVersion: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The expected version of the fleet metric record in the registry.'),
          ),
        ),
      }),
    ),
  getJobsJobId: oc
    .route({
      method: 'GET',
      path: '/jobs/{jobId}',
      description:
        '<p>Describes a job.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeJob</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    )
    .output(DescribeJobResponseSchema),
  putJobsJobId: oc
    .route({
      method: 'PUT',
      path: '/jobs/{jobId}',
      description:
        '<p>Creates a job.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateJob</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        targets: v.pipe(
          v.pipe(v.array(TargetArnSchema), v.minLength(1)),
          v.description('A list of things and thing groups to which the job should be sent.'),
        ),
        documentSource: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1350)),
            v.description(
              "<p>An S3 link to the job document. Required if you don't specify a value for <code>document</code>.</p> <note> <p>If the job document resides in an S3 bucket, you must use a placeholder link when specifying the document.</p> <p>The placeholder link is of the following form:</p> <p> <code>${aws:iot:s3-presigned-url:https://s3.amazonaws.com/<i>bucket</i>/<i>key</i>}</code> </p> <p>where <i>bucket</i> is your bucket name and <i>key</i> is the object in the bucket to which you are linking.</p> </note>",
            ),
          ),
        ),
        document: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(32768)),
            v.description(
              "The job document. Required if you don't specify a value for <code>documentSource</code>.",
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[^\p{C}]+/u), v.maxCodePoints(2028)),
            v.description('A short text description of the job.'),
          ),
        ),
        presignedUrlConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                roleArn: v.intersect([
                  RoleArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The ARN of an IAM role that grants grants permission to download files from the S3 bucket where the job data/updates are stored. The role must also grant permission for IoT to download the files.</p> <important> <p>For information about addressing the confused deputy problem, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/cross-service-confused-deputy-prevention.html">cross-service confused deputy prevention</a> in the <i>Amazon Web Services IoT Core developer guide</i>.</p> </important>',
                    ),
                  ),
                ]),
                expiresInSec: v.intersect([
                  ExpiresInSecSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'How long (in seconds) pre-signed URLs are valid. Valid values are 60 - 3600, the default value is 3600 seconds. Pre-signed URLs are generated when Jobs receives an MQTT request for the job document.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Configuration for pre-signed S3 URLs.'),
          ),
        ),
        targetSelection: v.optional(
          v.pipe(
            v.picklist(['CONTINUOUS', 'SNAPSHOT']),
            v.description(
              '<p>Specifies whether the job will continue to run (CONTINUOUS), or will be complete after all those things specified as targets have completed the job (SNAPSHOT). If continuous, the job may also be run on a thing when a change is detected in a target. For example, a job will run on a thing when the thing is added to a target group, even after the job was completed by all things originally in the group.</p> <note> <p>We recommend that you use continuous jobs instead of snapshot jobs for dynamic thing group targets. By using continuous jobs, devices that join the group receive the job execution even after the job has been created.</p> </note>',
            ),
          ),
        ),
        jobExecutionsRolloutConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                maximumPerMinute: v.intersect([
                  MaxJobExecutionsPerMinSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The maximum number of things that will be notified of a pending job, per minute. This parameter allows you to create a staged rollout.',
                    ),
                  ),
                ]),
                exponentialRate: v.intersect([
                  ExponentialRolloutRateSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The rate of increase for a job rollout. This parameter allows you to define an exponential rate for a job rollout.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Allows you to create a staged rollout of a job.'),
          ),
        ),
        abortConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                criteriaList: v.intersect([
                  AbortCriteriaListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The list of criteria that determine when and how to abort the job.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The criteria that determine when and how a job abort takes place.'),
          ),
        ),
        timeoutConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                inProgressTimeoutInMinutes: v.intersect([
                  InProgressTimeoutInMinutesSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "Specifies the amount of time, in minutes, this device has to finish execution of this job. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The in progress timer can't be updated and will apply to all job executions for the job. Whenever a job execution remains in the IN_PROGRESS status for longer than this interval, the job execution will fail and switch to the terminal <code>TIMED_OUT</code> status.",
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description('Metadata which can be used to manage the job.'),
          ),
        ),
        namespaceId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/)),
            v.description(
              '<p>The namespace used to indicate that a job is a customer-managed job.</p> <p>When you specify a value for this parameter, Amazon Web Services IoT Core sends jobs notifications to MQTT topics that contain the value in the following format.</p> <p> <code>$aws/things/<i>THING_NAME</i>/jobs/<i>JOB_ID</i>/notify-namespace-<i>NAMESPACE_ID</i>/</code> </p> <note> <p>The <code>namespaceId</code> feature is in public preview.</p> </note>',
            ),
          ),
        ),
        jobTemplateArn: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^arn:[!-~]+$/), v.minCodePoints(1), v.maxCodePoints(1600)),
            v.description('The ARN of the job template used to create the job.'),
          ),
        ),
        jobExecutionsRetryConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                criteriaList: v.intersect([
                  RetryCriteriaListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The list of criteria that determines how many retries are allowed for each failure type for a job.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The configuration that determines how many retries are allowed for each failure type for a job.',
            ),
          ),
        ),
        documentParameters: v.optional(
          v.pipe(
            v.record(v.string(), ParameterValueSchema),
            v.description(
              "<p>Parameters of an Amazon Web Services managed template that you can specify to create the job document.</p> <note> <p> <code>documentParameters</code> can only be used when creating jobs from Amazon Web Services managed templates. This parameter can't be used with custom job templates or to create jobs from them.</p> </note>",
            ),
          ),
        ),
        schedulingConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                startTime: v.intersect([
                  StringDateTimeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The time a job will begin rollout of the job document to all devices in the target group for a job. The <code>startTime</code> can be scheduled up to a year in advance and must be scheduled a minimum of thirty minutes from the current time. The date and time format for the <code>startTime</code> is YYYY-MM-DD for the date and HH:MM for the time.',
                    ),
                  ),
                ]),
                endTime: v.intersect([
                  StringDateTimeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The time a job will stop rollout of the job document to all devices in the target group for a job. The <code>endTime</code> must take place no later than two years from the current time and be scheduled a minimum of thirty minutes from the current time. The minimum duration between <code>startTime</code> and <code>endTime</code> is thirty minutes. The maximum duration between <code>startTime</code> and <code>endTime</code> is two years. The date and time format for the <code>endTime</code> is YYYY-MM-DD for the date and HH:MM for the time.',
                    ),
                  ),
                ]),
                endBehavior: v.intersect([
                  JobEndBehaviorSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Specifies the end behavior for all job executions after a job reaches the selected <code>endTime</code>. If <code>endTime</code> is not selected when creating the job, then <code>endBehavior</code> does not apply.',
                    ),
                  ),
                ]),
                maintenanceWindows: v.intersect([
                  MaintenanceWindowsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An optional configuration within the <code>SchedulingConfig</code> to setup a recurring maintenance window with a predetermined start time and duration for the rollout of a job document to all devices in a target group for a job.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies the date and time that a job will begin the rollout of the job document to all devices in the target group. Additionally, you can specify the end behavior for each job execution when it reaches the scheduled end time.',
            ),
          ),
        ),
      }),
    )
    .output(CreateJobResponseSchema),
  deleteJobsJobId: oc
    .route({
      method: 'DELETE',
      path: '/jobs/{jobId}',
      description:
        '<p>Deletes a job and its related job executions.</p> <p>Deleting a job may take time, depending on the number of job executions created for the job and various other factors. While the job is being deleted, the status of the job will be shown as "DELETION_IN_PROGRESS". Attempting to delete or cancel a job whose status is already "DELETION_IN_PROGRESS" will result in an error.</p> <p>Only 10 jobs may have status "DELETION_IN_PROGRESS" at the same time, or a LimitExceededException will occur.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteJob</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        namespaceId: v.optional(v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/))),
      }),
    ),
  patchJobsJobId: oc
    .route({
      method: 'PATCH',
      path: '/jobs/{jobId}',
      description:
        '<p>Updates supported fields of the specified job.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateJob</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        namespaceId: v.optional(v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/))),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[^\p{C}]+/u), v.maxCodePoints(2028)),
            v.description('A short text description of the job.'),
          ),
        ),
        presignedUrlConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                roleArn: v.intersect([
                  RoleArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The ARN of an IAM role that grants grants permission to download files from the S3 bucket where the job data/updates are stored. The role must also grant permission for IoT to download the files.</p> <important> <p>For information about addressing the confused deputy problem, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/cross-service-confused-deputy-prevention.html">cross-service confused deputy prevention</a> in the <i>Amazon Web Services IoT Core developer guide</i>.</p> </important>',
                    ),
                  ),
                ]),
                expiresInSec: v.intersect([
                  ExpiresInSecSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'How long (in seconds) pre-signed URLs are valid. Valid values are 60 - 3600, the default value is 3600 seconds. Pre-signed URLs are generated when Jobs receives an MQTT request for the job document.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Configuration for pre-signed S3 URLs.'),
          ),
        ),
        jobExecutionsRolloutConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                maximumPerMinute: v.intersect([
                  MaxJobExecutionsPerMinSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The maximum number of things that will be notified of a pending job, per minute. This parameter allows you to create a staged rollout.',
                    ),
                  ),
                ]),
                exponentialRate: v.intersect([
                  ExponentialRolloutRateSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The rate of increase for a job rollout. This parameter allows you to define an exponential rate for a job rollout.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Allows you to create a staged rollout of a job.'),
          ),
        ),
        abortConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                criteriaList: v.intersect([
                  AbortCriteriaListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The list of criteria that determine when and how to abort the job.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The criteria that determine when and how a job abort takes place.'),
          ),
        ),
        timeoutConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                inProgressTimeoutInMinutes: v.intersect([
                  InProgressTimeoutInMinutesSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "Specifies the amount of time, in minutes, this device has to finish execution of this job. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The in progress timer can't be updated and will apply to all job executions for the job. Whenever a job execution remains in the IN_PROGRESS status for longer than this interval, the job execution will fail and switch to the terminal <code>TIMED_OUT</code> status.",
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
            ),
          ),
        ),
        jobExecutionsRetryConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                criteriaList: v.intersect([
                  RetryCriteriaListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The list of criteria that determines how many retries are allowed for each failure type for a job.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The configuration that determines how many retries are allowed for each failure type for a job.',
            ),
          ),
        ),
      }),
    ),
  getJobTemplatesJobTemplateId: oc
    .route({
      method: 'GET',
      path: '/job-templates/{jobTemplateId}',
      description: 'Returns information about a job template.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        jobTemplateId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    )
    .output(DescribeJobTemplateResponseSchema),
  putJobTemplatesJobTemplateId: oc
    .route({
      method: 'PUT',
      path: '/job-templates/{jobTemplateId}',
      description:
        '<p>Creates a job template.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateJobTemplate</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        jobTemplateId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        jobArn: v.optional(
          v.pipe(
            v.string(),
            v.description('The ARN of the job to use as the basis for the job template.'),
          ),
        ),
        documentSource: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1350)),
            v.description(
              "<p>An S3 link to the job document to use in the template. Required if you don't specify a value for <code>document</code>.</p> <note> <p>If the job document resides in an S3 bucket, you must use a placeholder link when specifying the document.</p> <p>The placeholder link is of the following form:</p> <p> <code>${aws:iot:s3-presigned-url:https://s3.amazonaws.com/<i>bucket</i>/<i>key</i>}</code> </p> <p>where <i>bucket</i> is your bucket name and <i>key</i> is the object in the bucket to which you are linking.</p> </note>",
            ),
          ),
        ),
        document: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(32768)),
            v.description(
              "The job document. Required if you don't specify a value for <code>documentSource</code>.",
            ),
          ),
        ),
        description: v.pipe(
          v.pipe(v.string(), v.regex(/[^\p{C}]+/u), v.maxCodePoints(2028)),
          v.description('A description of the job document.'),
        ),
        presignedUrlConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                roleArn: v.intersect([
                  RoleArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The ARN of an IAM role that grants grants permission to download files from the S3 bucket where the job data/updates are stored. The role must also grant permission for IoT to download the files.</p> <important> <p>For information about addressing the confused deputy problem, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/cross-service-confused-deputy-prevention.html">cross-service confused deputy prevention</a> in the <i>Amazon Web Services IoT Core developer guide</i>.</p> </important>',
                    ),
                  ),
                ]),
                expiresInSec: v.intersect([
                  ExpiresInSecSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'How long (in seconds) pre-signed URLs are valid. Valid values are 60 - 3600, the default value is 3600 seconds. Pre-signed URLs are generated when Jobs receives an MQTT request for the job document.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Configuration for pre-signed S3 URLs.'),
          ),
        ),
        jobExecutionsRolloutConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                maximumPerMinute: v.intersect([
                  MaxJobExecutionsPerMinSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The maximum number of things that will be notified of a pending job, per minute. This parameter allows you to create a staged rollout.',
                    ),
                  ),
                ]),
                exponentialRate: v.intersect([
                  ExponentialRolloutRateSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The rate of increase for a job rollout. This parameter allows you to define an exponential rate for a job rollout.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Allows you to create a staged rollout of a job.'),
          ),
        ),
        abortConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                criteriaList: v.intersect([
                  AbortCriteriaListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The list of criteria that determine when and how to abort the job.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The criteria that determine when and how a job abort takes place.'),
          ),
        ),
        timeoutConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                inProgressTimeoutInMinutes: v.intersect([
                  InProgressTimeoutInMinutesSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "Specifies the amount of time, in minutes, this device has to finish execution of this job. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The in progress timer can't be updated and will apply to all job executions for the job. Whenever a job execution remains in the IN_PROGRESS status for longer than this interval, the job execution will fail and switch to the terminal <code>TIMED_OUT</code> status.",
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description('Metadata that can be used to manage the job template.'),
          ),
        ),
        jobExecutionsRetryConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                criteriaList: v.intersect([
                  RetryCriteriaListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The list of criteria that determines how many retries are allowed for each failure type for a job.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The configuration that determines how many retries are allowed for each failure type for a job.',
            ),
          ),
        ),
        maintenanceWindows: v.optional(
          v.pipe(
            v.array(MaintenanceWindowSchema),
            v.description(
              'Allows you to configure an optional maintenance window for the rollout of a job document to all devices in the target group for a job.',
            ),
          ),
        ),
      }),
    )
    .output(CreateJobTemplateResponseSchema),
  deleteJobTemplatesJobTemplateId: oc
    .route({
      method: 'DELETE',
      path: '/job-templates/{jobTemplateId}',
      description: 'Deletes the specified job template.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        jobTemplateId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    ),
  postKeysAndCertificate: oc
    .route({
      method: 'POST',
      path: '/keys-and-certificate',
      description:
        '<p>Creates a 2048-bit RSA key pair and issues an X.509 certificate using the issued public key. You can also call <code>CreateKeysAndCertificate</code> over MQTT from a device, for more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-wo-cert.html#provision-mqtt-api">Provisioning MQTT API</a>.</p> <p> <b>Note</b> This is the only time IoT issues the private key for this certificate, so it is important to keep it in a secure location.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateKeysAndCertificate</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        setAsActive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(CreateKeysAndCertificateResponseSchema),
  getMitigationactionsActionsActionName: oc
    .route({
      method: 'GET',
      path: '/mitigationactions/actions/{actionName}',
      description:
        '<p>Gets information about a mitigation action.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeMitigationAction</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ actionName: v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/), v.maxCodePoints(128)) }),
    )
    .output(DescribeMitigationActionResponseSchema),
  postMitigationactionsActionsActionName: oc
    .route({
      method: 'POST',
      path: '/mitigationactions/actions/{actionName}',
      description:
        '<p>Defines an action that can be applied to audit findings by using StartAuditMitigationActionsTask. Only certain types of mitigation actions can be applied to specific check names. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/device-defender-mitigation-actions.html">Mitigation actions</a>. Each mitigation action can apply only one type of change.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateMitigationAction</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        actionName: v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/), v.maxCodePoints(128)),
        roleArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The ARN of the IAM role that is used to apply the mitigation action.'),
        ),
        actionParams: v.pipe(
          v.partial(
            v.object({
              updateDeviceCertificateParams: v.intersect([
                UpdateDeviceCertificateParamsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Parameters to define a mitigation action that changes the state of the device certificate to inactive.',
                  ),
                ),
              ]),
              updateCACertificateParams: v.intersect([
                UpdateCACertificateParamsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Parameters to define a mitigation action that changes the state of the CA certificate to inactive.',
                  ),
                ),
              ]),
              addThingsToThingGroupParams: v.intersect([
                AddThingsToThingGroupParamsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Parameters to define a mitigation action that moves devices associated with a certificate to one or more specified thing groups, typically for quarantine.',
                  ),
                ),
              ]),
              replaceDefaultPolicyVersionParams: v.intersect([
                ReplaceDefaultPolicyVersionParamsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Parameters to define a mitigation action that adds a blank policy to restrict permissions.',
                  ),
                ),
              ]),
              enableIoTLoggingParams: v.intersect([
                EnableIoTLoggingParamsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Parameters to define a mitigation action that enables Amazon Web Services IoT Core logging at a specified level of detail.',
                  ),
                ),
              ]),
              publishFindingToSnsParams: v.intersect([
                PublishFindingToSnsParamsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Parameters to define a mitigation action that publishes findings to Amazon Simple Notification Service (Amazon SNS. You can implement your own custom actions in response to the Amazon SNS messages.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'The set of parameters for this mitigation action. You can specify only one type of parameter (in other words, you can apply only one action for each defined mitigation action).',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description('Metadata that can be used to manage the mitigation action.'),
          ),
        ),
      }),
    )
    .output(CreateMitigationActionResponseSchema),
  deleteMitigationactionsActionsActionName: oc
    .route({
      method: 'DELETE',
      path: '/mitigationactions/actions/{actionName}',
      description:
        '<p>Deletes a defined mitigation action from your Amazon Web Services accounts.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteMitigationAction</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ actionName: v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/), v.maxCodePoints(128)) }),
    )
    .output(DeleteMitigationActionResponseSchema),
  patchMitigationactionsActionsActionName: oc
    .route({
      method: 'PATCH',
      path: '/mitigationactions/actions/{actionName}',
      description:
        '<p>Updates the definition for the specified mitigation action.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateMitigationAction</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        actionName: v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/), v.maxCodePoints(128)),
        roleArn: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
            v.description('The ARN of the IAM role that is used to apply the mitigation action.'),
          ),
        ),
        actionParams: v.optional(
          v.pipe(
            v.partial(
              v.object({
                updateDeviceCertificateParams: v.intersect([
                  UpdateDeviceCertificateParamsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Parameters to define a mitigation action that changes the state of the device certificate to inactive.',
                    ),
                  ),
                ]),
                updateCACertificateParams: v.intersect([
                  UpdateCACertificateParamsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Parameters to define a mitigation action that changes the state of the CA certificate to inactive.',
                    ),
                  ),
                ]),
                addThingsToThingGroupParams: v.intersect([
                  AddThingsToThingGroupParamsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Parameters to define a mitigation action that moves devices associated with a certificate to one or more specified thing groups, typically for quarantine.',
                    ),
                  ),
                ]),
                replaceDefaultPolicyVersionParams: v.intersect([
                  ReplaceDefaultPolicyVersionParamsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Parameters to define a mitigation action that adds a blank policy to restrict permissions.',
                    ),
                  ),
                ]),
                enableIoTLoggingParams: v.intersect([
                  EnableIoTLoggingParamsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Parameters to define a mitigation action that enables Amazon Web Services IoT Core logging at a specified level of detail.',
                    ),
                  ),
                ]),
                publishFindingToSnsParams: v.intersect([
                  PublishFindingToSnsParamsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Parameters to define a mitigation action that publishes findings to Amazon Simple Notification Service (Amazon SNS. You can implement your own custom actions in response to the Amazon SNS messages.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The set of parameters for this mitigation action. You can specify only one type of parameter (in other words, you can apply only one action for each defined mitigation action).',
            ),
          ),
        ),
      }),
    )
    .output(UpdateMitigationActionResponseSchema),
  getOtaUpdatesOtaUpdateId: oc
    .route({
      method: 'GET',
      path: '/otaUpdates/{otaUpdateId}',
      description:
        '<p>Gets an OTA update.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetOTAUpdate</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        otaUpdateId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(GetOTAUpdateResponseSchema),
  postOtaUpdatesOtaUpdateId: oc
    .route({
      method: 'POST',
      path: '/otaUpdates/{otaUpdateId}',
      description:
        '<p>Creates an IoT OTA update on a target group of things or groups.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateOTAUpdate</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        otaUpdateId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[^\p{C}]+/u), v.maxCodePoints(2028)),
            v.description('The description of the OTA update.'),
          ),
        ),
        targets: v.pipe(
          v.pipe(v.array(TargetSchema), v.minLength(1)),
          v.description('The devices targeted to receive OTA updates.'),
        ),
        protocols: v.optional(
          v.pipe(
            v.pipe(v.array(ProtocolSchema), v.minLength(1), v.maxLength(2)),
            v.description(
              'The protocol used to transfer the OTA update image. Valid values are [HTTP], [MQTT], [HTTP, MQTT]. When both HTTP and MQTT are specified, the target device can choose the protocol.',
            ),
          ),
        ),
        targetSelection: v.optional(
          v.pipe(
            v.picklist(['CONTINUOUS', 'SNAPSHOT']),
            v.description(
              'Specifies whether the update will continue to run (CONTINUOUS), or will be complete after all the things specified as targets have completed the update (SNAPSHOT). If continuous, the update may also be run on a thing when a change is detected in a target. For example, an update will run on a thing when the thing is added to a target group, even after the update was completed by all things originally in the group. Valid values: CONTINUOUS | SNAPSHOT.',
            ),
          ),
        ),
        awsJobExecutionsRolloutConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                maximumPerMinute: v.intersect([
                  MaximumPerMinuteSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The maximum number of OTA update job executions started per minute.',
                    ),
                  ),
                ]),
                exponentialRate: v.intersect([
                  AwsJobExponentialRolloutRateSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The rate of increase for a job rollout. This parameter allows you to define an exponential rate increase for a job rollout.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Configuration for the rollout of OTA updates.'),
          ),
        ),
        awsJobPresignedUrlConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                expiresInSec: v.intersect([
                  ExpiresInSecondsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'How long (in seconds) pre-signed URLs are valid. Valid values are 60 - 3600, the default value is 1800 seconds. Pre-signed URLs are generated when a request for the job document is received.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Configuration information for pre-signed URLs. Valid when <code>protocols</code> contains HTTP.',
            ),
          ),
        ),
        awsJobAbortConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                abortCriteriaList: v.intersect([
                  AwsJobAbortCriteriaListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The list of criteria that determine when and how to abort the job.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The criteria that determine when and how a job abort takes place.'),
          ),
        ),
        awsJobTimeoutConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                inProgressTimeoutInMinutes: v.intersect([
                  AwsJobTimeoutInProgressTimeoutInMinutesSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "Specifies the amount of time, in minutes, this device has to finish execution of this job. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The in progress timer can't be updated and will apply to all job executions for the job. Whenever a job execution remains in the IN_PROGRESS status for longer than this interval, the job execution will fail and switch to the terminal <code>TIMED_OUT</code> status.",
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
            ),
          ),
        ),
        files: v.pipe(
          v.pipe(v.array(OTAUpdateFileSchema), v.minLength(1)),
          v.description('The files to be streamed by the OTA update.'),
        ),
        roleArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description(
            'The IAM role that grants Amazon Web Services IoT Core access to the Amazon S3, IoT jobs and Amazon Web Services Code Signing resources to create an OTA update job.',
          ),
        ),
        additionalParameters: v.optional(
          v.pipe(
            v.record(v.string(), ValueSchema),
            v.description('A list of additional OTA update parameters which are name-value pairs.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description('Metadata which can be used to manage updates.'),
          ),
        ),
      }),
    )
    .output(CreateOTAUpdateResponseSchema),
  deleteOtaUpdatesOtaUpdateId: oc
    .route({
      method: 'DELETE',
      path: '/otaUpdates/{otaUpdateId}',
      description:
        '<p>Delete an OTA update.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteOTAUpdate</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        otaUpdateId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        deleteStream: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        forceDeleteAWSJob: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(DeleteOTAUpdateResponseSchema),
  getPoliciesPolicyName: oc
    .route({
      method: 'GET',
      path: '/policies/{policyName}',
      description:
        '<p>Gets information about the specified policy with the policy document of the default version.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetPolicy</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        policyName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(GetPolicyResponseSchema),
  postPoliciesPolicyName: oc
    .route({
      method: 'POST',
      path: '/policies/{policyName}',
      description:
        '<p>Creates an IoT policy.</p> <p>The created policy is the default version for the policy. This operation creates a policy version with a version identifier of <b>1</b> and sets <b>1</b> as the policy\'s default version.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreatePolicy</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        policyName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        policyDocument: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(404600)),
          v.description(
            'The JSON document that describes the policy. <b>policyDocument</b> must have a minimum length of 1, with a maximum length of 2048, excluding whitespace.',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description(
              '<p>Metadata which can be used to manage the policy.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
            ),
          ),
        ),
      }),
    )
    .output(CreatePolicyResponseSchema),
  deletePoliciesPolicyName: oc
    .route({
      method: 'DELETE',
      path: '/policies/{policyName}',
      description:
        '<p>Deletes the specified policy.</p> <p>A policy cannot be deleted if it has non-default versions or it is attached to any certificate.</p> <p>To delete a policy, use the <a>DeletePolicyVersion</a> action to delete all non-default versions of the policy; use the <a>DetachPolicy</a> action to detach the policy from any certificate; and then use the DeletePolicy action to delete the policy.</p> <p>When a policy is deleted using DeletePolicy, its default version is deleted with it.</p> <note> <p>Because of the distributed nature of Amazon Web Services, it can take up to five minutes after a policy is detached before it\'s ready to be deleted.</p> </note> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeletePolicy</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        policyName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
  getPoliciesPolicyNameVersion: oc
    .route({
      method: 'GET',
      path: '/policies/{policyName}/version',
      description:
        '<p>Lists the versions of the specified policy and identifies the default version.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListPolicyVersions</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        policyName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(ListPolicyVersionsResponseSchema),
  postPoliciesPolicyNameVersion: oc
    .route({
      method: 'POST',
      path: '/policies/{policyName}/version',
      description:
        '<p>Creates a new version of the specified IoT policy. To update a policy, create a new policy version. A managed policy can have up to five versions. If the policy has five versions, you must use <a>DeletePolicyVersion</a> to delete an existing version before you create a new one.</p> <p>Optionally, you can set the new version as the policy\'s default version. The default version is the operative version (that is, the version that is in effect for the certificates to which the policy is attached).</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreatePolicyVersion</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        policyName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        setAsDefault: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        policyDocument: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(404600)),
          v.description(
            'The JSON document that describes the policy. Minimum length of 1. Maximum length of 2048, excluding whitespace.',
          ),
        ),
      }),
    )
    .output(CreatePolicyVersionResponseSchema),
  postProvisioningTemplatesTemplateNameProvisioningClaim: oc
    .route({
      method: 'POST',
      path: '/provisioning-templates/{templateName}/provisioning-claim',
      description:
        '<p>Creates a provisioning claim.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateProvisioningClaim</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        templateName: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(36),
        ),
      }),
    )
    .output(CreateProvisioningClaimResponseSchema),
  getProvisioningTemplates: oc
    .route({
      method: 'GET',
      path: '/provisioning-templates',
      description:
        '<p>Lists the provisioning templates in your Amazon Web Services account.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListProvisioningTemplates</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(ListProvisioningTemplatesResponseSchema),
  postProvisioningTemplates: oc
    .route({
      method: 'POST',
      path: '/provisioning-templates',
      description:
        '<p>Creates a provisioning template.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateProvisioningTemplate</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        templateName: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9A-Za-z_-]+$/), v.minCodePoints(1), v.maxCodePoints(36)),
          v.description('The name of the provisioning template.'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[^\p{C}]*/u), v.minCodePoints(0), v.maxCodePoints(500)),
            v.description('The description of the provisioning template.'),
          ),
        ),
        templateBody: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(10240)),
          v.description('The JSON formatted contents of the provisioning template.'),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('True to enable the provisioning template, otherwise false.'),
          ),
        ),
        provisioningRoleArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description(
            'The role ARN for the role associated with the provisioning template. This IoT role grants permission to provision a device.',
          ),
        ),
        preProvisioningHook: v.optional(
          v.pipe(
            v.partial(
              v.object({
                payloadVersion: v.intersect([
                  PayloadVersionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The payload that was sent to the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
                    ),
                  ),
                ]),
                targetArn: v.intersect([
                  TargetArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The ARN of the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Structure that contains <code>payloadVersion</code> and <code>targetArn</code>.',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description(
              '<p>Metadata which can be used to manage the provisioning template.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['FLEET_PROVISIONING', 'JITP']),
            v.description(
              'The type you define in a provisioning template. You can create a template with only one type. You can\'t change the template type after its creation. The default value is <code>FLEET_PROVISIONING</code>. For more information about provisioning template, see: <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning template</a>. ',
            ),
          ),
        ),
      }),
    )
    .output(CreateProvisioningTemplateResponseSchema),
  getProvisioningTemplatesTemplateNameVersions: oc
    .route({
      method: 'GET',
      path: '/provisioning-templates/{templateName}/versions',
      description:
        '<p>A list of provisioning template versions.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListProvisioningTemplateVersions</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        templateName: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(36),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(ListProvisioningTemplateVersionsResponseSchema),
  postProvisioningTemplatesTemplateNameVersions: oc
    .route({
      method: 'POST',
      path: '/provisioning-templates/{templateName}/versions',
      description:
        '<p>Creates a new version of a provisioning template.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateProvisioningTemplateVersion</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        templateName: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(36),
        ),
        setAsDefault: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        templateBody: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(10240)),
          v.description('The JSON formatted contents of the provisioning template.'),
        ),
      }),
    )
    .output(CreateProvisioningTemplateVersionResponseSchema),
  getRoleAliasesRoleAlias: oc
    .route({
      method: 'GET',
      path: '/role-aliases/{roleAlias}',
      description:
        '<p>Describes a role alias.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeRoleAlias</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        roleAlias: v.pipe(
          v.string(),
          v.regex(/[\w=,@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DescribeRoleAliasResponseSchema),
  postRoleAliasesRoleAlias: oc
    .route({
      method: 'POST',
      path: '/role-aliases/{roleAlias}',
      description:
        '<p>Creates a role alias.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateRoleAlias</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        roleAlias: v.pipe(
          v.string(),
          v.regex(/[\w=,@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        roleArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The role ARN.'),
        ),
        credentialDurationSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(900), v.maxValue(43200)),
            v.description(
              '<p>How long (in seconds) the credentials will be valid. The default value is 3,600 seconds.</p> <p>This value must be less than or equal to the maximum session duration of the IAM role that the role alias references.</p>',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description(
              '<p>Metadata which can be used to manage the role alias.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
            ),
          ),
        ),
      }),
    )
    .output(CreateRoleAliasResponseSchema),
  putRoleAliasesRoleAlias: oc
    .route({
      method: 'PUT',
      path: '/role-aliases/{roleAlias}',
      description:
        '<p>Updates a role alias.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateRoleAlias</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        roleAlias: v.pipe(
          v.string(),
          v.regex(/[\w=,@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        roleArn: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
            v.description('The role ARN.'),
          ),
        ),
        credentialDurationSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(900), v.maxValue(43200)),
            v.description(
              '<p>The number of seconds the credential will be valid.</p> <p>This value must be less than or equal to the maximum session duration of the IAM role that the role alias references.</p>',
            ),
          ),
        ),
      }),
    )
    .output(UpdateRoleAliasResponseSchema),
  deleteRoleAliasesRoleAlias: oc
    .route({
      method: 'DELETE',
      path: '/role-aliases/{roleAlias}',
      description:
        '<p>Deletes a role alias</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteRoleAlias</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        roleAlias: v.pipe(
          v.string(),
          v.regex(/[\w=,@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DeleteRoleAliasResponseSchema),
  getAuditScheduledauditsScheduledAuditName: oc
    .route({
      method: 'GET',
      path: '/audit/scheduledaudits/{scheduledAuditName}',
      description:
        '<p>Gets information about a scheduled audit.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeScheduledAudit</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        scheduledAuditName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DescribeScheduledAuditResponseSchema),
  postAuditScheduledauditsScheduledAuditName: oc
    .route({
      method: 'POST',
      path: '/audit/scheduledaudits/{scheduledAuditName}',
      description:
        '<p>Creates a scheduled audit that is run at a specified time interval.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateScheduledAudit</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        scheduledAuditName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        frequency: v.pipe(
          v.picklist(['DAILY', 'WEEKLY', 'BIWEEKLY', 'MONTHLY']),
          v.description(
            'How often the scheduled audit takes place, either <code>DAILY</code>, <code>WEEKLY</code>, <code>BIWEEKLY</code> or <code>MONTHLY</code>. The start time of each audit is determined by the system.',
          ),
        ),
        dayOfMonth: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([1-9]|[12][0-9]|3[01])$|^LAST$/)),
            v.description(
              'The day of the month on which the scheduled audit takes place. This can be "1" through "31" or "LAST". This field is required if the "frequency" parameter is set to <code>MONTHLY</code>. If days 29 to 31 are specified, and the month doesn\'t have that many days, the audit takes place on the <code>LAST</code> day of the month.',
            ),
          ),
        ),
        dayOfWeek: v.optional(
          v.pipe(
            v.picklist(['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']),
            v.description(
              'The day of the week on which the scheduled audit takes place, either <code>SUN</code>, <code>MON</code>, <code>TUE</code>, <code>WED</code>, <code>THU</code>, <code>FRI</code>, or <code>SAT</code>. This field is required if the <code>frequency</code> parameter is set to <code>WEEKLY</code> or <code>BIWEEKLY</code>.',
            ),
          ),
        ),
        targetCheckNames: v.pipe(
          v.array(AuditCheckNameSchema),
          v.description(
            'Which checks are performed during the scheduled audit. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description('Metadata that can be used to manage the scheduled audit.'),
          ),
        ),
      }),
    )
    .output(CreateScheduledAuditResponseSchema),
  deleteAuditScheduledauditsScheduledAuditName: oc
    .route({
      method: 'DELETE',
      path: '/audit/scheduledaudits/{scheduledAuditName}',
      description:
        '<p>Deletes a scheduled audit.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteScheduledAudit</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        scheduledAuditName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DeleteScheduledAuditResponseSchema),
  patchAuditScheduledauditsScheduledAuditName: oc
    .route({
      method: 'PATCH',
      path: '/audit/scheduledaudits/{scheduledAuditName}',
      description:
        '<p>Updates a scheduled audit, including which checks are performed and how often the audit takes place.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateScheduledAudit</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        scheduledAuditName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        frequency: v.optional(
          v.pipe(
            v.picklist(['DAILY', 'WEEKLY', 'BIWEEKLY', 'MONTHLY']),
            v.description(
              'How often the scheduled audit takes place, either <code>DAILY</code>, <code>WEEKLY</code>, <code>BIWEEKLY</code>, or <code>MONTHLY</code>. The start time of each audit is determined by the system.',
            ),
          ),
        ),
        dayOfMonth: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([1-9]|[12][0-9]|3[01])$|^LAST$/)),
            v.description(
              'The day of the month on which the scheduled audit takes place. This can be <code>1</code> through <code>31</code> or <code>LAST</code>. This field is required if the <code>frequency</code> parameter is set to <code>MONTHLY</code>. If days 29-31 are specified, and the month does not have that many days, the audit takes place on the "LAST" day of the month.',
            ),
          ),
        ),
        dayOfWeek: v.optional(
          v.pipe(
            v.picklist(['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']),
            v.description(
              'The day of the week on which the scheduled audit takes place. This can be one of <code>SUN</code>, <code>MON</code>, <code>TUE</code>, <code>WED</code>, <code>THU</code>, <code>FRI</code>, or <code>SAT</code>. This field is required if the "frequency" parameter is set to <code>WEEKLY</code> or <code>BIWEEKLY</code>.',
            ),
          ),
        ),
        targetCheckNames: v.optional(
          v.pipe(
            v.array(AuditCheckNameSchema),
            v.description(
              'Which checks are performed during the scheduled audit. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
            ),
          ),
        ),
      }),
    )
    .output(UpdateScheduledAuditResponseSchema),
  getSecurityProfilesSecurityProfileName: oc
    .route({
      method: 'GET',
      path: '/security-profiles/{securityProfileName}',
      description:
        '<p>Gets information about a Device Defender security profile.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeSecurityProfile</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        securityProfileName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DescribeSecurityProfileResponseSchema),
  postSecurityProfilesSecurityProfileName: oc
    .route({
      method: 'POST',
      path: '/security-profiles/{securityProfileName}',
      description:
        '<p>Creates a Device Defender security profile.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateSecurityProfile</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        securityProfileName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        securityProfileDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\p{Graph}\x20]*/u), v.maxCodePoints(1000)),
            v.description('A description of the security profile.'),
          ),
        ),
        behaviors: v.optional(
          v.pipe(
            v.pipe(v.array(BehaviorSchema), v.maxLength(100)),
            v.description(
              'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
            ),
          ),
        ),
        alertTargets: v.optional(
          v.pipe(
            v.record(v.string(), AlertTargetSchema),
            v.description(
              'Specifies the destinations to which alerts are sent. (Alerts are always sent to the console.) Alerts are generated when a device (thing) violates a behavior.',
            ),
          ),
        ),
        additionalMetricsToRetain: v.optional(
          v.pipe(
            v.array(BehaviorMetricSchema),
            v.description(
              "<p> <i>Please use <a>CreateSecurityProfileRequest$additionalMetricsToRetainV2</a> instead.</i> </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.</p>",
            ),
          ),
        ),
        additionalMetricsToRetainV2: v.optional(
          v.pipe(
            v.array(MetricToRetainSchema),
            v.description(
              "A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.",
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description('Metadata that can be used to manage the security profile.'),
          ),
        ),
      }),
    )
    .output(CreateSecurityProfileResponseSchema),
  deleteSecurityProfilesSecurityProfileName: oc
    .route({
      method: 'DELETE',
      path: '/security-profiles/{securityProfileName}',
      description:
        '<p>Deletes a Device Defender security profile.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteSecurityProfile</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        securityProfileName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        expectedVersion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(DeleteSecurityProfileResponseSchema),
  patchSecurityProfilesSecurityProfileName: oc
    .route({
      method: 'PATCH',
      path: '/security-profiles/{securityProfileName}',
      description:
        '<p>Updates a Device Defender security profile.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateSecurityProfile</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        securityProfileName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        expectedVersion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        securityProfileDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\p{Graph}\x20]*/u), v.maxCodePoints(1000)),
            v.description('A description of the security profile.'),
          ),
        ),
        behaviors: v.optional(
          v.pipe(
            v.pipe(v.array(BehaviorSchema), v.maxLength(100)),
            v.description(
              'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
            ),
          ),
        ),
        alertTargets: v.optional(
          v.pipe(
            v.record(v.string(), AlertTargetSchema),
            v.description('Where the alerts are sent. (Alerts are always sent to the console.)'),
          ),
        ),
        additionalMetricsToRetain: v.optional(
          v.pipe(
            v.array(BehaviorMetricSchema),
            v.description(
              "<p> <i>Please use <a>UpdateSecurityProfileRequest$additionalMetricsToRetainV2</a> instead.</i> </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.</p>",
            ),
          ),
        ),
        additionalMetricsToRetainV2: v.optional(
          v.pipe(
            v.array(MetricToRetainSchema),
            v.description(
              "A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's behaviors, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.",
            ),
          ),
        ),
        deleteBehaviors: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, delete all <code>behaviors</code> defined for this security profile. If any <code>behaviors</code> are defined in the current invocation, an exception occurs.',
            ),
          ),
        ),
        deleteAlertTargets: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, delete all <code>alertTargets</code> defined for this security profile. If any <code>alertTargets</code> are defined in the current invocation, an exception occurs.',
            ),
          ),
        ),
        deleteAdditionalMetricsToRetain: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, delete all <code>additionalMetricsToRetain</code> defined for this security profile. If any <code>additionalMetricsToRetain</code> are defined in the current invocation, an exception occurs.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateSecurityProfileResponseSchema),
  getStreamsStreamId: oc
    .route({
      method: 'GET',
      path: '/streams/{streamId}',
      description:
        '<p>Gets information about a stream.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeStream</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        streamId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DescribeStreamResponseSchema),
  postStreamsStreamId: oc
    .route({
      method: 'POST',
      path: '/streams/{streamId}',
      description:
        '<p>Creates a stream for delivering one or more large files in chunks over MQTT. A stream transports data bytes in chunks or blocks packaged as MQTT messages from a source like S3. You can have one or more files associated with a stream.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateStream</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        streamId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[^\p{C}]+/u), v.maxCodePoints(2028)),
            v.description('A description of the stream.'),
          ),
        ),
        files: v.pipe(
          v.pipe(v.array(StreamFileSchema), v.minLength(1), v.maxLength(50)),
          v.description('The files to stream.'),
        ),
        roleArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description(
            'An IAM role that allows the IoT service principal to access your S3 files.',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description('Metadata which can be used to manage streams.'),
          ),
        ),
      }),
    )
    .output(CreateStreamResponseSchema),
  putStreamsStreamId: oc
    .route({
      method: 'PUT',
      path: '/streams/{streamId}',
      description:
        '<p>Updates an existing stream. The stream version will be incremented by one.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateStream</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        streamId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[^\p{C}]+/u), v.maxCodePoints(2028)),
            v.description('The description of the stream.'),
          ),
        ),
        files: v.optional(
          v.pipe(
            v.pipe(v.array(StreamFileSchema), v.minLength(1), v.maxLength(50)),
            v.description('The files associated with the stream.'),
          ),
        ),
        roleArn: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
            v.description(
              'An IAM role that allows the IoT service principal assumes to access your S3 files.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateStreamResponseSchema),
  deleteStreamsStreamId: oc
    .route({
      method: 'DELETE',
      path: '/streams/{streamId}',
      description:
        '<p>Deletes a stream.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteStream</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        streamId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DeleteStreamResponseSchema),
  getThingsThingName: oc
    .route({
      method: 'GET',
      path: '/things/{thingName}',
      description:
        '<p>Gets information about the specified thing.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeThing</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        thingName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DescribeThingResponseSchema),
  postThingsThingName: oc
    .route({
      method: 'POST',
      path: '/things/{thingName}',
      description:
        '<p>Creates a thing record in the registry. If this call is made multiple times using the same thing name and configuration, the call will succeed. If this call is made with the same thing name but different configuration a <code>ResourceAlreadyExistsException</code> is thrown.</p> <note> <p>This is a control plane operation. See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-authorization.html">Authorization</a> for information about authorizing control plane actions.</p> </note> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateThing</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        thingName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        thingTypeName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description('The name of the thing type associated with the new thing.'),
          ),
        ),
        attributePayload: v.optional(
          v.pipe(
            v.partial(
              v.object({
                attributes: v.intersect([
                  AttributesSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>A JSON string containing up to three key-value pair in JSON format. For example:</p> <p> <code>{\\"attributes\\":{\\"string1\\":\\"string2\\"}}</code> </p>',
                    ),
                  ),
                ]),
                merge: v.intersect([
                  FlagSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Specifies whether the list of attributes provided in the <code>AttributePayload</code> is merged with the attributes stored in the registry, instead of overwriting them.</p> <p>To remove an attribute, call <code>UpdateThing</code> with an empty attribute value.</p> <note> <p>The <code>merge</code> attribute is only valid when calling <code>UpdateThing</code> or <code>UpdateThingGroup</code>.</p> </note>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The attribute payload.'),
          ),
        ),
        billingGroupName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description('The name of the billing group the thing will be added to.'),
          ),
        ),
      }),
    )
    .output(CreateThingResponseSchema),
  deleteThingsThingName: oc
    .route({
      method: 'DELETE',
      path: '/things/{thingName}',
      description:
        '<p>Deletes the specified thing. Returns successfully with no error if the deletion is successful or you specify a thing that doesn\'t exist.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteThing</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        thingName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        expectedVersion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(DeleteThingResponseSchema),
  patchThingsThingName: oc
    .route({
      method: 'PATCH',
      path: '/things/{thingName}',
      description:
        '<p>Updates the data for a thing.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateThing</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        thingName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        thingTypeName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description('The name of the thing type.'),
          ),
        ),
        attributePayload: v.optional(
          v.pipe(
            v.partial(
              v.object({
                attributes: v.intersect([
                  AttributesSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>A JSON string containing up to three key-value pair in JSON format. For example:</p> <p> <code>{\\"attributes\\":{\\"string1\\":\\"string2\\"}}</code> </p>',
                    ),
                  ),
                ]),
                merge: v.intersect([
                  FlagSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Specifies whether the list of attributes provided in the <code>AttributePayload</code> is merged with the attributes stored in the registry, instead of overwriting them.</p> <p>To remove an attribute, call <code>UpdateThing</code> with an empty attribute value.</p> <note> <p>The <code>merge</code> attribute is only valid when calling <code>UpdateThing</code> or <code>UpdateThingGroup</code>.</p> </note>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The attribute payload.'),
          ),
        ),
        expectedVersion: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The expected version of the thing record in the registry. If the version of the record in the registry does not match the expected version specified in the request, the <code>UpdateThing</code> request is rejected with a <code>VersionConflictException</code>.',
            ),
          ),
        ),
        removeThingType: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Remove a thing type association. If <b>true</b>, the association is removed.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateThingResponseSchema),
  getThingGroupsThingGroupName: oc
    .route({
      method: 'GET',
      path: '/thing-groups/{thingGroupName}',
      description:
        '<p>Describe a thing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeThingGroup</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        thingGroupName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DescribeThingGroupResponseSchema),
  postThingGroupsThingGroupName: oc
    .route({
      method: 'POST',
      path: '/thing-groups/{thingGroupName}',
      description:
        '<p>Create a thing group.</p> <note> <p>This is a control plane operation. See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-authorization.html">Authorization</a> for information about authorizing control plane actions.</p> </note> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateThingGroup</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        thingGroupName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        parentGroupName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description('The name of the parent thing group.'),
          ),
        ),
        thingGroupProperties: v.optional(
          v.pipe(
            v.partial(
              v.object({
                thingGroupDescription: v.intersect([
                  ThingGroupDescriptionSchema,
                  v.pipe(v.any(), v.description('The thing group description.')),
                ]),
                attributePayload: v.intersect([
                  AttributePayloadSchema,
                  v.pipe(v.any(), v.description('The thing group attributes in JSON format.')),
                ]),
              }),
            ),
            v.description('Thing group properties.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description('Metadata which can be used to manage the thing group.'),
          ),
        ),
      }),
    )
    .output(CreateThingGroupResponseSchema),
  deleteThingGroupsThingGroupName: oc
    .route({
      method: 'DELETE',
      path: '/thing-groups/{thingGroupName}',
      description:
        '<p>Deletes a thing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteThingGroup</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        thingGroupName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        expectedVersion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(DeleteThingGroupResponseSchema),
  patchThingGroupsThingGroupName: oc
    .route({
      method: 'PATCH',
      path: '/thing-groups/{thingGroupName}',
      description:
        '<p>Update a thing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateThingGroup</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        thingGroupName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        thingGroupProperties: v.pipe(
          v.partial(
            v.object({
              thingGroupDescription: v.intersect([
                ThingGroupDescriptionSchema,
                v.pipe(v.any(), v.description('The thing group description.')),
              ]),
              attributePayload: v.intersect([
                AttributePayloadSchema,
                v.pipe(v.any(), v.description('The thing group attributes in JSON format.')),
              ]),
            }),
          ),
          v.description('Thing group properties.'),
        ),
        expectedVersion: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The expected version of the thing group. If this does not match the version of the thing group being updated, the update will fail.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateThingGroupResponseSchema),
  getThingTypesThingTypeName: oc
    .route({
      method: 'GET',
      path: '/thing-types/{thingTypeName}',
      description:
        '<p>Gets information about the specified thing type.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeThingType</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        thingTypeName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DescribeThingTypeResponseSchema),
  postThingTypesThingTypeName: oc
    .route({
      method: 'POST',
      path: '/thing-types/{thingTypeName}',
      description:
        '<p>Creates a new thing type.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateThingType</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        thingTypeName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        thingTypeProperties: v.optional(
          v.pipe(
            v.partial(
              v.object({
                thingTypeDescription: v.intersect([
                  ThingTypeDescriptionSchema,
                  v.pipe(v.any(), v.description('The description of the thing type.')),
                ]),
                searchableAttributes: v.intersect([
                  SearchableAttributesSchema,
                  v.pipe(v.any(), v.description('A list of searchable thing attribute names.')),
                ]),
              }),
            ),
            v.description(
              'The ThingTypeProperties contains information about the thing type including: a thing type description, and a list of searchable thing attribute names.',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description('Metadata which can be used to manage the thing type.'),
          ),
        ),
      }),
    )
    .output(CreateThingTypeResponseSchema),
  deleteThingTypesThingTypeName: oc
    .route({
      method: 'DELETE',
      path: '/thing-types/{thingTypeName}',
      description:
        '<p>Deletes the specified thing type. You cannot delete a thing type if it has things associated with it. To delete a thing type, first mark it as deprecated by calling <a>DeprecateThingType</a>, then remove any associated things by calling <a>UpdateThing</a> to change the thing type on any associated thing, and finally use <a>DeleteThingType</a> to delete the thing type.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteThingType</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        thingTypeName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DeleteThingTypeResponseSchema),
  getRulesRuleName: oc
    .route({
      method: 'GET',
      path: '/rules/{ruleName}',
      description:
        '<p>Gets information about the rule.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetTopicRule</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ruleName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(GetTopicRuleResponseSchema),
  postRulesRuleName: oc
    .route({
      method: 'POST',
      path: '/rules/{ruleName}',
      description:
        '<p>Creates a rule. Creating rules is an administrator-level action. Any user who has permission to create rules will be able to access data processed by the rule.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateTopicRule</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ruleName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        topicRulePayload: v.pipe(
          v.partial(
            v.object({
              sql: v.intersect([
                SQLSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The SQL statement used to query the topic. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-sql-reference.html">IoT SQL Reference</a> in the <i>IoT Developer Guide</i>.',
                  ),
                ),
              ]),
              description: v.intersect([
                DescriptionSchema,
                v.pipe(v.any(), v.description('The description of the rule.')),
              ]),
              actions: v.intersect([
                ActionListSchema,
                v.pipe(v.any(), v.description('The actions associated with the rule.')),
              ]),
              ruleDisabled: v.intersect([
                IsDisabledSchema,
                v.pipe(v.any(), v.description('Specifies whether the rule is disabled.')),
              ]),
              awsIotSqlVersion: v.intersect([
                AwsIotSqlVersionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The version of the SQL rules engine to use when evaluating the rule.',
                  ),
                ),
              ]),
              errorAction: v.intersect([
                ActionSchema,
                v.pipe(v.any(), v.description('The action to take when an error occurs.')),
              ]),
            }),
          ),
          v.description('Describes a rule.'),
        ),
      }),
    ),
  deleteRulesRuleName: oc
    .route({
      method: 'DELETE',
      path: '/rules/{ruleName}',
      description:
        '<p>Deletes the rule.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteTopicRule</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ruleName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
  patchRulesRuleName: oc
    .route({
      method: 'PATCH',
      path: '/rules/{ruleName}',
      description:
        '<p>Replaces the rule. You must specify all parameters for the new rule. Creating rules is an administrator-level action. Any user who has permission to create rules will be able to access data processed by the rule.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ReplaceTopicRule</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ruleName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        topicRulePayload: v.pipe(
          v.partial(
            v.object({
              sql: v.intersect([
                SQLSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The SQL statement used to query the topic. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-sql-reference.html">IoT SQL Reference</a> in the <i>IoT Developer Guide</i>.',
                  ),
                ),
              ]),
              description: v.intersect([
                DescriptionSchema,
                v.pipe(v.any(), v.description('The description of the rule.')),
              ]),
              actions: v.intersect([
                ActionListSchema,
                v.pipe(v.any(), v.description('The actions associated with the rule.')),
              ]),
              ruleDisabled: v.intersect([
                IsDisabledSchema,
                v.pipe(v.any(), v.description('Specifies whether the rule is disabled.')),
              ]),
              awsIotSqlVersion: v.intersect([
                AwsIotSqlVersionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The version of the SQL rules engine to use when evaluating the rule.',
                  ),
                ),
              ]),
              errorAction: v.intersect([
                ActionSchema,
                v.pipe(v.any(), v.description('The action to take when an error occurs.')),
              ]),
            }),
          ),
          v.description('Describes a rule.'),
        ),
      }),
    ),
  getDestinations: oc
    .route({
      method: 'GET',
      path: '/destinations',
      description:
        '<p>Lists all the topic rule destinations in your Amazon Web Services account.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListTopicRuleDestinations</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(ListTopicRuleDestinationsResponseSchema),
  postDestinations: oc
    .route({
      method: 'POST',
      path: '/destinations',
      description:
        '<p>Creates a topic rule destination. The destination must be confirmed prior to use.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateTopicRuleDestination</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        destinationConfiguration: v.pipe(
          v.partial(
            v.object({
              httpUrlConfiguration: v.intersect([
                HttpUrlDestinationConfigurationSchema,
                v.pipe(v.any(), v.description('Configuration of the HTTP URL.')),
              ]),
              vpcConfiguration: v.intersect([
                VpcDestinationConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description('Configuration of the virtual private cloud (VPC) connection.'),
                ),
              ]),
            }),
          ),
          v.description('Configuration of the topic rule destination.'),
        ),
      }),
    )
    .output(CreateTopicRuleDestinationResponseSchema),
  patchDestinations: oc
    .route({
      method: 'PATCH',
      path: '/destinations',
      description:
        '<p>Updates a topic rule destination. You use this to change the status, endpoint URL, or confirmation URL of the destination.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateTopicRuleDestination</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        arn: v.pipe(v.string(), v.description('The ARN of the topic rule destination.')),
        status: v.pipe(
          v.picklist(['ENABLED', 'IN_PROGRESS', 'DISABLED', 'ERROR', 'DELETING']),
          v.description(
            '<p>The status of the topic rule destination. Valid values are:</p> <dl> <dt>IN_PROGRESS</dt> <dd> <p>A topic rule destination was created but has not been confirmed. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> <dt>ENABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is allowed. You can set <code>status</code> to <code>DISABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>DISABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is not allowed. You can set <code>status</code> to <code>ENABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>ERROR</dt> <dd> <p>Confirmation could not be completed, for example if the confirmation timed out. You can call <code>GetTopicRuleDestination</code> for details about the error. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> </dl>',
          ),
        ),
      }),
    )
    .output(UpdateTopicRuleDestinationResponseSchema),
  getAuditConfiguration: oc
    .route({
      method: 'GET',
      path: '/audit/configuration',
      description:
        '<p>Gets information about the Device Defender audit settings for this account. Settings include how audit notifications are sent and which audit checks are enabled or disabled.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeAccountAuditConfiguration</a> action.</p>',
      successDescription: 'Success',
    })
    .output(DescribeAccountAuditConfigurationResponseSchema),
  deleteAuditConfiguration: oc
    .route({
      method: 'DELETE',
      path: '/audit/configuration',
      description:
        '<p>Restores the default settings for Device Defender audits for this account. Any configuration data you entered is deleted and all audit checks are reset to disabled. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteAccountAuditConfiguration</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        deleteScheduledAudits: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(DeleteAccountAuditConfigurationResponseSchema),
  patchAuditConfiguration: oc
    .route({
      method: 'PATCH',
      path: '/audit/configuration',
      description:
        '<p>Configures or reconfigures the Device Defender audit settings for this account. Settings include how audit notifications are sent and which audit checks are enabled or disabled.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateAccountAuditConfiguration</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          roleArn: v.pipe(
            v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
            v.description(
              'The Amazon Resource Name (ARN) of the role that grants permission to IoT to access information about your devices, policies, certificates, and other items as required when performing an audit.',
            ),
          ),
          auditNotificationTargetConfigurations: v.pipe(
            v.record(v.string(), AuditNotificationTargetSchema),
            v.description('Information about the targets to which audit notifications are sent.'),
          ),
          auditCheckConfigurations: v.pipe(
            v.record(v.string(), AuditCheckConfigurationSchema),
            v.description(
              "<p>Specifies which audit checks are enabled and disabled for this account. Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are currently enabled.</p> <p>Some data collection might start immediately when certain checks are enabled. When a check is disabled, any data collected so far in relation to the check is deleted.</p> <p>You cannot disable a check if it's used by any scheduled audit. You must first delete the check from the scheduled audit or delete the scheduled audit itself.</p> <p>On the first call to <code>UpdateAccountAuditConfiguration</code>, this parameter is required and must specify at least one enabled check.</p>",
            ),
          ),
        }),
      ),
    )
    .output(UpdateAccountAuditConfigurationResponseSchema),
  postAuditSuppressionsDelete: oc
    .route({
      method: 'POST',
      path: '/audit/suppressions/delete',
      description:
        '<p> Deletes a Device Defender audit suppression. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteAuditSuppression</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        checkName: v.pipe(
          v.string(),
          v.description(
            'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
          ),
        ),
        resourceIdentifier: v.pipe(
          v.partial(
            v.object({
              deviceCertificateId: v.intersect([
                CertificateIdSchema,
                v.pipe(
                  v.any(),
                  v.description('The ID of the certificate attached to the resource.'),
                ),
              ]),
              caCertificateId: v.intersect([
                CertificateIdSchema,
                v.pipe(
                  v.any(),
                  v.description('The ID of the CA certificate used to authorize the certificate.'),
                ),
              ]),
              cognitoIdentityPoolId: v.intersect([
                CognitoIdentityPoolIdSchema,
                v.pipe(v.any(), v.description('The ID of the Amazon Cognito identity pool.')),
              ]),
              clientId: v.intersect([
                ClientIdSchema,
                v.pipe(v.any(), v.description('The client ID.')),
              ]),
              policyVersionIdentifier: v.intersect([
                PolicyVersionIdentifierSchema,
                v.pipe(
                  v.any(),
                  v.description('The version of the policy associated with the resource.'),
                ),
              ]),
              account: v.intersect([
                AwsAccountIdSchema,
                v.pipe(
                  v.any(),
                  v.description('The account with which the resource is associated.'),
                ),
              ]),
              iamRoleArn: v.intersect([
                RoleArnSchema,
                v.pipe(
                  v.any(),
                  v.description('The ARN of the IAM role that has overly permissive actions.'),
                ),
              ]),
              roleAliasArn: v.intersect([
                RoleAliasArnSchema,
                v.pipe(
                  v.any(),
                  v.description('The ARN of the role alias that has overly permissive actions.'),
                ),
              ]),
              issuerCertificateIdentifier: v.intersect([
                IssuerCertificateIdentifierSchema,
                v.pipe(v.any(), v.description('The issuer certificate identifier.')),
              ]),
              deviceCertificateArn: v.intersect([
                CertificateArnSchema,
                v.pipe(v.any(), v.description('The ARN of the identified device certificate.')),
              ]),
            }),
          ),
          v.description('Information that identifies the noncompliant resource.'),
        ),
      }),
    )
    .output(DeleteAuditSuppressionResponseSchema),
  getCacertificateCaCertificateId: oc
    .route({
      method: 'GET',
      path: '/cacertificate/{caCertificateId}',
      description:
        '<p>Describes a registered CA certificate.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeCACertificate</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        caCertificateId: v.pipe(v.string(), v.regex(/(0x)?[a-fA-F0-9]+/), v.codePoints(64)),
      }),
    )
    .output(DescribeCACertificateResponseSchema),
  putCacertificateCaCertificateId: oc
    .route({
      method: 'PUT',
      path: '/cacertificate/{caCertificateId}',
      description:
        '<p>Updates a registered CA certificate.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateCACertificate</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        caCertificateId: v.pipe(v.string(), v.regex(/(0x)?[a-fA-F0-9]+/), v.codePoints(64)),
        newStatus: v.optional(v.picklist(['ACTIVE', 'INACTIVE'])),
        newAutoRegistrationStatus: v.optional(v.picklist(['ENABLE', 'DISABLE'])),
        registrationConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                templateBody: v.intersect([
                  TemplateBodySchema,
                  v.pipe(v.any(), v.description('The template body.')),
                ]),
                roleArn: v.intersect([
                  RoleArnSchema,
                  v.pipe(v.any(), v.description('The ARN of the role.')),
                ]),
                templateName: v.intersect([
                  TemplateNameSchema,
                  v.pipe(v.any(), v.description('The name of the provisioning template.')),
                ]),
              }),
            ),
            v.description('The registration configuration.'),
          ),
        ),
        removeAutoRegistration: v.optional(
          v.pipe(v.boolean(), v.description('If true, removes auto registration.')),
        ),
      }),
    ),
  deleteCacertificateCaCertificateId: oc
    .route({
      method: 'DELETE',
      path: '/cacertificate/{caCertificateId}',
      description:
        '<p>Deletes a registered CA certificate.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteCACertificate</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        caCertificateId: v.pipe(v.string(), v.regex(/(0x)?[a-fA-F0-9]+/), v.codePoints(64)),
      }),
    )
    .output(DeleteCACertificateResponseSchema),
  getCertificatesCertificateId: oc
    .route({
      method: 'GET',
      path: '/certificates/{certificateId}',
      description:
        '<p>Gets information about the specified certificate.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeCertificate</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        certificateId: v.pipe(v.string(), v.regex(/(0x)?[a-fA-F0-9]+/), v.codePoints(64)),
      }),
    )
    .output(DescribeCertificateResponseSchema),
  deleteCertificatesCertificateId: oc
    .route({
      method: 'DELETE',
      path: '/certificates/{certificateId}',
      description:
        '<p>Deletes the specified certificate.</p> <p>A certificate cannot be deleted if it has a policy or IoT thing attached to it or if its status is set to ACTIVE. To delete a certificate, first use the <a>DetachPolicy</a> action to detach all policies. Next, use the <a>UpdateCertificate</a> action to set the certificate to the INACTIVE status.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteCertificate</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        certificateId: v.pipe(v.string(), v.regex(/(0x)?[a-fA-F0-9]+/), v.codePoints(64)),
        forceDelete: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  deleteThingsThingNameJobsJobIdExecutionNumberExecutionNumber: oc
    .route({
      method: 'DELETE',
      path: '/things/{thingName}/jobs/{jobId}/executionNumber/{executionNumber}',
      description:
        '<p>Deletes a job execution.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteJobExecution</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        thingName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        executionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        namespaceId: v.optional(v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/))),
      }),
    ),
  getPoliciesPolicyNameVersionPolicyVersionId: oc
    .route({
      method: 'GET',
      path: '/policies/{policyName}/version/{policyVersionId}',
      description:
        '<p>Gets information about the specified policy version.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetPolicyVersion</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        policyName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        policyVersionId: v.pipe(v.string(), v.regex(/[0-9]+/)),
      }),
    )
    .output(GetPolicyVersionResponseSchema),
  deletePoliciesPolicyNameVersionPolicyVersionId: oc
    .route({
      method: 'DELETE',
      path: '/policies/{policyName}/version/{policyVersionId}',
      description:
        '<p>Deletes the specified version of the specified policy. You cannot delete the default version of a policy using this action. To delete the default version of a policy, use <a>DeletePolicy</a>. To find out which version of a policy is marked as the default version, use ListPolicyVersions.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeletePolicyVersion</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        policyName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        policyVersionId: v.pipe(v.string(), v.regex(/[0-9]+/)),
      }),
    ),
  patchPoliciesPolicyNameVersionPolicyVersionId: oc
    .route({
      method: 'PATCH',
      path: '/policies/{policyName}/version/{policyVersionId}',
      description:
        '<p>Sets the specified version of the specified policy as the policy\'s default (operative) version. This action affects all certificates to which the policy is attached. To list the principals the policy is attached to, use the <a>ListPrincipalPolicies</a> action.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">SetDefaultPolicyVersion</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        policyName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        policyVersionId: v.pipe(v.string(), v.regex(/[0-9]+/)),
      }),
    ),
  getProvisioningTemplatesTemplateName: oc
    .route({
      method: 'GET',
      path: '/provisioning-templates/{templateName}',
      description:
        '<p>Returns information about a provisioning template.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeProvisioningTemplate</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        templateName: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(36),
        ),
      }),
    )
    .output(DescribeProvisioningTemplateResponseSchema),
  deleteProvisioningTemplatesTemplateName: oc
    .route({
      method: 'DELETE',
      path: '/provisioning-templates/{templateName}',
      description:
        '<p>Deletes a provisioning template.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteProvisioningTemplate</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        templateName: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(36),
        ),
      }),
    )
    .output(DeleteProvisioningTemplateResponseSchema),
  patchProvisioningTemplatesTemplateName: oc
    .route({
      method: 'PATCH',
      path: '/provisioning-templates/{templateName}',
      description:
        '<p>Updates a provisioning template.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateProvisioningTemplate</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        templateName: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(36),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[^\p{C}]*/u), v.minCodePoints(0), v.maxCodePoints(500)),
            v.description('The description of the provisioning template.'),
          ),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('True to enable the provisioning template, otherwise false.'),
          ),
        ),
        defaultVersionId: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The ID of the default provisioning template version.'),
          ),
        ),
        provisioningRoleArn: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
            v.description(
              'The ARN of the role associated with the provisioning template. This IoT role grants permission to provision a device.',
            ),
          ),
        ),
        preProvisioningHook: v.optional(
          v.pipe(
            v.partial(
              v.object({
                payloadVersion: v.intersect([
                  PayloadVersionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The payload that was sent to the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
                    ),
                  ),
                ]),
                targetArn: v.intersect([
                  TargetArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The ARN of the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Structure that contains <code>payloadVersion</code> and <code>targetArn</code>.',
            ),
          ),
        ),
        removePreProvisioningHook: v.optional(
          v.pipe(v.boolean(), v.description('Removes pre-provisioning hook template.')),
        ),
      }),
    )
    .output(UpdateProvisioningTemplateResponseSchema),
  getProvisioningTemplatesTemplateNameVersionsVersionId: oc
    .route({
      method: 'GET',
      path: '/provisioning-templates/{templateName}/versions/{versionId}',
      description:
        '<p>Returns information about a provisioning template version.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeProvisioningTemplateVersion</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        templateName: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(36),
        ),
        versionId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(DescribeProvisioningTemplateVersionResponseSchema),
  deleteProvisioningTemplatesTemplateNameVersionsVersionId: oc
    .route({
      method: 'DELETE',
      path: '/provisioning-templates/{templateName}/versions/{versionId}',
      description:
        '<p>Deletes a provisioning template version.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteProvisioningTemplateVersion</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        templateName: v.pipe(
          v.string(),
          v.regex(/^[0-9A-Za-z_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(36),
        ),
        versionId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(DeleteProvisioningTemplateVersionResponseSchema),
  getRegistrationcode: oc
    .route({
      method: 'GET',
      path: '/registrationcode',
      description:
        '<p>Gets a registration code used to register a CA certificate with IoT.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetRegistrationCode</a> action.</p>',
      successDescription: 'Success',
    })
    .output(GetRegistrationCodeResponseSchema),
  deleteRegistrationcode: oc
    .route({
      method: 'DELETE',
      path: '/registrationcode',
      description:
        '<p>Deletes a CA certificate registration code.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteRegistrationCode</a> action.</p>',
      successDescription: 'Success',
    })
    .output(DeleteRegistrationCodeResponseSchema),
  getDestinationsArn: oc
    .route({
      method: 'GET',
      path: '/destinations/{arn}',
      description:
        '<p>Gets information about a topic rule destination.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetTopicRuleDestination</a> action.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ arn: v.string() }))
    .output(GetTopicRuleDestinationResponseSchema),
  deleteDestinationsArn: oc
    .route({
      method: 'DELETE',
      path: '/destinations/{arn}',
      description:
        '<p>Deletes a topic rule destination.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteTopicRuleDestination</a> action.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ arn: v.string() }))
    .output(DeleteTopicRuleDestinationResponseSchema),
  deleteV2LoggingLevelTargetTypeTargetName: oc
    .route({
      method: 'DELETE',
      path: '/v2LoggingLevel#targetType&targetName',
      description:
        '<p>Deletes a logging level.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteV2LoggingLevel</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        targetType: v.picklist([
          'DEFAULT',
          'THING_GROUP',
          'CLIENT_ID',
          'SOURCE_IP',
          'PRINCIPAL_ID',
        ]),
        targetName: v.string(),
      }),
    ),
  postThingTypesThingTypeNameDeprecate: oc
    .route({
      method: 'POST',
      path: '/thing-types/{thingTypeName}/deprecate',
      description:
        '<p>Deprecates a thing type. You can not associate new things with deprecated thing type.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeprecateThingType</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        thingTypeName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        undoDeprecate: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to undeprecate a deprecated thing type. If <b>true</b>, the thing type will not be deprecated anymore and you can associate it with things.',
            ),
          ),
        ),
      }),
    )
    .output(DeprecateThingTypeResponseSchema),
  getAuditFindingsFindingId: oc
    .route({
      method: 'GET',
      path: '/audit/findings/{findingId}',
      description:
        '<p>Gets information about a single audit finding. Properties include the reason for noncompliance, the severity of the issue, and the start time when the audit that returned the finding.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeAuditFinding</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        findingId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DescribeAuditFindingResponseSchema),
  getAuditMitigationactionsTasksTaskId: oc
    .route({
      method: 'GET',
      path: '/audit/mitigationactions/tasks/{taskId}',
      description:
        "Gets information about an audit mitigation task that is used to apply mitigation actions to a set of audit findings. Properties include the actions being applied, the audit checks to which they're being applied, the task status, and aggregated task statistics.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        taskId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DescribeAuditMitigationActionsTaskResponseSchema),
  postAuditMitigationactionsTasksTaskId: oc
    .route({
      method: 'POST',
      path: '/audit/mitigationactions/tasks/{taskId}',
      description:
        '<p>Starts a task that applies a set of mitigation actions to the specified target.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">StartAuditMitigationActionsTask</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        taskId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        target: v.pipe(
          v.partial(
            v.object({
              auditTaskId: v.intersect([
                AuditTaskIdSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'If the task will apply a mitigation action to findings from a specific audit, this value uniquely identifies the audit.',
                  ),
                ),
              ]),
              findingIds: v.intersect([
                FindingIdsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'If the task will apply a mitigation action to one or more listed findings, this value uniquely identifies those findings.',
                  ),
                ),
              ]),
              auditCheckToReasonCodeFilter: v.intersect([
                AuditCheckToReasonCodeFilterSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Specifies a filter in the form of an audit check and set of reason codes that identify the findings from the audit to which the audit mitigation actions task apply.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'Used in MitigationActionParams, this information identifies the target findings to which the mitigation actions are applied. Only one entry appears.',
          ),
        ),
        auditCheckToActionsMapping: v.pipe(
          v.record(v.string(), MitigationActionNameListSchema),
          v.description(
            'For an audit check, specifies which mitigation actions to apply. Those actions must be defined in your Amazon Web Services accounts.',
          ),
        ),
        clientRequestToken: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'Each audit mitigation task must have a unique client request token. If you try to start a new task with the same token as a task that already exists, an exception occurs. If you omit this value, a unique client request token is generated automatically.',
          ),
        ),
      }),
    )
    .output(StartAuditMitigationActionsTaskResponseSchema),
  postAuditSuppressionsDescribe: oc
    .route({
      method: 'POST',
      path: '/audit/suppressions/describe',
      description: ' Gets information about a Device Defender audit suppression. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        checkName: v.pipe(
          v.string(),
          v.description(
            'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
          ),
        ),
        resourceIdentifier: v.pipe(
          v.partial(
            v.object({
              deviceCertificateId: v.intersect([
                CertificateIdSchema,
                v.pipe(
                  v.any(),
                  v.description('The ID of the certificate attached to the resource.'),
                ),
              ]),
              caCertificateId: v.intersect([
                CertificateIdSchema,
                v.pipe(
                  v.any(),
                  v.description('The ID of the CA certificate used to authorize the certificate.'),
                ),
              ]),
              cognitoIdentityPoolId: v.intersect([
                CognitoIdentityPoolIdSchema,
                v.pipe(v.any(), v.description('The ID of the Amazon Cognito identity pool.')),
              ]),
              clientId: v.intersect([
                ClientIdSchema,
                v.pipe(v.any(), v.description('The client ID.')),
              ]),
              policyVersionIdentifier: v.intersect([
                PolicyVersionIdentifierSchema,
                v.pipe(
                  v.any(),
                  v.description('The version of the policy associated with the resource.'),
                ),
              ]),
              account: v.intersect([
                AwsAccountIdSchema,
                v.pipe(
                  v.any(),
                  v.description('The account with which the resource is associated.'),
                ),
              ]),
              iamRoleArn: v.intersect([
                RoleArnSchema,
                v.pipe(
                  v.any(),
                  v.description('The ARN of the IAM role that has overly permissive actions.'),
                ),
              ]),
              roleAliasArn: v.intersect([
                RoleAliasArnSchema,
                v.pipe(
                  v.any(),
                  v.description('The ARN of the role alias that has overly permissive actions.'),
                ),
              ]),
              issuerCertificateIdentifier: v.intersect([
                IssuerCertificateIdentifierSchema,
                v.pipe(v.any(), v.description('The issuer certificate identifier.')),
              ]),
              deviceCertificateArn: v.intersect([
                CertificateArnSchema,
                v.pipe(v.any(), v.description('The ARN of the identified device certificate.')),
              ]),
            }),
          ),
          v.description('Information that identifies the noncompliant resource.'),
        ),
      }),
    )
    .output(DescribeAuditSuppressionResponseSchema),
  getAuditTasksTaskId: oc
    .route({
      method: 'GET',
      path: '/audit/tasks/{taskId}',
      description:
        '<p>Gets information about a Device Defender audit.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeAuditTask</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        taskId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(40),
        ),
      }),
    )
    .output(DescribeAuditTaskResponseSchema),
  getDetectMitigationactionsTasksTaskId: oc
    .route({
      method: 'GET',
      path: '/detect/mitigationactions/tasks/{taskId}',
      description:
        '<p> Gets information about a Device Defender ML Detect mitigation action. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeDetectMitigationActionsTask</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        taskId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DescribeDetectMitigationActionsTaskResponseSchema),
  putDetectMitigationactionsTasksTaskId: oc
    .route({
      method: 'PUT',
      path: '/detect/mitigationactions/tasks/{taskId}',
      description:
        '<p> Starts a Device Defender ML Detect mitigation actions task. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">StartDetectMitigationActionsTask</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        taskId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        target: v.pipe(
          v.partial(
            v.object({
              violationIds: v.intersect([
                TargetViolationIdsForDetectMitigationActionsSchema,
                v.pipe(v.any(), v.description(' The unique identifiers of the violations. ')),
              ]),
              securityProfileName: v.intersect([
                SecurityProfileNameSchema,
                v.pipe(v.any(), v.description(' The name of the security profile. ')),
              ]),
              behaviorName: v.intersect([
                BehaviorNameSchema,
                v.pipe(v.any(), v.description(' The name of the behavior. ')),
              ]),
            }),
          ),
          v.description(' The target of a mitigation action task. '),
        ),
        actions: v.pipe(
          v.pipe(v.array(MitigationActionNameSchema), v.minLength(1), v.maxLength(5)),
          v.description(' The actions to be performed when a device has unexpected behavior. '),
        ),
        violationEventOccurrenceRange: v.optional(
          v.pipe(
            v.partial(
              v.object({
                startTime: v.intersect([
                  TimestampSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      ' The start date and time of a time period in which violation events occurred. ',
                    ),
                  ),
                ]),
                endTime: v.intersect([
                  TimestampSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      ' The end date and time of a time period in which violation events occurred. ',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              ' Specifies the time period of which violation events occurred between. ',
            ),
          ),
        ),
        includeOnlyActiveViolations: v.optional(
          v.pipe(v.boolean(), v.description(' Specifies to list only active violations. ')),
        ),
        includeSuppressedAlerts: v.optional(
          v.pipe(v.boolean(), v.description(' Specifies to include suppressed alerts. ')),
        ),
        clientRequestToken: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            ' Each mitigation action task must have a unique client request token. If you try to create a new task with the same token as a task that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request. ',
          ),
        ),
      }),
    )
    .output(StartDetectMitigationActionsTaskResponseSchema),
  getEndpoint: oc
    .route({
      method: 'GET',
      path: '/endpoint',
      description:
        '<p>Returns a unique endpoint specific to the Amazon Web Services account making the call.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeEndpoint</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        endpointType: v.optional(v.pipe(v.string(), v.regex(/[\s\S]*/), v.maxCodePoints(128))),
      }),
    )
    .output(DescribeEndpointResponseSchema),
  getEventConfigurations: oc
    .route({
      method: 'GET',
      path: '/event-configurations',
      description:
        '<p>Describes event configurations.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeEventConfigurations</a> action.</p>',
      successDescription: 'Success',
    })
    .output(DescribeEventConfigurationsResponseSchema),
  patchEventConfigurations: oc
    .route({
      method: 'PATCH',
      path: '/event-configurations',
      description:
        '<p>Updates the event configurations.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateEventConfigurations</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          eventConfigurations: v.pipe(
            v.record(v.string(), ConfigurationSchema),
            v.description('The new event configuration values.'),
          ),
        }),
      ),
    )
    .output(UpdateEventConfigurationsResponseSchema),
  getIndicesIndexName: oc
    .route({
      method: 'GET',
      path: '/indices/{indexName}',
      description:
        '<p>Describes a search index.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeIndex</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        indexName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DescribeIndexResponseSchema),
  getThingsThingNameJobsJobId: oc
    .route({
      method: 'GET',
      path: '/things/{thingName}/jobs/{jobId}',
      description:
        '<p>Describes a job execution.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeJobExecution</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        thingName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        executionNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(DescribeJobExecutionResponseSchema),
  getManagedJobTemplatesTemplateName: oc
    .route({
      method: 'GET',
      path: '/managed-job-templates/{templateName}',
      description: 'View details of a managed job template.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        templateName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        templateVersion: v.optional(v.pipe(v.string(), v.regex(/^[1-9]+.[0-9]+/))),
      }),
    )
    .output(DescribeManagedJobTemplateResponseSchema),
  getThingRegistrationTasksTaskId: oc
    .route({
      method: 'GET',
      path: '/thing-registration-tasks/{taskId}',
      description:
        '<p>Describes a bulk thing provisioning task.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeThingRegistrationTask</a> action.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ taskId: v.pipe(v.string(), v.maxCodePoints(40)) }))
    .output(DescribeThingRegistrationTaskResponseSchema),
  postRulesRuleNameDisable: oc
    .route({
      method: 'POST',
      path: '/rules/{ruleName}/disable',
      description:
        '<p>Disables the rule.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DisableTopicRule</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ruleName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
  postRulesRuleNameEnable: oc
    .route({
      method: 'POST',
      path: '/rules/{ruleName}/enable',
      description:
        '<p>Enables the rule.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">EnableTopicRule</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ruleName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    ),
  getBehaviorModelTrainingSummaries: oc
    .route({
      method: 'GET',
      path: '/behavior-model-training/summaries',
      description:
        '<p> Returns a Device Defender\'s ML Detect Security Profile training model\'s status. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetBehaviorModelTrainingSummaries</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        securityProfileName: v.optional(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 10 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(10),
          ),
        ),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(GetBehaviorModelTrainingSummariesResponseSchema),
  postIndicesBuckets: oc
    .route({
      method: 'POST',
      path: '/indices/buckets',
      description:
        '<p>Aggregates on indexed data with search queries pertaining to particular fields. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetBucketsAggregation</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        indexName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description('The name of the index to search.'),
          ),
        ),
        queryString: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The search query string.'),
        ),
        aggregationField: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The aggregation field.'),
        ),
        queryVersion: v.optional(v.pipe(v.string(), v.description('The version of the query.'))),
        bucketsAggregationType: v.pipe(
          v.partial(
            v.object({
              termsAggregation: v.intersect([
                TermsAggregationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Performs an aggregation that will return a list of buckets. The list of buckets is a ranked list of the number of occurrences of an aggregation field value.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The type of bucketed aggregation performed.'),
        ),
      }),
    )
    .output(GetBucketsAggregationResponseSchema),
  postIndicesCardinality: oc
    .route({
      method: 'POST',
      path: '/indices/cardinality',
      description:
        '<p>Returns the approximate count of unique values that match the query.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetCardinality</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        indexName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description('The name of the index to search.'),
          ),
        ),
        queryString: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The search query string.'),
        ),
        aggregationField: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('The field to aggregate.')),
        ),
        queryVersion: v.optional(v.pipe(v.string(), v.description('The query version.'))),
      }),
    )
    .output(GetCardinalityResponseSchema),
  postEffectivePolicies: oc
    .route({
      method: 'POST',
      path: '/effective-policies',
      description:
        '<p>Gets a list of the policies that have an effect on the authorization behavior of the specified device when it connects to the IoT device gateway.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetEffectivePolicies</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        thingName: v.optional(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
        principal: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The principal. Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>).',
            ),
          ),
        ),
        cognitoIdentityPoolId: v.optional(
          v.pipe(v.string(), v.description('The Cognito identity pool ID.')),
        ),
      }),
    )
    .output(GetEffectivePoliciesResponseSchema),
  getIndexingConfig: oc
    .route({
      method: 'GET',
      path: '/indexing/config',
      description:
        '<p>Gets the indexing configuration.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetIndexingConfiguration</a> action.</p>',
      successDescription: 'Success',
    })
    .output(GetIndexingConfigurationResponseSchema),
  postIndexingConfig: oc
    .route({
      method: 'POST',
      path: '/indexing/config',
      description:
        '<p>Updates the search configuration.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateIndexingConfiguration</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          thingIndexingConfiguration: v.pipe(
            v.partial(
              v.object({
                thingIndexingMode: v.intersect([
                  ThingIndexingModeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Thing indexing mode. Valid values are:</p> <ul> <li> <p>REGISTRY – Your thing index contains registry data only.</p> </li> <li> <p>REGISTRY_AND_SHADOW - Your thing index contains registry and shadow data.</p> </li> <li> <p>OFF - Thing indexing is disabled.</p> </li> </ul>',
                    ),
                  ),
                ]),
                thingConnectivityIndexingMode: v.intersect([
                  ThingConnectivityIndexingModeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Thing connectivity indexing mode. Valid values are: </p> <ul> <li> <p>STATUS – Your thing index contains connectivity status. To enable thing connectivity indexing, <i>thingIndexMode</i> must not be set to OFF.</p> </li> <li> <p>OFF - Thing connectivity status indexing is disabled.</p> </li> </ul>',
                    ),
                  ),
                ]),
                deviceDefenderIndexingMode: v.intersect([
                  DeviceDefenderIndexingModeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Device Defender indexing mode. Valid values are:</p> <ul> <li> <p>VIOLATIONS – Your thing index contains Device Defender violations. To enable Device Defender indexing, <i>deviceDefenderIndexingMode</i> must not be set to OFF.</p> </li> <li> <p>OFF - Device Defender indexing is disabled.</p> </li> </ul> <p>For more information about Device Defender violations, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/device-defender-detect.html">Device Defender Detect.</a> </p>',
                    ),
                  ),
                ]),
                namedShadowIndexingMode: v.intersect([
                  NamedShadowIndexingModeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Named shadow indexing mode. Valid values are:</p> <ul> <li> <p>ON – Your thing index contains named shadow. To enable thing named shadow indexing, <i>namedShadowIndexingMode</i> must not be set to OFF.</p> </li> <li> <p>OFF - Named shadow indexing is disabled.</p> </li> </ul> <p>For more information about Shadows, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-device-shadows.html">IoT Device Shadow service.</a> </p>',
                    ),
                  ),
                ]),
                managedFields: v.intersect([
                  FieldsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Contains fields that are indexed and whose types are already known by the Fleet Indexing service.',
                    ),
                  ),
                ]),
                customFields: v.intersect([
                  FieldsSchema,
                  v.pipe(
                    v.any(),
                    v.description('Contains custom field names and their data type.'),
                  ),
                ]),
                filter: v.intersect([
                  IndexingFilterSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Provides additional filters for specific data sources. Named shadow is the only data source that currently supports and requires a filter. To add named shadows to your fleet indexing configuration, set <code>namedShadowIndexingMode</code> to be <code>ON</code> and specify your shadow names in <code>filter</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The thing indexing configuration. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/managing-index.html">Managing Thing Indexing</a>.',
            ),
          ),
          thingGroupIndexingConfiguration: v.pipe(
            v.partial(
              v.object({
                thingGroupIndexingMode: v.intersect([
                  ThingGroupIndexingModeSchema,
                  v.pipe(v.any(), v.description('Thing group indexing mode.')),
                ]),
                managedFields: v.intersect([
                  FieldsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Contains fields that are indexed and whose types are already known by the Fleet Indexing service. This is an optional field. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/managing-fleet-index.html#managed-field">Managed fields</a> in the <i>Amazon Web Services IoT Core Developer Guide</i>.',
                    ),
                  ),
                ]),
                customFields: v.intersect([
                  FieldsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>A list of thing group fields to index. This list cannot contain any managed fields. Use the GetIndexingConfiguration API to get a list of managed fields.</p> <p>Contains custom field names and their data type.</p>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Thing group indexing configuration.'),
          ),
        }),
      ),
    )
    .output(UpdateIndexingConfigurationResponseSchema),
  getJobsJobIdJobDocument: oc
    .route({
      method: 'GET',
      path: '/jobs/{jobId}/job-document',
      description:
        '<p>Gets a job document.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetJobDocument</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    )
    .output(GetJobDocumentResponseSchema),
  getLoggingOptions: oc
    .route({
      method: 'GET',
      path: '/loggingOptions',
      description:
        '<p>Gets the logging options.</p> <p>NOTE: use of this command is not recommended. Use <code>GetV2LoggingOptions</code> instead.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetLoggingOptions</a> action.</p>',
      successDescription: 'Success',
    })
    .output(GetLoggingOptionsResponseSchema),
  postLoggingOptions: oc
    .route({
      method: 'POST',
      path: '/loggingOptions',
      description:
        '<p>Sets the logging options.</p> <p>NOTE: use of this command is not recommended. Use <code>SetV2LoggingOptions</code> instead.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">SetLoggingOptions</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        loggingOptionsPayload: v.pipe(
          v.partial(
            v.object({
              roleArn: v.intersect([
                AwsArnSchema,
                v.pipe(v.any(), v.description('The ARN of the IAM role that grants access.')),
              ]),
              logLevel: v.intersect([
                LogLevelSchema,
                v.pipe(v.any(), v.description('The log level.')),
              ]),
            }),
          ),
          v.description('Describes the logging options payload.'),
        ),
      }),
    ),
  postIndicesPercentiles: oc
    .route({
      method: 'POST',
      path: '/indices/percentiles',
      description:
        '<p>Groups the aggregated values that match the query into percentile groupings. The default percentile groupings are: 1,5,25,50,75,95,99, although you can specify your own when you call <code>GetPercentiles</code>. This function returns a value for each percentile group specified (or the default percentile groupings). The percentile group "1" contains the aggregated field value that occurs in approximately one percent of the values that match the query. The percentile group "5" contains the aggregated field value that occurs in approximately five percent of the values that match the query, and so on. The result is an approximation, the more values that match the query, the more accurate the percentile values.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetPercentiles</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        indexName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description('The name of the index to search.'),
          ),
        ),
        queryString: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The search query string.'),
        ),
        aggregationField: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('The field to aggregate.')),
        ),
        queryVersion: v.optional(v.pipe(v.string(), v.description('The query version.'))),
        percents: v.optional(
          v.pipe(v.array(PercentSchema), v.description('The percentile groups returned.')),
        ),
      }),
    )
    .output(GetPercentilesResponseSchema),
  postIndicesStatistics: oc
    .route({
      method: 'POST',
      path: '/indices/statistics',
      description:
        '<p>Returns the count, average, sum, minimum, maximum, sum of squares, variance, and standard deviation for the specified aggregated field. If the aggregation field is of type <code>String</code>, only the count statistic is returned.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetStatistics</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        indexName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description(
              'The name of the index to search. The default value is <code>AWS_Things</code>.',
            ),
          ),
        ),
        queryString: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The query used to search. You can specify "*" for the query string to get the count of all indexed things in your Amazon Web Services account.',
          ),
        ),
        aggregationField: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('The aggregation field name.'),
          ),
        ),
        queryVersion: v.optional(
          v.pipe(v.string(), v.description('The version of the query used to search.')),
        ),
      }),
    )
    .output(GetStatisticsResponseSchema),
  getV2LoggingOptions: oc
    .route({
      method: 'GET',
      path: '/v2LoggingOptions',
      description:
        '<p>Gets the fine grained logging options.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetV2LoggingOptions</a> action.</p>',
      successDescription: 'Success',
    })
    .output(GetV2LoggingOptionsResponseSchema),
  postV2LoggingOptions: oc
    .route({
      method: 'POST',
      path: '/v2LoggingOptions',
      description:
        '<p>Sets the logging options for the V2 logging service.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">SetV2LoggingOptions</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          roleArn: v.pipe(
            v.string(),
            v.description('The ARN of the role that allows IoT to write to Cloudwatch logs.'),
          ),
          defaultLogLevel: v.pipe(
            v.picklist(['DEBUG', 'INFO', 'ERROR', 'WARN', 'DISABLED']),
            v.description('The default logging level.'),
          ),
          disableAllLogs: v.pipe(
            v.boolean(),
            v.description('If true all logs are disabled. The default is false.'),
          ),
        }),
      ),
    ),
  getActiveViolations: oc
    .route({
      method: 'GET',
      path: '/active-violations',
      description:
        '<p>Lists the active violations for a given Device Defender security profile.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListActiveViolations</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        thingName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
        securityProfileName: v.optional(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
        behaviorCriteriaType: v.optional(v.picklist(['STATIC', 'STATISTICAL', 'MACHINE_LEARNING'])),
        listSuppressedAlerts: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        verificationState: v.optional(
          v.picklist(['FALSE_POSITIVE', 'BENIGN_POSITIVE', 'TRUE_POSITIVE', 'UNKNOWN']),
        ),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
      }),
    )
    .output(ListActiveViolationsResponseSchema),
  postAttachedPoliciesTarget: oc
    .route({
      method: 'POST',
      path: '/attached-policies/{target}',
      description:
        '<p>Lists the policies attached to the specified thing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListAttachedPolicies</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        target: v.string(),
        recursive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        marker: v.optional(
          v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/]+={0,2}/), v.maxCodePoints(1024)),
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
      }),
    )
    .output(ListAttachedPoliciesResponseSchema),
  postAuditFindings: oc
    .route({
      method: 'POST',
      path: '/audit/findings',
      description:
        '<p>Lists the findings (results) of a Device Defender audit or of the audits performed during a specified time period. (Findings are retained for 90 days.)</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListAuditFindings</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        taskId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[a-zA-Z0-9\-]+/), v.minCodePoints(1), v.maxCodePoints(40)),
            v.description(
              'A filter to limit results to the audit with the specified ID. You must specify either the taskId or the startTime and endTime, but not both.',
            ),
          ),
        ),
        checkName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
            ),
          ),
        ),
        resourceIdentifier: v.optional(
          v.pipe(
            v.partial(
              v.object({
                deviceCertificateId: v.intersect([
                  CertificateIdSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ID of the certificate attached to the resource.'),
                  ),
                ]),
                caCertificateId: v.intersect([
                  CertificateIdSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The ID of the CA certificate used to authorize the certificate.',
                    ),
                  ),
                ]),
                cognitoIdentityPoolId: v.intersect([
                  CognitoIdentityPoolIdSchema,
                  v.pipe(v.any(), v.description('The ID of the Amazon Cognito identity pool.')),
                ]),
                clientId: v.intersect([
                  ClientIdSchema,
                  v.pipe(v.any(), v.description('The client ID.')),
                ]),
                policyVersionIdentifier: v.intersect([
                  PolicyVersionIdentifierSchema,
                  v.pipe(
                    v.any(),
                    v.description('The version of the policy associated with the resource.'),
                  ),
                ]),
                account: v.intersect([
                  AwsAccountIdSchema,
                  v.pipe(
                    v.any(),
                    v.description('The account with which the resource is associated.'),
                  ),
                ]),
                iamRoleArn: v.intersect([
                  RoleArnSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ARN of the IAM role that has overly permissive actions.'),
                  ),
                ]),
                roleAliasArn: v.intersect([
                  RoleAliasArnSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ARN of the role alias that has overly permissive actions.'),
                  ),
                ]),
                issuerCertificateIdentifier: v.intersect([
                  IssuerCertificateIdentifierSchema,
                  v.pipe(v.any(), v.description('The issuer certificate identifier.')),
                ]),
                deviceCertificateArn: v.intersect([
                  CertificateArnSchema,
                  v.pipe(v.any(), v.description('The ARN of the identified device certificate.')),
                ]),
              }),
            ),
            v.description('Information that identifies the noncompliant resource.'),
          ),
        ),
        startTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'A filter to limit results to those found after the specified time. You must specify either the startTime and endTime or the taskId, but not both.',
            ),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'A filter to limit results to those found before the specified time. You must specify either the startTime and endTime or the taskId, but not both.',
            ),
          ),
        ),
        listSuppressedFindings: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              " Boolean flag indicating whether only the suppressed findings or the unsuppressed findings should be listed. If this parameter isn't provided, the response will list both suppressed and unsuppressed findings. ",
            ),
          ),
        ),
      }),
    )
    .output(ListAuditFindingsResponseSchema),
  getAuditMitigationactionsExecutionsTaskIdFindingId: oc
    .route({
      method: 'GET',
      path: '/audit/mitigationactions/executions#taskId&findingId',
      description:
        '<p>Gets the status of audit mitigation action tasks that were executed.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListAuditMitigationActionsExecutions</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        taskId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        actionStatus: v.optional(
          v.picklist(['IN_PROGRESS', 'COMPLETED', 'FAILED', 'CANCELED', 'SKIPPED', 'PENDING']),
        ),
        findingId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(ListAuditMitigationActionsExecutionsResponseSchema),
  getAuditMitigationactionsTasksStartTimeEndTime: oc
    .route({
      method: 'GET',
      path: '/audit/mitigationactions/tasks#startTime&endTime',
      description:
        '<p>Gets a list of audit mitigation action tasks that match the specified filters.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListAuditMitigationActionsTasks</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        auditTaskId: v.optional(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9\-]+/), v.minCodePoints(1), v.maxCodePoints(40)),
        ),
        findingId: v.optional(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
        taskStatus: v.optional(v.picklist(['IN_PROGRESS', 'COMPLETED', 'FAILED', 'CANCELED'])),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        nextToken: v.optional(v.string()),
        startTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        endTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    )
    .output(ListAuditMitigationActionsTasksResponseSchema),
  postAuditSuppressionsList: oc
    .route({
      method: 'POST',
      path: '/audit/suppressions/list',
      description:
        '<p> Lists your Device Defender audit listings. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListAuditSuppressions</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        checkName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
            ),
          ),
        ),
        resourceIdentifier: v.optional(
          v.pipe(
            v.partial(
              v.object({
                deviceCertificateId: v.intersect([
                  CertificateIdSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ID of the certificate attached to the resource.'),
                  ),
                ]),
                caCertificateId: v.intersect([
                  CertificateIdSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The ID of the CA certificate used to authorize the certificate.',
                    ),
                  ),
                ]),
                cognitoIdentityPoolId: v.intersect([
                  CognitoIdentityPoolIdSchema,
                  v.pipe(v.any(), v.description('The ID of the Amazon Cognito identity pool.')),
                ]),
                clientId: v.intersect([
                  ClientIdSchema,
                  v.pipe(v.any(), v.description('The client ID.')),
                ]),
                policyVersionIdentifier: v.intersect([
                  PolicyVersionIdentifierSchema,
                  v.pipe(
                    v.any(),
                    v.description('The version of the policy associated with the resource.'),
                  ),
                ]),
                account: v.intersect([
                  AwsAccountIdSchema,
                  v.pipe(
                    v.any(),
                    v.description('The account with which the resource is associated.'),
                  ),
                ]),
                iamRoleArn: v.intersect([
                  RoleArnSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ARN of the IAM role that has overly permissive actions.'),
                  ),
                ]),
                roleAliasArn: v.intersect([
                  RoleAliasArnSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ARN of the role alias that has overly permissive actions.'),
                  ),
                ]),
                issuerCertificateIdentifier: v.intersect([
                  IssuerCertificateIdentifierSchema,
                  v.pipe(v.any(), v.description('The issuer certificate identifier.')),
                ]),
                deviceCertificateArn: v.intersect([
                  CertificateArnSchema,
                  v.pipe(v.any(), v.description('The ARN of the identified device certificate.')),
                ]),
              }),
            ),
            v.description('Information that identifies the noncompliant resource.'),
          ),
        ),
        ascendingOrder: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              " Determines whether suppressions are listed in ascending order by expiration date or not. If parameter isn't provided, <code>ascendingOrder=true</code>. ",
            ),
          ),
        ),
      }),
    )
    .output(ListAuditSuppressionsResponseSchema),
  getAuditTasksStartTimeEndTime: oc
    .route({
      method: 'GET',
      path: '/audit/tasks#startTime&endTime',
      description:
        '<p>Lists the Device Defender audits that have been performed during a given time period.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListAuditTasks</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        startTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        endTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        taskType: v.optional(v.picklist(['ON_DEMAND_AUDIT_TASK', 'SCHEDULED_AUDIT_TASK'])),
        taskStatus: v.optional(v.picklist(['IN_PROGRESS', 'COMPLETED', 'FAILED', 'CANCELED'])),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
      }),
    )
    .output(ListAuditTasksResponseSchema),
  getAuthorizers: oc
    .route({
      method: 'GET',
      path: '/authorizers/',
      description:
        '<p>Lists the authorizers registered in your account.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListAuthorizers</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        marker: v.optional(
          v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/]+={0,2}/), v.maxCodePoints(1024)),
        ),
        isAscendingOrder: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        status: v.optional(v.picklist(['ACTIVE', 'INACTIVE'])),
      }),
    )
    .output(ListAuthorizersResponseSchema),
  getBillingGroups: oc
    .route({
      method: 'GET',
      path: '/billing-groups',
      description:
        '<p>Lists the billing groups you have created.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListBillingGroups</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        namePrefixFilter: v.optional(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
      }),
    )
    .output(ListBillingGroupsResponseSchema),
  getCacertificates: oc
    .route({
      method: 'GET',
      path: '/cacertificates',
      description:
        '<p>Lists the CA certificates registered for your Amazon Web Services account.</p> <p>The results are paginated with a default page size of 25. You can use the returned marker to retrieve additional results.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListCACertificates</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        marker: v.optional(
          v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/]+={0,2}/), v.maxCodePoints(1024)),
        ),
        isAscendingOrder: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        templateName: v.optional(
          v.pipe(v.string(), v.regex(/^[0-9A-Za-z_-]+$/), v.minCodePoints(1), v.maxCodePoints(36)),
        ),
      }),
    )
    .output(ListCACertificatesResponseSchema),
  getCertificatesByCaCaCertificateId: oc
    .route({
      method: 'GET',
      path: '/certificates-by-ca/{caCertificateId}',
      description:
        '<p>List the device certificates signed by the specified CA certificate.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListCertificatesByCA</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        caCertificateId: v.pipe(v.string(), v.regex(/(0x)?[a-fA-F0-9]+/), v.codePoints(64)),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        marker: v.optional(
          v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/]+={0,2}/), v.maxCodePoints(1024)),
        ),
        isAscendingOrder: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ListCertificatesByCAResponseSchema),
  getCustomMetrics: oc
    .route({
      method: 'GET',
      path: '/custom-metrics',
      description:
        '<p> Lists your Device Defender detect custom metrics. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListCustomMetrics</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
      }),
    )
    .output(ListCustomMetricsResponseSchema),
  getDetectMitigationactionsExecutions: oc
    .route({
      method: 'GET',
      path: '/detect/mitigationactions/executions',
      description:
        '<p> Lists mitigation actions executions for a Device Defender ML Detect Security Profile. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListDetectMitigationActionsExecutions</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        taskId: v.optional(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
        violationId: v.optional(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9\-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
        thingName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
        startTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        endTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(ListDetectMitigationActionsExecutionsResponseSchema),
  getDetectMitigationactionsTasksStartTimeEndTime: oc
    .route({
      method: 'GET',
      path: '/detect/mitigationactions/tasks#startTime&endTime',
      description:
        '<p> List of Device Defender ML Detect mitigation actions tasks. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListDetectMitigationActionsTasks</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        nextToken: v.optional(v.string()),
        startTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        endTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    )
    .output(ListDetectMitigationActionsTasksResponseSchema),
  getDimensions: oc
    .route({
      method: 'GET',
      path: '/dimensions',
      description:
        '<p>List the set of dimensions that are defined for your Amazon Web Services accounts.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListDimensions</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
      }),
    )
    .output(ListDimensionsResponseSchema),
  getDomainConfigurations: oc
    .route({
      method: 'GET',
      path: '/domainConfigurations',
      description:
        '<p>Gets a list of domain configurations for the user. This list is sorted alphabetically by domain configuration name.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListDomainConfigurations</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        marker: v.optional(
          v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/]+={0,2}/), v.maxCodePoints(1024)),
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        serviceType: v.optional(v.picklist(['DATA', 'CREDENTIAL_PROVIDER', 'JOBS'])),
      }),
    )
    .output(ListDomainConfigurationsResponseSchema),
  getFleetMetrics: oc
    .route({
      method: 'GET',
      path: '/fleet-metrics',
      description:
        '<p>Lists all your fleet metrics. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListFleetMetrics</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
      }),
    )
    .output(ListFleetMetricsResponseSchema),
  getIndices: oc
    .route({
      method: 'GET',
      path: '/indices',
      description:
        '<p>Lists the search indices.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListIndices</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
        ),
      }),
    )
    .output(ListIndicesResponseSchema),
  getJobsJobIdThings: oc
    .route({
      method: 'GET',
      path: '/jobs/{jobId}/things',
      description:
        '<p>Lists the job executions for a job.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListJobExecutionsForJob</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        status: v.optional(
          v.picklist([
            'QUEUED',
            'IN_PROGRESS',
            'SUCCEEDED',
            'FAILED',
            'TIMED_OUT',
            'REJECTED',
            'REMOVED',
            'CANCELED',
          ]),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(ListJobExecutionsForJobResponseSchema),
  getThingsThingNameJobs: oc
    .route({
      method: 'GET',
      path: '/things/{thingName}/jobs',
      description:
        '<p>Lists the job executions for the specified thing.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListJobExecutionsForThing</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        thingName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        status: v.optional(
          v.picklist([
            'QUEUED',
            'IN_PROGRESS',
            'SUCCEEDED',
            'FAILED',
            'TIMED_OUT',
            'REJECTED',
            'REMOVED',
            'CANCELED',
          ]),
        ),
        namespaceId: v.optional(v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/))),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        nextToken: v.optional(v.string()),
        jobId: v.optional(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/), v.minCodePoints(1), v.maxCodePoints(64)),
        ),
      }),
    )
    .output(ListJobExecutionsForThingResponseSchema),
  getJobTemplates: oc
    .route({
      method: 'GET',
      path: '/job-templates',
      description:
        '<p>Returns a list of job templates.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListJobTemplates</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(ListJobTemplatesResponseSchema),
  getJobs: oc
    .route({
      method: 'GET',
      path: '/jobs',
      description:
        '<p>Lists jobs.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListJobs</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        status: v.optional(
          v.picklist(['IN_PROGRESS', 'CANCELED', 'COMPLETED', 'DELETION_IN_PROGRESS', 'SCHEDULED']),
        ),
        targetSelection: v.optional(v.picklist(['CONTINUOUS', 'SNAPSHOT'])),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        nextToken: v.optional(v.string()),
        thingGroupName: v.optional(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
        thingGroupId: v.optional(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9\-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
        namespaceId: v.optional(v.pipe(v.string(), v.regex(/[a-zA-Z0-9_-]+/))),
      }),
    )
    .output(ListJobsResponseSchema),
  getManagedJobTemplates: oc
    .route({
      method: 'GET',
      path: '/managed-job-templates',
      description: 'Returns a list of managed job templates.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        templateName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(ListManagedJobTemplatesResponseSchema),
  getMetricValuesThingNameMetricNameStartTimeEndTime: oc
    .route({
      method: 'GET',
      path: '/metric-values#thingName&metricName&startTime&endTime',
      description:
        'Lists the values reported for an IoT Device Defender metric (device-side metric, cloud-side metric, or custom metric) by the given thing during the specified time period.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        thingName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        metricName: v.string(),
        dimensionName: v.optional(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
        dimensionValueOperator: v.optional(v.picklist(['IN', 'NOT_IN'])),
        startTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        endTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(ListMetricValuesResponseSchema),
  getMitigationactionsActions: oc
    .route({
      method: 'GET',
      path: '/mitigationactions/actions',
      description:
        '<p>Gets a list of all mitigation actions that match the specified filter criteria.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListMitigationActions</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        actionType: v.optional(
          v.picklist([
            'UPDATE_DEVICE_CERTIFICATE',
            'UPDATE_CA_CERTIFICATE',
            'ADD_THINGS_TO_THING_GROUP',
            'REPLACE_DEFAULT_POLICY_VERSION',
            'ENABLE_IOT_LOGGING',
            'PUBLISH_FINDING_TO_SNS',
          ]),
        ),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        nextToken: v.optional(v.string()),
      }),
    )
    .output(ListMitigationActionsResponseSchema),
  getOtaUpdates: oc
    .route({
      method: 'GET',
      path: '/otaUpdates',
      description:
        '<p>Lists OTA updates.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListOTAUpdates</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        nextToken: v.optional(v.string()),
        otaUpdateStatus: v.optional(
          v.picklist([
            'CREATE_PENDING',
            'CREATE_IN_PROGRESS',
            'CREATE_COMPLETE',
            'CREATE_FAILED',
            'DELETE_IN_PROGRESS',
            'DELETE_FAILED',
          ]),
        ),
      }),
    )
    .output(ListOTAUpdatesResponseSchema),
  getCertificatesOutGoing: oc
    .route({
      method: 'GET',
      path: '/certificates-out-going',
      description:
        '<p>Lists certificates that are being transferred but not yet accepted.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListOutgoingCertificates</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        marker: v.optional(
          v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/]+={0,2}/), v.maxCodePoints(1024)),
        ),
        isAscendingOrder: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ListOutgoingCertificatesResponseSchema),
  getPolicies: oc
    .route({
      method: 'GET',
      path: '/policies',
      description:
        '<p>Lists your policies.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListPolicies</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        marker: v.optional(
          v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/]+={0,2}/), v.maxCodePoints(1024)),
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        isAscendingOrder: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ListPoliciesResponseSchema),
  getPolicyPrincipalsXAmznIotPolicy: oc
    .route({
      method: 'GET',
      path: '/policy-principals#x-amzn-iot-policy',
      description:
        '<p>Lists the principals associated with the specified policy.</p> <p> <b>Note:</b> This action is deprecated and works as expected for backward compatibility, but we won\'t add enhancements. Use <a>ListTargetsForPolicy</a> instead.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListPolicyPrincipals</a> action.</p>',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        marker: v.optional(
          v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/]+={0,2}/), v.maxCodePoints(1024)),
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        isAscendingOrder: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ListPolicyPrincipalsResponseSchema),
  getPrincipalPoliciesXAmznIotPrincipal: oc
    .route({
      method: 'GET',
      path: '/principal-policies#x-amzn-iot-principal',
      description:
        '<p>Lists the policies attached to the specified principal. If you use an Cognito identity, the ID must be in <a href="https://docs.aws.amazon.com/cognitoidentity/latest/APIReference/API_GetCredentialsForIdentity.html#API_GetCredentialsForIdentity_RequestSyntax">AmazonCognito Identity format</a>.</p> <p> <b>Note:</b> This action is deprecated and works as expected for backward compatibility, but we won\'t add enhancements. Use <a>ListAttachedPolicies</a> instead.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListPrincipalPolicies</a> action.</p>',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        marker: v.optional(
          v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/]+={0,2}/), v.maxCodePoints(1024)),
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        isAscendingOrder: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ListPrincipalPoliciesResponseSchema),
  getPrincipalsThingsXAmznPrincipal: oc
    .route({
      method: 'GET',
      path: '/principals/things#x-amzn-principal',
      description:
        '<p>Lists the things associated with the specified principal. A principal can be X.509 certificates, IAM users, groups, and roles, Amazon Cognito identities or federated identities. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListPrincipalThings</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
      }),
    )
    .output(ListPrincipalThingsResponseSchema),
  getAuditRelatedResourcesFindingId: oc
    .route({
      method: 'GET',
      path: '/audit/relatedResources#findingId',
      description:
        '<p>The related resources of an Audit finding. The following resources can be returned from calling this API:</p> <ul> <li> <p>DEVICE_CERTIFICATE</p> </li> <li> <p>CA_CERTIFICATE</p> </li> <li> <p>IOT_POLICY</p> </li> <li> <p>COGNITO_IDENTITY_POOL</p> </li> <li> <p>CLIENT_ID</p> </li> <li> <p>ACCOUNT_SETTINGS</p> </li> <li> <p>ROLE_ALIAS</p> </li> <li> <p>IAM_ROLE</p> </li> <li> <p>ISSUER_CERTIFICATE</p> </li> </ul> <note> <p>This API is similar to DescribeAuditFinding\'s <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_DescribeAuditFinding.html">RelatedResources</a> but provides pagination and is not limited to 10 resources. When calling <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_DescribeAuditFinding.html">DescribeAuditFinding</a> for the intermediate CA revoked for active device certificates check, RelatedResources will not be populated. You must use this API, ListRelatedResourcesForAuditFinding, to list the certificates.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        findingId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
      }),
    )
    .output(ListRelatedResourcesForAuditFindingResponseSchema),
  getRoleAliases: oc
    .route({
      method: 'GET',
      path: '/role-aliases',
      description:
        '<p>Lists the role aliases registered in your account.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListRoleAliases</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        marker: v.optional(
          v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/]+={0,2}/), v.maxCodePoints(1024)),
        ),
        isAscendingOrder: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ListRoleAliasesResponseSchema),
  getAuditScheduledaudits: oc
    .route({
      method: 'GET',
      path: '/audit/scheduledaudits',
      description:
        '<p>Lists all of your scheduled audits.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListScheduledAudits</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
      }),
    )
    .output(ListScheduledAuditsResponseSchema),
  getSecurityProfiles: oc
    .route({
      method: 'GET',
      path: '/security-profiles',
      description:
        '<p>Lists the Device Defender security profiles you\'ve created. You can filter security profiles by dimension or custom metric.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListSecurityProfiles</a> action.</p> <note> <p> <code>dimensionName</code> and <code>metricName</code> cannot be used in the same request.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        dimensionName: v.optional(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
        metricName: v.optional(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
      }),
    )
    .output(ListSecurityProfilesResponseSchema),
  getSecurityProfilesForTargetSecurityProfileTargetArn: oc
    .route({
      method: 'GET',
      path: '/security-profiles-for-target#securityProfileTargetArn',
      description:
        '<p>Lists the Device Defender security profiles attached to a target (thing group).</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListSecurityProfilesForTarget</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        recursive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        securityProfileTargetArn: v.string(),
      }),
    )
    .output(ListSecurityProfilesForTargetResponseSchema),
  getStreams: oc
    .route({
      method: 'GET',
      path: '/streams',
      description:
        '<p>Lists all of the streams in your Amazon Web Services account.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListStreams</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        nextToken: v.optional(v.string()),
        isAscendingOrder: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ListStreamsResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags#resourceArn',
      description:
        '<p>Lists the tags (metadata) you have assigned to the resource.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListTagsForResource</a> action.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ resourceArn: v.string(), nextToken: v.optional(v.string()) }))
    .output(ListTagsForResourceResponseSchema),
  postPolicyTargetsPolicyName: oc
    .route({
      method: 'POST',
      path: '/policy-targets/{policyName}',
      description:
        '<p>List targets for the specified policy.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListTargetsForPolicy</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        policyName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        marker: v.optional(
          v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/]+={0,2}/), v.maxCodePoints(1024)),
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
      }),
    )
    .output(ListTargetsForPolicyResponseSchema),
  getSecurityProfilesSecurityProfileNameTargets: oc
    .route({
      method: 'GET',
      path: '/security-profiles/{securityProfileName}/targets',
      description:
        '<p>Lists the targets (thing groups) associated with a given Device Defender security profile.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListTargetsForSecurityProfile</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        securityProfileName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
      }),
    )
    .output(ListTargetsForSecurityProfileResponseSchema),
  getThingGroups: oc
    .route({
      method: 'GET',
      path: '/thing-groups',
      description:
        '<p>List the thing groups in your account.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListThingGroups</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        parentGroup: v.optional(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
        namePrefixFilter: v.optional(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
        recursive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ListThingGroupsResponseSchema),
  getThingsThingNameThingGroups: oc
    .route({
      method: 'GET',
      path: '/things/{thingName}/thing-groups',
      description:
        '<p>List the thing groups to which the specified thing belongs.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListThingGroupsForThing</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        thingName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
      }),
    )
    .output(ListThingGroupsForThingResponseSchema),
  getThingsThingNamePrincipals: oc
    .route({
      method: 'GET',
      path: '/things/{thingName}/principals',
      description:
        '<p>Lists the principals associated with the specified thing. A principal can be X.509 certificates, IAM users, groups, and roles, Amazon Cognito identities or federated identities.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListThingPrincipals</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        thingName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
      }),
    )
    .output(ListThingPrincipalsResponseSchema),
  getThingRegistrationTasksTaskIdReportsReportType: oc
    .route({
      method: 'GET',
      path: '/thing-registration-tasks/{taskId}/reports#reportType',
      description: 'Information about the thing registration tasks.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        taskId: v.pipe(v.string(), v.maxCodePoints(40)),
        reportType: v.picklist(['ERRORS', 'RESULTS']),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
      }),
    )
    .output(ListThingRegistrationTaskReportsResponseSchema),
  getThingRegistrationTasks: oc
    .route({
      method: 'GET',
      path: '/thing-registration-tasks',
      description:
        '<p>List bulk thing provisioning tasks.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListThingRegistrationTasks</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        status: v.optional(
          v.picklist(['InProgress', 'Completed', 'Failed', 'Cancelled', 'Cancelling']),
        ),
      }),
    )
    .output(ListThingRegistrationTasksResponseSchema),
  postThingRegistrationTasks: oc
    .route({
      method: 'POST',
      path: '/thing-registration-tasks',
      description:
        '<p>Creates a bulk thing provisioning task.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">StartThingRegistrationTask</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        templateBody: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(10240)),
          v.description('The provisioning template.'),
        ),
        inputFileBucket: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9._-]+/), v.minCodePoints(3), v.maxCodePoints(256)),
          v.description('The S3 bucket that contains the input file.'),
        ),
        inputFileKey: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9!_.*'()-\/]+/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          v.description(
            'The name of input file within the S3 bucket. This file contains a newline delimited JSON file. Each line contains the parameter values to provision one device (thing).',
          ),
        ),
        roleArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
          v.description('The IAM role ARN that grants permission the input file.'),
        ),
      }),
    )
    .output(StartThingRegistrationTaskResponseSchema),
  getThingTypes: oc
    .route({
      method: 'GET',
      path: '/thing-types',
      description:
        '<p>Lists the existing thing types.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListThingTypes</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        thingTypeName: v.optional(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
      }),
    )
    .output(ListThingTypesResponseSchema),
  getThings: oc
    .route({
      method: 'GET',
      path: '/things',
      description:
        '<p>Lists your things. Use the <b>attributeName</b> and <b>attributeValue</b> parameters to filter your things. For example, calling <code>ListThings</code> with attributeName=Color and attributeValue=Red retrieves all things in the registry that contain an attribute <b>Color</b> with the value <b>Red</b>. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/thing-registry.html#list-things">List Things</a> from the <i>Amazon Web Services IoT Core Developer Guide</i>.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListThings</a> action.</p> <note> <p>You will not be charged for calling this API if an <code>Access denied</code> error is returned. You will also not be charged if no attributes or pagination token was provided in request and no pagination token and no results were returned.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
        attributeName: v.optional(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.,@\/:#-]+/), v.maxCodePoints(128)),
        ),
        attributeValue: v.optional(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.,@\/:#-]*/), v.maxCodePoints(800)),
        ),
        thingTypeName: v.optional(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
        usePrefixAttributeValue: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ListThingsResponseSchema),
  postThings: oc
    .route({
      method: 'POST',
      path: '/things',
      description:
        '<p>Provisions a thing in the device registry. RegisterThing calls other IoT control plane APIs. These calls might exceed your account level <a href="https://docs.aws.amazon.com/general/latest/gr/aws_service_limits.html#limits_iot"> IoT Throttling Limits</a> and cause throttle errors. Please contact <a href="https://console.aws.amazon.com/support/home">Amazon Web Services Customer Support</a> to raise your throttling limits if necessary.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">RegisterThing</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        templateBody: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(10240)),
          v.description(
            'The provisioning template. See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-w-cert.html">Provisioning Devices That Have Device Certificates</a> for more information.',
          ),
        ),
        parameters: v.optional(
          v.pipe(
            v.record(v.string(), ValueSchema),
            v.description(
              'The parameters for provisioning a thing. See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning Templates</a> for more information.',
            ),
          ),
        ),
      }),
    )
    .output(RegisterThingResponseSchema),
  getBillingGroupsBillingGroupNameThings: oc
    .route({
      method: 'GET',
      path: '/billing-groups/{billingGroupName}/things',
      description:
        '<p>Lists the things you have added to the given billing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListThingsInBillingGroup</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        billingGroupName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
      }),
    )
    .output(ListThingsInBillingGroupResponseSchema),
  getThingGroupsThingGroupNameThings: oc
    .route({
      method: 'GET',
      path: '/thing-groups/{thingGroupName}/things',
      description:
        '<p>Lists the things in the specified group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListThingsInThingGroup</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        thingGroupName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        recursive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
      }),
    )
    .output(ListThingsInThingGroupResponseSchema),
  getRules: oc
    .route({
      method: 'GET',
      path: '/rules',
      description:
        '<p>Lists the rules for the specific topic.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListTopicRules</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        topic: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(10000),
          ),
        ),
        nextToken: v.optional(v.string()),
        ruleDisabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ListTopicRulesResponseSchema),
  getV2LoggingLevel: oc
    .route({
      method: 'GET',
      path: '/v2LoggingLevel',
      description:
        '<p>Lists logging levels.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListV2LoggingLevels</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        targetType: v.optional(
          v.picklist(['DEFAULT', 'THING_GROUP', 'CLIENT_ID', 'SOURCE_IP', 'PRINCIPAL_ID']),
        ),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
      }),
    )
    .output(ListV2LoggingLevelsResponseSchema),
  postV2LoggingLevel: oc
    .route({
      method: 'POST',
      path: '/v2LoggingLevel',
      description:
        '<p>Sets the logging level.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">SetV2LoggingLevel</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        logTarget: v.pipe(
          v.partial(
            v.object({
              targetType: v.intersect([
                LogTargetTypeSchema,
                v.pipe(v.any(), v.description('The target type.')),
              ]),
              targetName: v.intersect([
                LogTargetNameSchema,
                v.pipe(v.any(), v.description('The target name.')),
              ]),
            }),
          ),
          v.description('A log target.'),
        ),
        logLevel: v.pipe(
          v.picklist(['DEBUG', 'INFO', 'ERROR', 'WARN', 'DISABLED']),
          v.description('The log level.'),
        ),
      }),
    ),
  getViolationEventsStartTimeEndTime: oc
    .route({
      method: 'GET',
      path: '/violation-events#startTime&endTime',
      description:
        '<p>Lists the Device Defender security profile violations discovered during the given time period. You can use filters to limit the results to those alerts issued for a particular security profile, behavior, or thing (device).</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListViolationEvents</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        startTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        endTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        thingName: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
        securityProfileName: v.optional(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9:_-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
        behaviorCriteriaType: v.optional(v.picklist(['STATIC', 'STATISTICAL', 'MACHINE_LEARNING'])),
        listSuppressedAlerts: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        verificationState: v.optional(
          v.picklist(['FALSE_POSITIVE', 'BENIGN_POSITIVE', 'TRUE_POSITIVE', 'UNKNOWN']),
        ),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
        ),
      }),
    )
    .output(ListViolationEventsResponseSchema),
  postViolationsVerificationStateViolationId: oc
    .route({
      method: 'POST',
      path: '/violations/verification-state/{violationId}',
      description:
        'Set a verification state and provide a description of that verification state on a violation (detect alarm).',
      successDescription: 'Success',
    })
    .input(
      v.object({
        violationId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        verificationState: v.pipe(
          v.picklist(['FALSE_POSITIVE', 'BENIGN_POSITIVE', 'TRUE_POSITIVE', 'UNKNOWN']),
          v.description('The verification state of the violation.'),
        ),
        verificationStateDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[^\p{Cntrl}]*/u), v.maxCodePoints(1000)),
            v.description(
              'The description of the verification state of the violation (detect alarm).',
            ),
          ),
        ),
      }),
    )
    .output(PutVerificationStateOnViolationResponseSchema),
  postCacertificate: oc
    .route({
      method: 'POST',
      path: '/cacertificate',
      description:
        '<p>Registers a CA certificate with Amazon Web Services IoT Core. There is no limit to the number of CA certificates you can register in your Amazon Web Services account. You can register up to 10 CA certificates with the same <code>CA subject field</code> per Amazon Web Services account.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">RegisterCACertificate</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        setAsActive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        allowAutoRegistration: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        caCertificate: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(65536)),
          v.description('The PEM of a certificate.'),
        ),
        verificationCertificate: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(65536)),
            v.description('The PEM of a certificate.'),
          ),
        ),
        registrationConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                templateBody: v.intersect([
                  TemplateBodySchema,
                  v.pipe(v.any(), v.description('The template body.')),
                ]),
                roleArn: v.intersect([
                  RoleArnSchema,
                  v.pipe(v.any(), v.description('The ARN of the role.')),
                ]),
                templateName: v.intersect([
                  TemplateNameSchema,
                  v.pipe(v.any(), v.description('The name of the provisioning template.')),
                ]),
              }),
            ),
            v.description('The registration configuration.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description(
              '<p>Metadata which can be used to manage the CA certificate.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
            ),
          ),
        ),
        certificateMode: v.optional(
          v.pipe(
            v.picklist(['DEFAULT', 'SNI_ONLY']),
            v.description(
              'Describes the certificate mode in which the Certificate Authority (CA) will be registered. If the <code>verificationCertificate</code> field is not provided, set <code>certificateMode</code> to be <code>SNI_ONLY</code>. If the <code>verificationCertificate</code> field is provided, set <code>certificateMode</code> to be <code>DEFAULT</code>. When <code>certificateMode</code> is not provided, it defaults to <code>DEFAULT</code>. All the device certificates that are registered using this CA will be registered in the same certificate mode as the CA. For more information about certificate mode for device certificates, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_CertificateDescription.html#iot-Type-CertificateDescription-certificateMode"> certificate mode</a>. ',
            ),
          ),
        ),
      }),
    )
    .output(RegisterCACertificateResponseSchema),
  postCertificateRegister: oc
    .route({
      method: 'POST',
      path: '/certificate/register',
      description:
        '<p>Registers a device certificate with IoT in the same <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_CertificateDescription.html#iot-Type-CertificateDescription-certificateMode">certificate mode</a> as the signing CA. If you have more than one CA certificate that has the same subject field, you must specify the CA certificate that was used to sign the device certificate being registered.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">RegisterCertificate</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        setAsActive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        certificatePem: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(65536)),
          v.description('The PEM of a certificate.'),
        ),
        caCertificatePem: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(65536)),
            v.description('The PEM of a certificate.'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist([
              'ACTIVE',
              'INACTIVE',
              'REVOKED',
              'PENDING_TRANSFER',
              'REGISTER_INACTIVE',
              'PENDING_ACTIVATION',
            ]),
            v.description(
              'The status of the register certificate request. Valid values that you can use include <code>ACTIVE</code>, <code>INACTIVE</code>, and <code>REVOKED</code>.',
            ),
          ),
        ),
      }),
    )
    .output(RegisterCertificateResponseSchema),
  postCertificateRegisterNoCa: oc
    .route({
      method: 'POST',
      path: '/certificate/register-no-ca',
      description:
        'Register a certificate that does not have a certificate authority (CA). For supported certificates, consult <a href="https://docs.aws.amazon.com/iot/latest/developerguide/x509-client-certs.html#x509-cert-algorithms"> Certificate signing algorithms supported by IoT</a>. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        certificatePem: v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(65536)),
          v.description('The PEM of a certificate.'),
        ),
        status: v.optional(
          v.pipe(
            v.picklist([
              'ACTIVE',
              'INACTIVE',
              'REVOKED',
              'PENDING_TRANSFER',
              'REGISTER_INACTIVE',
              'PENDING_ACTIVATION',
            ]),
            v.description('The status of the register certificate request.'),
          ),
        ),
      }),
    )
    .output(RegisterCertificateWithoutCAResponseSchema),
  patchRejectCertificateTransferCertificateId: oc
    .route({
      method: 'PATCH',
      path: '/reject-certificate-transfer/{certificateId}',
      description:
        '<p>Rejects a pending certificate transfer. After IoT rejects a certificate transfer, the certificate status changes from <b>PENDING_TRANSFER</b> to <b>INACTIVE</b>.</p> <p>To check for pending certificate transfers, call <a>ListCertificates</a> to enumerate your certificates.</p> <p>This operation can only be called by the transfer destination. After it is called, the certificate will be returned to the source\'s account in the INACTIVE state.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">RejectCertificateTransfer</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        certificateId: v.pipe(v.string(), v.regex(/(0x)?[a-fA-F0-9]+/), v.codePoints(64)),
        rejectReason: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.maxCodePoints(128)),
            v.description('The reason the certificate transfer was rejected.'),
          ),
        ),
      }),
    ),
  putBillingGroupsRemoveThingFromBillingGroup: oc
    .route({
      method: 'PUT',
      path: '/billing-groups/removeThingFromBillingGroup',
      description:
        '<p>Removes the given thing from the billing group.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">RemoveThingFromBillingGroup</a> action.</p> <note> <p>This call is asynchronous. It might take several seconds for the detachment to propagate.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          billingGroupName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description('The name of the billing group.'),
          ),
          billingGroupArn: v.pipe(v.string(), v.description('The ARN of the billing group.')),
          thingName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description('The name of the thing to be removed from the billing group.'),
          ),
          thingArn: v.pipe(
            v.string(),
            v.description('The ARN of the thing to be removed from the billing group.'),
          ),
        }),
      ),
    )
    .output(RemoveThingFromBillingGroupResponseSchema),
  putThingGroupsRemoveThingFromThingGroup: oc
    .route({
      method: 'PUT',
      path: '/thing-groups/removeThingFromThingGroup',
      description:
        '<p>Remove the specified thing from the specified group.</p> <p>You must specify either a <code>thingGroupArn</code> or a <code>thingGroupName</code> to identify the thing group and either a <code>thingArn</code> or a <code>thingName</code> to identify the thing to remove from the thing group. </p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">RemoveThingFromThingGroup</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          thingGroupName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description('The group name.'),
          ),
          thingGroupArn: v.pipe(v.string(), v.description('The group ARN.')),
          thingName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description('The name of the thing to remove from the group.'),
          ),
          thingArn: v.pipe(
            v.string(),
            v.description('The ARN of the thing to remove from the group.'),
          ),
        }),
      ),
    )
    .output(RemoveThingFromThingGroupResponseSchema),
  postIndicesSearch: oc
    .route({
      method: 'POST',
      path: '/indices/search',
      description:
        '<p>The query search index.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">SearchIndex</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        indexName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description('The search index name.'),
          ),
        ),
        queryString: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description(
            'The search query string. For more information about the search query syntax, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/query-syntax.html">Query syntax</a>.',
          ),
        ),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The token used to get the next set of results, or <code>null</code> if there are no additional results.',
            ),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)),
            v.description('The maximum number of results to return at one time.'),
          ),
        ),
        queryVersion: v.optional(v.pipe(v.string(), v.description('The query version.'))),
      }),
    )
    .output(SearchIndexResponseSchema),
  postAuditTasks: oc
    .route({
      method: 'POST',
      path: '/audit/tasks',
      description:
        '<p>Starts an on-demand Device Defender audit.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">StartOnDemandAuditTask</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        targetCheckNames: v.pipe(
          v.array(AuditCheckNameSchema),
          v.description(
            'Which checks are performed during the audit. The checks you specify must be enabled for your account or an exception occurs. Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.',
          ),
        ),
      }),
    )
    .output(StartOnDemandAuditTaskResponseSchema),
  putThingRegistrationTasksTaskIdCancel: oc
    .route({
      method: 'PUT',
      path: '/thing-registration-tasks/{taskId}/cancel',
      description:
        '<p>Cancels a bulk thing provisioning task.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">StopThingRegistrationTask</a> action.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ taskId: v.pipe(v.string(), v.maxCodePoints(40)) }))
    .output(StopThingRegistrationTaskResponseSchema),
  postTags: oc
    .route({
      method: 'POST',
      path: '/tags',
      description:
        '<p>Adds to or modifies the tags of the given resource. Tags are metadata which can be used to manage a resource.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">TagResource</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(v.string(), v.description('The ARN of the resource.')),
        tags: v.pipe(
          v.array(TagSchema),
          v.description('The new or modified tags for the resource.'),
        ),
      }),
    )
    .output(TagResourceResponseSchema),
  postTestAuthorization: oc
    .route({
      method: 'POST',
      path: '/test-authorization',
      description:
        '<p>Tests if a specified principal is authorized to perform an IoT action on a specified resource. Use this to test and debug the authorization behavior of devices that connect to the IoT device gateway.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">TestAuthorization</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        clientId: v.optional(v.string()),
        principal: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The principal. Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>).',
            ),
          ),
        ),
        cognitoIdentityPoolId: v.optional(
          v.pipe(v.string(), v.description('The Cognito identity pool ID.')),
        ),
        authInfos: v.pipe(
          v.pipe(v.array(AuthInfoSchema), v.minLength(1), v.maxLength(10)),
          v.description(
            'A list of authorization info objects. Simulating authorization will create a response for each <code>authInfo</code> object in the list.',
          ),
        ),
        policyNamesToAdd: v.optional(
          v.pipe(
            v.array(PolicyNameSchema),
            v.description(
              'When testing custom authorization, the policies specified here are treated as if they are attached to the principal being authorized.',
            ),
          ),
        ),
        policyNamesToSkip: v.optional(
          v.pipe(
            v.array(PolicyNameSchema),
            v.description(
              'When testing custom authorization, the policies specified here are treated as if they are not attached to the principal being authorized.',
            ),
          ),
        ),
      }),
    )
    .output(TestAuthorizationResponseSchema),
  postAuthorizerAuthorizerNameTest: oc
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
    .output(TestInvokeAuthorizerResponseSchema),
  patchTransferCertificateCertificateIdTargetAwsAccount: oc
    .route({
      method: 'PATCH',
      path: '/transfer-certificate/{certificateId}#targetAwsAccount',
      description:
        '<p>Transfers the specified certificate to the specified Amazon Web Services account.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">TransferCertificate</a> action.</p> <p>You can cancel the transfer until it is acknowledged by the recipient.</p> <p>No notification is sent to the transfer destination\'s account. It is up to the caller to notify the transfer target.</p> <p>The certificate being transferred must not be in the ACTIVE state. You can use the <a>UpdateCertificate</a> action to deactivate it.</p> <p>The certificate must not have any policies attached to it. You can use the <a>DetachPolicy</a> action to detach them.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        certificateId: v.pipe(v.string(), v.regex(/(0x)?[a-fA-F0-9]+/), v.codePoints(64)),
        targetAwsAccount: v.pipe(v.string(), v.regex(/[0-9]+/), v.codePoints(12)),
        transferMessage: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.maxCodePoints(128)),
            v.description('The transfer message.'),
          ),
        ),
      }),
    )
    .output(TransferCertificateResponseSchema),
  postUntag: oc
    .route({
      method: 'POST',
      path: '/untag',
      description:
        '<p>Removes the given tags (metadata) from the resource.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UntagResource</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(v.string(), v.description('The ARN of the resource.')),
        tagKeys: v.pipe(
          v.array(TagKeySchema),
          v.description('A list of the keys of the tags to be removed from the resource.'),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
  patchAuditSuppressionsUpdate: oc
    .route({
      method: 'PATCH',
      path: '/audit/suppressions/update',
      description: ' Updates a Device Defender audit suppression. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        checkName: v.pipe(
          v.string(),
          v.description(
            'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
          ),
        ),
        resourceIdentifier: v.pipe(
          v.partial(
            v.object({
              deviceCertificateId: v.intersect([
                CertificateIdSchema,
                v.pipe(
                  v.any(),
                  v.description('The ID of the certificate attached to the resource.'),
                ),
              ]),
              caCertificateId: v.intersect([
                CertificateIdSchema,
                v.pipe(
                  v.any(),
                  v.description('The ID of the CA certificate used to authorize the certificate.'),
                ),
              ]),
              cognitoIdentityPoolId: v.intersect([
                CognitoIdentityPoolIdSchema,
                v.pipe(v.any(), v.description('The ID of the Amazon Cognito identity pool.')),
              ]),
              clientId: v.intersect([
                ClientIdSchema,
                v.pipe(v.any(), v.description('The client ID.')),
              ]),
              policyVersionIdentifier: v.intersect([
                PolicyVersionIdentifierSchema,
                v.pipe(
                  v.any(),
                  v.description('The version of the policy associated with the resource.'),
                ),
              ]),
              account: v.intersect([
                AwsAccountIdSchema,
                v.pipe(
                  v.any(),
                  v.description('The account with which the resource is associated.'),
                ),
              ]),
              iamRoleArn: v.intersect([
                RoleArnSchema,
                v.pipe(
                  v.any(),
                  v.description('The ARN of the IAM role that has overly permissive actions.'),
                ),
              ]),
              roleAliasArn: v.intersect([
                RoleAliasArnSchema,
                v.pipe(
                  v.any(),
                  v.description('The ARN of the role alias that has overly permissive actions.'),
                ),
              ]),
              issuerCertificateIdentifier: v.intersect([
                IssuerCertificateIdentifierSchema,
                v.pipe(v.any(), v.description('The issuer certificate identifier.')),
              ]),
              deviceCertificateArn: v.intersect([
                CertificateArnSchema,
                v.pipe(v.any(), v.description('The ARN of the identified device certificate.')),
              ]),
            }),
          ),
          v.description('Information that identifies the noncompliant resource.'),
        ),
        expirationDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              ' The expiration date (epoch timestamp in seconds) that you want the suppression to adhere to. ',
            ),
          ),
        ),
        suppressIndefinitely: v.optional(
          v.pipe(
            v.boolean(),
            v.description(' Indicates whether a suppression should exist indefinitely or not. '),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\p{Graph}\x20]*/u), v.maxCodePoints(1000)),
            v.description(' The description of the audit suppression. '),
          ),
        ),
      }),
    )
    .output(UpdateAuditSuppressionResponseSchema),
  putCertificatesCertificateIdNewStatus: oc
    .route({
      method: 'PUT',
      path: '/certificates/{certificateId}#newStatus',
      description:
        '<p>Updates the status of the specified certificate. This operation is idempotent.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateCertificate</a> action.</p> <p>Certificates must be in the ACTIVE state to authenticate devices that use a certificate to connect to IoT.</p> <p>Within a few minutes of updating a certificate from the ACTIVE state to any other state, IoT disconnects all devices that used that certificate to connect. Devices cannot use a certificate that is not in the ACTIVE state to reconnect.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        certificateId: v.pipe(v.string(), v.regex(/(0x)?[a-fA-F0-9]+/), v.codePoints(64)),
        newStatus: v.picklist([
          'ACTIVE',
          'INACTIVE',
          'REVOKED',
          'PENDING_TRANSFER',
          'REGISTER_INACTIVE',
          'PENDING_ACTIVATION',
        ]),
      }),
    ),
  putThingGroupsUpdateThingGroupsForThing: oc
    .route({
      method: 'PUT',
      path: '/thing-groups/updateThingGroupsForThing',
      description:
        '<p>Updates the groups to which the thing belongs.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateThingGroupsForThing</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          thingName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description('The thing whose group memberships will be updated.'),
          ),
          thingGroupsToAdd: v.pipe(
            v.array(ThingGroupNameSchema),
            v.description('The groups to which the thing will be added.'),
          ),
          thingGroupsToRemove: v.pipe(
            v.array(ThingGroupNameSchema),
            v.description('The groups from which the thing will be removed.'),
          ),
          overrideDynamicGroups: v.pipe(
            v.boolean(),
            v.description(
              'Override dynamic thing groups with static thing groups when 10-group limit is reached. If a thing belongs to 10 thing groups, and one or more of those groups are dynamic thing groups, adding a thing to a static group removes the thing from the last dynamic group.',
            ),
          ),
        }),
      ),
    )
    .output(UpdateThingGroupsForThingResponseSchema),
  postSecurityProfileBehaviorsValidate: oc
    .route({
      method: 'POST',
      path: '/security-profile-behaviors/validate',
      description:
        '<p>Validates a Device Defender security profile behaviors specification.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ValidateSecurityProfileBehaviors</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        behaviors: v.pipe(
          v.pipe(v.array(BehaviorSchema), v.maxLength(100)),
          v.description(
            'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
          ),
        ),
      }),
    )
    .output(ValidateSecurityProfileBehaviorsResponseSchema),
}
