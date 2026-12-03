import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        certificateId: z
          .string()
          .regex(/(0x)?[a-fA-F0-9]+/)
          .length(64),
        setAsActive: z.stringbool().exactOptional(),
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
      z.object({
        billingGroupName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({
            description:
              '<p>The name of the billing group.</p> <note> <p>This call is asynchronous. It might take several seconds for the detachment to propagate.</p> </note>',
          })
          .exactOptional(),
        billingGroupArn: z
          .string()
          .meta({ description: 'The ARN of the billing group.' })
          .exactOptional(),
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the thing to be added to the billing group.' })
          .exactOptional(),
        thingArn: z
          .string()
          .meta({ description: 'The ARN of the thing to be added to the billing group.' })
          .exactOptional(),
      }),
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
      z.object({
        thingGroupName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the group to which you are adding a thing.' })
          .exactOptional(),
        thingGroupArn: z
          .string()
          .meta({ description: 'The ARN of the group to which you are adding a thing.' })
          .exactOptional(),
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the thing to add to a group.' })
          .exactOptional(),
        thingArn: z
          .string()
          .meta({ description: 'The ARN of the thing to add to a group.' })
          .exactOptional(),
        overrideDynamicGroups: z
          .boolean()
          .meta({
            description:
              'Override dynamic thing groups with static thing groups when 10-group limit is reached. If a thing belongs to 10 thing groups, and one or more of those groups are dynamic thing groups, adding a thing to a static group removes the thing from the last dynamic group.',
          })
          .exactOptional(),
      }),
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
      z.object({
        jobId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(64),
        namespaceId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .exactOptional(),
        targets: z
          .array(TargetArnSchema)
          .min(1)
          .meta({ description: 'A list of thing group ARNs that define the targets of the job.' }),
        comment: z
          .string()
          .regex(/[^\p{C}]+/u)
          .max(2028)
          .meta({
            description:
              'An optional comment string describing why the job was associated with the targets.',
          })
          .exactOptional(),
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
      z.object({
        policyName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
        target: z
          .string()
          .meta({ description: 'The target from which the policy will be detached.' }),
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
      z.object({
        policyName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
        target: z
          .string()
          .meta({
            description:
              'The <a href="https://docs.aws.amazon.com/iot/latest/developerguide/security-iam.html">identity</a> to which the policy is attached. For example, a thing group or a certificate.',
          }),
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
      z.object({
        policyName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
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
      z.object({
        policyName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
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
      z.object({
        securityProfileName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        securityProfileTargetArn: z.string(),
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
      z.object({
        securityProfileName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        securityProfileTargetArn: z.string(),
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
      z.object({
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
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
      z.object({
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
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
      z.object({
        taskId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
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
      z.object({
        taskId: z
          .string()
          .regex(/[a-zA-Z0-9\-]+/)
          .min(1)
          .max(40),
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
      z.object({
        certificateId: z
          .string()
          .regex(/(0x)?[a-fA-F0-9]+/)
          .length(64),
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
      z.object({
        taskId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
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
      z.object({
        jobId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(64),
        force: z.stringbool().exactOptional(),
        reasonCode: z
          .string()
          .regex(/[\p{Upper}\p{Digit}_]+/u)
          .max(128)
          .meta({
            description: '(Optional)A reason code string that explains why the job was canceled.',
          })
          .exactOptional(),
        comment: z
          .string()
          .regex(/[^\p{C}]+/u)
          .max(2028)
          .meta({ description: 'An optional comment string describing why the job was canceled.' })
          .exactOptional(),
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
      z.object({
        jobId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(64),
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        force: z.stringbool().exactOptional(),
        expectedVersion: z
          .int()
          .meta({
            description:
              '(Optional) The expected current version of the job execution. Each time you update the job execution, its version is incremented. If the version of the job execution stored in Jobs does not match, the update is rejected with a VersionMismatch error, and an ErrorResponse that contains the current job execution status data is returned. (This makes it unnecessary to perform a separate DescribeJobExecution request in order to obtain the job execution status data.)',
          })
          .exactOptional(),
        statusDetails: z
          .record(z.string(), DetailsValueSchema)
          .meta({
            description:
              'A collection of name/value pairs that describe the status of the job execution. If not specified, the statusDetails are unchanged. You can specify at most 10 name/value pairs.',
          })
          .exactOptional(),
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
      z.object({
        authorizerName: z
          .string()
          .regex(/[\w=,@-]+/)
          .min(1)
          .max(128)
          .meta({ description: 'The authorizer name.' }),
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
    .input(z.object({ confirmationToken: z.string().min(1).max(2048) }))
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
      z.object({
        checkName: z
          .string()
          .meta({
            description:
              'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
          }),
        resourceIdentifier: z
          .object({
            deviceCertificateId: z
              .intersection(
                CertificateIdSchema,
                z
                  .any()
                  .meta({ description: 'The ID of the certificate attached to the resource.' }),
              )
              .exactOptional(),
            caCertificateId: z
              .intersection(
                CertificateIdSchema,
                z
                  .any()
                  .meta({
                    description: 'The ID of the CA certificate used to authorize the certificate.',
                  }),
              )
              .exactOptional(),
            cognitoIdentityPoolId: z
              .intersection(
                CognitoIdentityPoolIdSchema,
                z.any().meta({ description: 'The ID of the Amazon Cognito identity pool.' }),
              )
              .exactOptional(),
            clientId: z
              .intersection(ClientIdSchema, z.any().meta({ description: 'The client ID.' }))
              .exactOptional(),
            policyVersionIdentifier: z
              .intersection(
                PolicyVersionIdentifierSchema,
                z
                  .any()
                  .meta({ description: 'The version of the policy associated with the resource.' }),
              )
              .exactOptional(),
            account: z
              .intersection(
                AwsAccountIdSchema,
                z.any().meta({ description: 'The account with which the resource is associated.' }),
              )
              .exactOptional(),
            iamRoleArn: z
              .intersection(
                RoleArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the IAM role that has overly permissive actions.',
                  }),
              )
              .exactOptional(),
            roleAliasArn: z
              .intersection(
                RoleAliasArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the role alias that has overly permissive actions.',
                  }),
              )
              .exactOptional(),
            issuerCertificateIdentifier: z
              .intersection(
                IssuerCertificateIdentifierSchema,
                z.any().meta({ description: 'The issuer certificate identifier.' }),
              )
              .exactOptional(),
            deviceCertificateArn: z
              .intersection(
                CertificateArnSchema,
                z.any().meta({ description: 'The ARN of the identified device certificate.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information that identifies the noncompliant resource.' }),
        expirationDate: z.iso
          .datetime({ offset: true })
          .meta({
            description: ' The epoch timestamp in seconds at which this suppression expires. ',
          })
          .exactOptional(),
        suppressIndefinitely: z
          .boolean()
          .meta({
            description: ' Indicates whether a suppression should exist indefinitely or not. ',
          })
          .exactOptional(),
        description: z
          .string()
          .regex(/[\p{Graph}\x20]*/u)
          .max(1000)
          .meta({ description: ' The description of the audit suppression. ' })
          .exactOptional(),
        clientRequestToken: z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              ' Each audit supression must have a unique client request token. If you try to create a new audit suppression with the same token as one that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request.',
          }),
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
      z.object({
        authorizerName: z
          .string()
          .regex(/[\w=,@-]+/)
          .min(1)
          .max(128),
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
      z.object({
        authorizerName: z
          .string()
          .regex(/[\w=,@-]+/)
          .min(1)
          .max(128),
        authorizerFunctionArn: z
          .string()
          .regex(/[\s\S]*/)
          .max(2048)
          .meta({ description: "The ARN of the authorizer's Lambda function." }),
        tokenKeyName: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128)
          .meta({
            description:
              'The name of the token key used to extract the token from the HTTP headers.',
          })
          .exactOptional(),
        tokenSigningPublicKeys: z
          .record(z.string(), KeyValueSchema)
          .meta({
            description:
              'The public keys used to verify the digital signature returned by your custom authentication service.',
          })
          .exactOptional(),
        status: z
          .enum(['ACTIVE', 'INACTIVE'])
          .meta({ description: 'The status of the create authorizer request.' })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .meta({
            description:
              '<p>Metadata which can be used to manage the custom authorizer.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
          })
          .exactOptional(),
        signingDisabled: z
          .boolean()
          .meta({
            description:
              'Specifies whether IoT validates the token signature in an authorization request.',
          })
          .exactOptional(),
        enableCachingForHttp: z
          .boolean()
          .meta({
            description:
              '<p>When <code>true</code>, the result from the authorizer’s Lambda function is cached for clients that use persistent HTTP connections. The results are cached for the time specified by the Lambda function in <code>refreshAfterInSeconds</code>. This value does not affect authorization of clients that use MQTT connections.</p> <p>The default value is <code>false</code>.</p>',
          })
          .exactOptional(),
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
      z.object({
        authorizerName: z
          .string()
          .regex(/[\w=,@-]+/)
          .min(1)
          .max(128),
        authorizerFunctionArn: z
          .string()
          .regex(/[\s\S]*/)
          .max(2048)
          .meta({ description: "The ARN of the authorizer's Lambda function." })
          .exactOptional(),
        tokenKeyName: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128)
          .meta({ description: 'The key used to extract the token from the HTTP headers. ' })
          .exactOptional(),
        tokenSigningPublicKeys: z
          .record(z.string(), KeyValueSchema)
          .meta({ description: 'The public keys used to verify the token signature.' })
          .exactOptional(),
        status: z
          .enum(['ACTIVE', 'INACTIVE'])
          .meta({ description: 'The status of the update authorizer request.' })
          .exactOptional(),
        enableCachingForHttp: z
          .boolean()
          .meta({
            description:
              'When <code>true</code>, the result from the authorizer’s Lambda function is cached for the time specified in <code>refreshAfterInSeconds</code>. The cached result is used while the device reuses the same HTTP connection.',
          })
          .exactOptional(),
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
      z.object({
        authorizerName: z
          .string()
          .regex(/[\w=,@-]+/)
          .min(1)
          .max(128),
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
      z.object({
        billingGroupName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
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
      z.object({
        billingGroupName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        billingGroupProperties: z
          .object({
            billingGroupDescription: z
              .intersection(
                BillingGroupDescriptionSchema,
                z.any().meta({ description: 'The description of the billing group.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The properties of a billing group.' })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .meta({ description: 'Metadata which can be used to manage the billing group.' })
          .exactOptional(),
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
      z.object({
        billingGroupName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        expectedVersion: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        billingGroupName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        billingGroupProperties: z
          .object({
            billingGroupDescription: z
              .intersection(
                BillingGroupDescriptionSchema,
                z.any().meta({ description: 'The description of the billing group.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The properties of a billing group.' }),
        expectedVersion: z
          .int()
          .meta({
            description:
              'The expected version of the billing group. If the version of the billing group does not match the expected version specified in the request, the <code>UpdateBillingGroup</code> request is rejected with a <code>VersionConflictException</code>.',
          })
          .exactOptional(),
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
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        marker: z
          .string()
          .regex(/[A-Za-z0-9+\/]+={0,2}/)
          .max(1024)
          .exactOptional(),
        isAscendingOrder: z.stringbool().exactOptional(),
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
      z.object({
        setAsActive: z.stringbool().exactOptional(),
        certificateSigningRequest: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(4096)
          .meta({ description: 'The certificate signing request (CSR).' }),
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
      z.object({
        metricName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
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
      z.object({
        metricName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        displayName: z
          .string()
          .regex(/[\p{Graph}\x20]*/u)
          .max(128)
          .meta({
            description:
              " The friendly name in the console for the custom metric. This name doesn't have to be unique. Don't use this name as the metric identifier in the device metric report. You can update the friendly name after you define it.",
          })
          .exactOptional(),
        metricType: z
          .enum(['string-list', 'ip-address-list', 'number-list', 'number'])
          .meta({
            description:
              '<p> The type of the custom metric. </p> <important> <p>The type <code>number</code> only takes a single metric value as an input, but when you submit the metrics value in the DeviceMetrics report, you must pass it as an array with a single value.</p> </important>',
          }),
        tags: z
          .array(TagSchema)
          .meta({ description: ' Metadata that can be used to manage the custom metric. ' })
          .exactOptional(),
        clientRequestToken: z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Each custom metric must have a unique client request token. If you try to create a new custom metric that already exists with a different token, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request. ',
          }),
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
      z.object({
        metricName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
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
      z.object({
        metricName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        displayName: z
          .string()
          .regex(/[\p{Graph}\x20]*/u)
          .max(128)
          .meta({
            description:
              " Field represents a friendly name in the console for the custom metric, it doesn't have to be unique. Don't use this name as the metric identifier in the device metric report. Can be updated. ",
          }),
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
      z.object({
        name: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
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
      z.object({
        name: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        type: z
          .literal('TOPIC_FILTER')
          .meta({
            description:
              'Specifies the type of dimension. Supported types: <code>TOPIC_FILTER.</code> ',
          }),
        stringValues: z
          .array(DimensionStringValueSchema)
          .min(1)
          .max(100)
          .meta({
            description:
              'Specifies the value or list of values for the dimension. For <code>TOPIC_FILTER</code> dimensions, this is a pattern used to match the MQTT topic (for example, "admin/#").',
          }),
        tags: z
          .array(TagSchema)
          .meta({ description: 'Metadata that can be used to manage the dimension.' })
          .exactOptional(),
        clientRequestToken: z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Each dimension must have a unique client request token. If you try to create a new dimension with the same token as a dimension that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request.',
          }),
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
      z.object({
        name: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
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
      z.object({
        name: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        stringValues: z
          .array(DimensionStringValueSchema)
          .min(1)
          .max(100)
          .meta({
            description:
              'Specifies the value or list of values for the dimension. For <code>TOPIC_FILTER</code> dimensions, this is a pattern used to match the MQTT topic (for example, "admin/#").',
          }),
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
      z.object({
        domainConfigurationName: z
          .string()
          .regex(/[\w.:-]+/)
          .min(1)
          .max(128),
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
      z.object({
        domainConfigurationName: z
          .string()
          .regex(/[\w.-]+/)
          .min(1)
          .max(128),
        domainName: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(253)
          .meta({ description: 'The name of the domain.' })
          .exactOptional(),
        serverCertificateArns: z
          .array(AcmCertificateArnSchema)
          .min(0)
          .max(1)
          .meta({
            description:
              'The ARNs of the certificates that IoT passes to the device during the TLS handshake. Currently you can specify only one certificate ARN. This value is not required for Amazon Web Services-managed domains.',
          })
          .exactOptional(),
        validationCertificateArn: z
          .string()
          .regex(
            /arn:aws(-cn|-us-gov|-iso-b|-iso)?:acm:[a-z]{2}-(gov-|iso-|isob-)?[a-z]{4,9}-\d{1}:\d{12}:certificate\/[a-zA-Z0-9\/-]+/,
          )
          .min(1)
          .max(2048)
          .meta({
            description:
              'The certificate used to validate the server certificate and prove domain name ownership. This certificate must be signed by a public certificate authority. This value is not required for Amazon Web Services-managed domains.',
          })
          .exactOptional(),
        authorizerConfig: z
          .object({
            defaultAuthorizerName: z
              .intersection(
                AuthorizerNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the authorization service for a domain configuration.',
                  }),
              )
              .exactOptional(),
            allowAuthorizerOverride: z
              .intersection(
                AllowAuthorizerOverrideSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A Boolean that specifies whether the domain configuration's authorization service can be overridden.",
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'An object that specifies the authorization service for a domain.' })
          .exactOptional(),
        serviceType: z
          .enum(['DATA', 'CREDENTIAL_PROVIDER', 'JOBS'])
          .meta({
            description:
              '<p>The type of service delivered by the endpoint.</p> <note> <p>Amazon Web Services IoT Core currently supports only the <code>DATA</code> service type.</p> </note>',
          })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .meta({
            description:
              '<p>Metadata which can be used to manage the domain configuration.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
          })
          .exactOptional(),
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
      z.object({
        domainConfigurationName: z
          .string()
          .regex(/[\w.:-]+/)
          .min(1)
          .max(128),
        authorizerConfig: z
          .object({
            defaultAuthorizerName: z
              .intersection(
                AuthorizerNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the authorization service for a domain configuration.',
                  }),
              )
              .exactOptional(),
            allowAuthorizerOverride: z
              .intersection(
                AllowAuthorizerOverrideSchema,
                z
                  .any()
                  .meta({
                    description:
                      "A Boolean that specifies whether the domain configuration's authorization service can be overridden.",
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'An object that specifies the authorization service for a domain.' })
          .exactOptional(),
        domainConfigurationStatus: z
          .enum(['ENABLED', 'DISABLED'])
          .meta({ description: 'The status to which the domain configuration should be updated.' })
          .exactOptional(),
        removeAuthorizerConfig: z
          .boolean()
          .meta({ description: 'Removes the authorization configuration from a domain.' })
          .exactOptional(),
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
      z.object({
        domainConfigurationName: z
          .string()
          .regex(/[\w.-]+/)
          .min(1)
          .max(128),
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
      z.object({
        thingGroupName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        thingGroupProperties: z
          .object({
            thingGroupDescription: z
              .intersection(
                ThingGroupDescriptionSchema,
                z.any().meta({ description: 'The thing group description.' }),
              )
              .exactOptional(),
            attributePayload: z
              .intersection(
                AttributePayloadSchema,
                z.any().meta({ description: 'The thing group attributes in JSON format.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Thing group properties.' })
          .exactOptional(),
        indexName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({
            description:
              '<p>The dynamic thing group index name.</p> <note> <p>Currently one index is supported: <code>AWS_Things</code>.</p> </note>',
          })
          .exactOptional(),
        queryString: z
          .string()
          .min(1)
          .meta({
            description:
              '<p>The dynamic thing group search query string.</p> <p>See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/query-syntax.html">Query Syntax</a> for information about query string syntax.</p>',
          }),
        queryVersion: z
          .string()
          .meta({
            description:
              '<p>The dynamic thing group query version.</p> <note> <p>Currently one query version is supported: "2017-09-30". If not specified, the query version defaults to this value.</p> </note>',
          })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .meta({ description: 'Metadata which can be used to manage the dynamic thing group.' })
          .exactOptional(),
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
      z.object({
        thingGroupName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        expectedVersion: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        thingGroupName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        thingGroupProperties: z
          .object({
            thingGroupDescription: z
              .intersection(
                ThingGroupDescriptionSchema,
                z.any().meta({ description: 'The thing group description.' }),
              )
              .exactOptional(),
            attributePayload: z
              .intersection(
                AttributePayloadSchema,
                z.any().meta({ description: 'The thing group attributes in JSON format.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Thing group properties.' }),
        expectedVersion: z
          .int()
          .meta({ description: 'The expected version of the dynamic thing group to update.' })
          .exactOptional(),
        indexName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({
            description:
              '<p>The dynamic thing group index to update.</p> <note> <p>Currently one index is supported: <code>AWS_Things</code>.</p> </note>',
          })
          .exactOptional(),
        queryString: z
          .string()
          .min(1)
          .meta({ description: 'The dynamic thing group search query string to update.' })
          .exactOptional(),
        queryVersion: z
          .string()
          .meta({
            description:
              '<p>The dynamic thing group query version to update.</p> <note> <p>Currently one query version is supported: "2017-09-30". If not specified, the query version defaults to this value.</p> </note>',
          })
          .exactOptional(),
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
      z.object({
        metricName: z
          .string()
          .regex(/[a-zA-Z0-9_\-\.]+/)
          .min(1)
          .max(128),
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
      z.object({
        metricName: z
          .string()
          .regex(/[a-zA-Z0-9_\-\.]+/)
          .min(1)
          .max(128),
        queryString: z.string().min(1).meta({ description: 'The search query string.' }),
        aggregationType: z
          .object({
            name: z
              .intersection(
                AggregationTypeNameSchema,
                z.any().meta({ description: 'The name of the aggregation type.' }),
              )
              .exactOptional(),
            values: z
              .intersection(
                AggregationTypeValuesSchema,
                z.any().meta({ description: 'A list of the values of aggregation types.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The type of aggregation queries.' }),
        period: z
          .int()
          .min(60)
          .max(86400)
          .meta({
            description:
              'The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be multiple of 60.',
          }),
        aggregationField: z.string().min(1).meta({ description: 'The field to aggregate.' }),
        description: z
          .string()
          .regex(/[\p{Graph}\x20]*/u)
          .max(1024)
          .meta({ description: 'The fleet metric description.' })
          .exactOptional(),
        queryVersion: z.string().meta({ description: 'The query version.' }).exactOptional(),
        indexName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the index to search.' })
          .exactOptional(),
        unit: z
          .enum([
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
          ])
          .meta({
            description:
              'Used to support unit transformation such as milliseconds to seconds. The unit must be supported by <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW metric</a>. Default to null.',
          })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .meta({ description: 'Metadata, which can be used to manage the fleet metric.' })
          .exactOptional(),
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
      z.object({
        metricName: z
          .string()
          .regex(/[a-zA-Z0-9_\-\.]+/)
          .min(1)
          .max(128),
        expectedVersion: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        metricName: z
          .string()
          .regex(/[a-zA-Z0-9_\-\.]+/)
          .min(1)
          .max(128),
        queryString: z
          .string()
          .min(1)
          .meta({ description: 'The search query string.' })
          .exactOptional(),
        aggregationType: z
          .object({
            name: z
              .intersection(
                AggregationTypeNameSchema,
                z.any().meta({ description: 'The name of the aggregation type.' }),
              )
              .exactOptional(),
            values: z
              .intersection(
                AggregationTypeValuesSchema,
                z.any().meta({ description: 'A list of the values of aggregation types.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The type of aggregation queries.' })
          .exactOptional(),
        period: z
          .int()
          .min(60)
          .max(86400)
          .meta({
            description:
              'The time in seconds between fleet metric emissions. Range [60(1 min), 86400(1 day)] and must be multiple of 60.',
          })
          .exactOptional(),
        aggregationField: z
          .string()
          .min(1)
          .meta({ description: 'The field to aggregate.' })
          .exactOptional(),
        description: z
          .string()
          .regex(/[\p{Graph}\x20]*/u)
          .max(1024)
          .meta({ description: 'The description of the fleet metric.' })
          .exactOptional(),
        queryVersion: z.string().meta({ description: 'The version of the query.' }).exactOptional(),
        indexName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the index to search.' }),
        unit: z
          .enum([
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
          ])
          .meta({
            description:
              'Used to support unit transformation such as milliseconds to seconds. The unit must be supported by <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html">CW metric</a>.',
          })
          .exactOptional(),
        expectedVersion: z
          .int()
          .meta({ description: 'The expected version of the fleet metric record in the registry.' })
          .exactOptional(),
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
      z.object({
        jobId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(64),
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
      z.object({
        jobId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(64),
        targets: z
          .array(TargetArnSchema)
          .min(1)
          .meta({
            description: 'A list of things and thing groups to which the job should be sent.',
          }),
        documentSource: z
          .string()
          .min(1)
          .max(1350)
          .meta({
            description:
              "<p>An S3 link to the job document. Required if you don't specify a value for <code>document</code>.</p> <note> <p>If the job document resides in an S3 bucket, you must use a placeholder link when specifying the document.</p> <p>The placeholder link is of the following form:</p> <p> <code>${aws:iot:s3-presigned-url:https://s3.amazonaws.com/<i>bucket</i>/<i>key</i>}</code> </p> <p>where <i>bucket</i> is your bucket name and <i>key</i> is the object in the bucket to which you are linking.</p> </note>",
          })
          .exactOptional(),
        document: z
          .string()
          .max(32768)
          .meta({
            description:
              "The job document. Required if you don't specify a value for <code>documentSource</code>.",
          })
          .exactOptional(),
        description: z
          .string()
          .regex(/[^\p{C}]+/u)
          .max(2028)
          .meta({ description: 'A short text description of the job.' })
          .exactOptional(),
        presignedUrlConfig: z
          .object({
            roleArn: z
              .intersection(
                RoleArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The ARN of an IAM role that grants grants permission to download files from the S3 bucket where the job data/updates are stored. The role must also grant permission for IoT to download the files.</p> <important> <p>For information about addressing the confused deputy problem, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/cross-service-confused-deputy-prevention.html">cross-service confused deputy prevention</a> in the <i>Amazon Web Services IoT Core developer guide</i>.</p> </important>',
                  }),
              )
              .exactOptional(),
            expiresInSec: z
              .intersection(
                ExpiresInSecSchema,
                z
                  .any()
                  .meta({
                    description:
                      'How long (in seconds) pre-signed URLs are valid. Valid values are 60 - 3600, the default value is 3600 seconds. Pre-signed URLs are generated when Jobs receives an MQTT request for the job document.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configuration for pre-signed S3 URLs.' })
          .exactOptional(),
        targetSelection: z
          .enum(['CONTINUOUS', 'SNAPSHOT'])
          .meta({
            description:
              '<p>Specifies whether the job will continue to run (CONTINUOUS), or will be complete after all those things specified as targets have completed the job (SNAPSHOT). If continuous, the job may also be run on a thing when a change is detected in a target. For example, a job will run on a thing when the thing is added to a target group, even after the job was completed by all things originally in the group.</p> <note> <p>We recommend that you use continuous jobs instead of snapshot jobs for dynamic thing group targets. By using continuous jobs, devices that join the group receive the job execution even after the job has been created.</p> </note>',
          })
          .exactOptional(),
        jobExecutionsRolloutConfig: z
          .object({
            maximumPerMinute: z
              .intersection(
                MaxJobExecutionsPerMinSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The maximum number of things that will be notified of a pending job, per minute. This parameter allows you to create a staged rollout.',
                  }),
              )
              .exactOptional(),
            exponentialRate: z
              .intersection(
                ExponentialRolloutRateSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The rate of increase for a job rollout. This parameter allows you to define an exponential rate for a job rollout.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Allows you to create a staged rollout of a job.' })
          .exactOptional(),
        abortConfig: z
          .object({
            criteriaList: z
              .intersection(
                AbortCriteriaListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The list of criteria that determine when and how to abort the job.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'The criteria that determine when and how a job abort takes place.',
          })
          .exactOptional(),
        timeoutConfig: z
          .object({
            inProgressTimeoutInMinutes: z
              .intersection(
                InProgressTimeoutInMinutesSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Specifies the amount of time, in minutes, this device has to finish execution of this job. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The in progress timer can't be updated and will apply to all job executions for the job. Whenever a job execution remains in the IN_PROGRESS status for longer than this interval, the job execution will fail and switch to the terminal <code>TIMED_OUT</code> status.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
          })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .meta({ description: 'Metadata which can be used to manage the job.' })
          .exactOptional(),
        namespaceId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .meta({
            description:
              '<p>The namespace used to indicate that a job is a customer-managed job.</p> <p>When you specify a value for this parameter, Amazon Web Services IoT Core sends jobs notifications to MQTT topics that contain the value in the following format.</p> <p> <code>$aws/things/<i>THING_NAME</i>/jobs/<i>JOB_ID</i>/notify-namespace-<i>NAMESPACE_ID</i>/</code> </p> <note> <p>The <code>namespaceId</code> feature is in public preview.</p> </note>',
          })
          .exactOptional(),
        jobTemplateArn: z
          .string()
          .regex(/^arn:[!-~]+$/)
          .min(1)
          .max(1600)
          .meta({ description: 'The ARN of the job template used to create the job.' })
          .exactOptional(),
        jobExecutionsRetryConfig: z
          .object({
            criteriaList: z
              .intersection(
                RetryCriteriaListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The list of criteria that determines how many retries are allowed for each failure type for a job.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The configuration that determines how many retries are allowed for each failure type for a job.',
          })
          .exactOptional(),
        documentParameters: z
          .record(z.string(), ParameterValueSchema)
          .meta({
            description:
              "<p>Parameters of an Amazon Web Services managed template that you can specify to create the job document.</p> <note> <p> <code>documentParameters</code> can only be used when creating jobs from Amazon Web Services managed templates. This parameter can't be used with custom job templates or to create jobs from them.</p> </note>",
          })
          .exactOptional(),
        schedulingConfig: z
          .object({
            startTime: z
              .intersection(
                StringDateTimeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The time a job will begin rollout of the job document to all devices in the target group for a job. The <code>startTime</code> can be scheduled up to a year in advance and must be scheduled a minimum of thirty minutes from the current time. The date and time format for the <code>startTime</code> is YYYY-MM-DD for the date and HH:MM for the time.',
                  }),
              )
              .exactOptional(),
            endTime: z
              .intersection(
                StringDateTimeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The time a job will stop rollout of the job document to all devices in the target group for a job. The <code>endTime</code> must take place no later than two years from the current time and be scheduled a minimum of thirty minutes from the current time. The minimum duration between <code>startTime</code> and <code>endTime</code> is thirty minutes. The maximum duration between <code>startTime</code> and <code>endTime</code> is two years. The date and time format for the <code>endTime</code> is YYYY-MM-DD for the date and HH:MM for the time.',
                  }),
              )
              .exactOptional(),
            endBehavior: z
              .intersection(
                JobEndBehaviorSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the end behavior for all job executions after a job reaches the selected <code>endTime</code>. If <code>endTime</code> is not selected when creating the job, then <code>endBehavior</code> does not apply.',
                  }),
              )
              .exactOptional(),
            maintenanceWindows: z
              .intersection(
                MaintenanceWindowsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An optional configuration within the <code>SchedulingConfig</code> to setup a recurring maintenance window with a predetermined start time and duration for the rollout of a job document to all devices in a target group for a job.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the date and time that a job will begin the rollout of the job document to all devices in the target group. Additionally, you can specify the end behavior for each job execution when it reaches the scheduled end time.',
          })
          .exactOptional(),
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
      z.object({
        jobId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(64),
        force: z.stringbool().exactOptional(),
        namespaceId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .exactOptional(),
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
      z.object({
        jobId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(64),
        namespaceId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .exactOptional(),
        description: z
          .string()
          .regex(/[^\p{C}]+/u)
          .max(2028)
          .meta({ description: 'A short text description of the job.' })
          .exactOptional(),
        presignedUrlConfig: z
          .object({
            roleArn: z
              .intersection(
                RoleArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The ARN of an IAM role that grants grants permission to download files from the S3 bucket where the job data/updates are stored. The role must also grant permission for IoT to download the files.</p> <important> <p>For information about addressing the confused deputy problem, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/cross-service-confused-deputy-prevention.html">cross-service confused deputy prevention</a> in the <i>Amazon Web Services IoT Core developer guide</i>.</p> </important>',
                  }),
              )
              .exactOptional(),
            expiresInSec: z
              .intersection(
                ExpiresInSecSchema,
                z
                  .any()
                  .meta({
                    description:
                      'How long (in seconds) pre-signed URLs are valid. Valid values are 60 - 3600, the default value is 3600 seconds. Pre-signed URLs are generated when Jobs receives an MQTT request for the job document.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configuration for pre-signed S3 URLs.' })
          .exactOptional(),
        jobExecutionsRolloutConfig: z
          .object({
            maximumPerMinute: z
              .intersection(
                MaxJobExecutionsPerMinSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The maximum number of things that will be notified of a pending job, per minute. This parameter allows you to create a staged rollout.',
                  }),
              )
              .exactOptional(),
            exponentialRate: z
              .intersection(
                ExponentialRolloutRateSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The rate of increase for a job rollout. This parameter allows you to define an exponential rate for a job rollout.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Allows you to create a staged rollout of a job.' })
          .exactOptional(),
        abortConfig: z
          .object({
            criteriaList: z
              .intersection(
                AbortCriteriaListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The list of criteria that determine when and how to abort the job.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'The criteria that determine when and how a job abort takes place.',
          })
          .exactOptional(),
        timeoutConfig: z
          .object({
            inProgressTimeoutInMinutes: z
              .intersection(
                InProgressTimeoutInMinutesSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Specifies the amount of time, in minutes, this device has to finish execution of this job. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The in progress timer can't be updated and will apply to all job executions for the job. Whenever a job execution remains in the IN_PROGRESS status for longer than this interval, the job execution will fail and switch to the terminal <code>TIMED_OUT</code> status.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
          })
          .exactOptional(),
        jobExecutionsRetryConfig: z
          .object({
            criteriaList: z
              .intersection(
                RetryCriteriaListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The list of criteria that determines how many retries are allowed for each failure type for a job.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The configuration that determines how many retries are allowed for each failure type for a job.',
          })
          .exactOptional(),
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
      z.object({
        jobTemplateId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(64),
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
      z.object({
        jobTemplateId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(64),
        jobArn: z
          .string()
          .meta({ description: 'The ARN of the job to use as the basis for the job template.' })
          .exactOptional(),
        documentSource: z
          .string()
          .min(1)
          .max(1350)
          .meta({
            description:
              "<p>An S3 link to the job document to use in the template. Required if you don't specify a value for <code>document</code>.</p> <note> <p>If the job document resides in an S3 bucket, you must use a placeholder link when specifying the document.</p> <p>The placeholder link is of the following form:</p> <p> <code>${aws:iot:s3-presigned-url:https://s3.amazonaws.com/<i>bucket</i>/<i>key</i>}</code> </p> <p>where <i>bucket</i> is your bucket name and <i>key</i> is the object in the bucket to which you are linking.</p> </note>",
          })
          .exactOptional(),
        document: z
          .string()
          .max(32768)
          .meta({
            description:
              "The job document. Required if you don't specify a value for <code>documentSource</code>.",
          })
          .exactOptional(),
        description: z
          .string()
          .regex(/[^\p{C}]+/u)
          .max(2028)
          .meta({ description: 'A description of the job document.' }),
        presignedUrlConfig: z
          .object({
            roleArn: z
              .intersection(
                RoleArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The ARN of an IAM role that grants grants permission to download files from the S3 bucket where the job data/updates are stored. The role must also grant permission for IoT to download the files.</p> <important> <p>For information about addressing the confused deputy problem, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/cross-service-confused-deputy-prevention.html">cross-service confused deputy prevention</a> in the <i>Amazon Web Services IoT Core developer guide</i>.</p> </important>',
                  }),
              )
              .exactOptional(),
            expiresInSec: z
              .intersection(
                ExpiresInSecSchema,
                z
                  .any()
                  .meta({
                    description:
                      'How long (in seconds) pre-signed URLs are valid. Valid values are 60 - 3600, the default value is 3600 seconds. Pre-signed URLs are generated when Jobs receives an MQTT request for the job document.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configuration for pre-signed S3 URLs.' })
          .exactOptional(),
        jobExecutionsRolloutConfig: z
          .object({
            maximumPerMinute: z
              .intersection(
                MaxJobExecutionsPerMinSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The maximum number of things that will be notified of a pending job, per minute. This parameter allows you to create a staged rollout.',
                  }),
              )
              .exactOptional(),
            exponentialRate: z
              .intersection(
                ExponentialRolloutRateSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The rate of increase for a job rollout. This parameter allows you to define an exponential rate for a job rollout.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Allows you to create a staged rollout of a job.' })
          .exactOptional(),
        abortConfig: z
          .object({
            criteriaList: z
              .intersection(
                AbortCriteriaListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The list of criteria that determine when and how to abort the job.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'The criteria that determine when and how a job abort takes place.',
          })
          .exactOptional(),
        timeoutConfig: z
          .object({
            inProgressTimeoutInMinutes: z
              .intersection(
                InProgressTimeoutInMinutesSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Specifies the amount of time, in minutes, this device has to finish execution of this job. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The in progress timer can't be updated and will apply to all job executions for the job. Whenever a job execution remains in the IN_PROGRESS status for longer than this interval, the job execution will fail and switch to the terminal <code>TIMED_OUT</code> status.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
          })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .meta({ description: 'Metadata that can be used to manage the job template.' })
          .exactOptional(),
        jobExecutionsRetryConfig: z
          .object({
            criteriaList: z
              .intersection(
                RetryCriteriaListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The list of criteria that determines how many retries are allowed for each failure type for a job.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The configuration that determines how many retries are allowed for each failure type for a job.',
          })
          .exactOptional(),
        maintenanceWindows: z
          .array(MaintenanceWindowSchema)
          .meta({
            description:
              'Allows you to configure an optional maintenance window for the rollout of a job document to all devices in the target group for a job.',
          })
          .exactOptional(),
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
      z.object({
        jobTemplateId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(64),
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
    .input(z.object({ setAsActive: z.stringbool().exactOptional() }))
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
      z.object({
        actionName: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .max(128),
      }),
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
      z.object({
        actionName: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .max(128),
        roleArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description: 'The ARN of the IAM role that is used to apply the mitigation action.',
          }),
        actionParams: z
          .object({
            updateDeviceCertificateParams: z
              .intersection(
                UpdateDeviceCertificateParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that changes the state of the device certificate to inactive.',
                  }),
              )
              .exactOptional(),
            updateCACertificateParams: z
              .intersection(
                UpdateCACertificateParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that changes the state of the CA certificate to inactive.',
                  }),
              )
              .exactOptional(),
            addThingsToThingGroupParams: z
              .intersection(
                AddThingsToThingGroupParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that moves devices associated with a certificate to one or more specified thing groups, typically for quarantine.',
                  }),
              )
              .exactOptional(),
            replaceDefaultPolicyVersionParams: z
              .intersection(
                ReplaceDefaultPolicyVersionParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that adds a blank policy to restrict permissions.',
                  }),
              )
              .exactOptional(),
            enableIoTLoggingParams: z
              .intersection(
                EnableIoTLoggingParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that enables Amazon Web Services IoT Core logging at a specified level of detail.',
                  }),
              )
              .exactOptional(),
            publishFindingToSnsParams: z
              .intersection(
                PublishFindingToSnsParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that publishes findings to Amazon Simple Notification Service (Amazon SNS. You can implement your own custom actions in response to the Amazon SNS messages.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The set of parameters for this mitigation action. You can specify only one type of parameter (in other words, you can apply only one action for each defined mitigation action).',
          }),
        tags: z
          .array(TagSchema)
          .meta({ description: 'Metadata that can be used to manage the mitigation action.' })
          .exactOptional(),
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
      z.object({
        actionName: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .max(128),
      }),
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
      z.object({
        actionName: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .max(128),
        roleArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description: 'The ARN of the IAM role that is used to apply the mitigation action.',
          })
          .exactOptional(),
        actionParams: z
          .object({
            updateDeviceCertificateParams: z
              .intersection(
                UpdateDeviceCertificateParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that changes the state of the device certificate to inactive.',
                  }),
              )
              .exactOptional(),
            updateCACertificateParams: z
              .intersection(
                UpdateCACertificateParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that changes the state of the CA certificate to inactive.',
                  }),
              )
              .exactOptional(),
            addThingsToThingGroupParams: z
              .intersection(
                AddThingsToThingGroupParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that moves devices associated with a certificate to one or more specified thing groups, typically for quarantine.',
                  }),
              )
              .exactOptional(),
            replaceDefaultPolicyVersionParams: z
              .intersection(
                ReplaceDefaultPolicyVersionParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that adds a blank policy to restrict permissions.',
                  }),
              )
              .exactOptional(),
            enableIoTLoggingParams: z
              .intersection(
                EnableIoTLoggingParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that enables Amazon Web Services IoT Core logging at a specified level of detail.',
                  }),
              )
              .exactOptional(),
            publishFindingToSnsParams: z
              .intersection(
                PublishFindingToSnsParamsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Parameters to define a mitigation action that publishes findings to Amazon Simple Notification Service (Amazon SNS. You can implement your own custom actions in response to the Amazon SNS messages.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The set of parameters for this mitigation action. You can specify only one type of parameter (in other words, you can apply only one action for each defined mitigation action).',
          })
          .exactOptional(),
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
      z.object({
        otaUpdateId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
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
      z.object({
        otaUpdateId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
        description: z
          .string()
          .regex(/[^\p{C}]+/u)
          .max(2028)
          .meta({ description: 'The description of the OTA update.' })
          .exactOptional(),
        targets: z
          .array(TargetSchema)
          .min(1)
          .meta({ description: 'The devices targeted to receive OTA updates.' }),
        protocols: z
          .array(ProtocolSchema)
          .min(1)
          .max(2)
          .meta({
            description:
              'The protocol used to transfer the OTA update image. Valid values are [HTTP], [MQTT], [HTTP, MQTT]. When both HTTP and MQTT are specified, the target device can choose the protocol.',
          })
          .exactOptional(),
        targetSelection: z
          .enum(['CONTINUOUS', 'SNAPSHOT'])
          .meta({
            description:
              'Specifies whether the update will continue to run (CONTINUOUS), or will be complete after all the things specified as targets have completed the update (SNAPSHOT). If continuous, the update may also be run on a thing when a change is detected in a target. For example, an update will run on a thing when the thing is added to a target group, even after the update was completed by all things originally in the group. Valid values: CONTINUOUS | SNAPSHOT.',
          })
          .exactOptional(),
        awsJobExecutionsRolloutConfig: z
          .object({
            maximumPerMinute: z
              .intersection(
                MaximumPerMinuteSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The maximum number of OTA update job executions started per minute.',
                  }),
              )
              .exactOptional(),
            exponentialRate: z
              .intersection(
                AwsJobExponentialRolloutRateSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The rate of increase for a job rollout. This parameter allows you to define an exponential rate increase for a job rollout.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configuration for the rollout of OTA updates.' })
          .exactOptional(),
        awsJobPresignedUrlConfig: z
          .object({
            expiresInSec: z
              .intersection(
                ExpiresInSecondsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'How long (in seconds) pre-signed URLs are valid. Valid values are 60 - 3600, the default value is 1800 seconds. Pre-signed URLs are generated when a request for the job document is received.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Configuration information for pre-signed URLs. Valid when <code>protocols</code> contains HTTP.',
          })
          .exactOptional(),
        awsJobAbortConfig: z
          .object({
            abortCriteriaList: z
              .intersection(
                AwsJobAbortCriteriaListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The list of criteria that determine when and how to abort the job.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'The criteria that determine when and how a job abort takes place.',
          })
          .exactOptional(),
        awsJobTimeoutConfig: z
          .object({
            inProgressTimeoutInMinutes: z
              .intersection(
                AwsJobTimeoutInProgressTimeoutInMinutesSchema,
                z
                  .any()
                  .meta({
                    description:
                      "Specifies the amount of time, in minutes, this device has to finish execution of this job. The timeout interval can be anywhere between 1 minute and 7 days (1 to 10080 minutes). The in progress timer can't be updated and will apply to all job executions for the job. Whenever a job execution remains in the IN_PROGRESS status for longer than this interval, the job execution will fail and switch to the terminal <code>TIMED_OUT</code> status.",
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the amount of time each device has to finish its execution of the job. A timer is started when the job execution status is set to <code>IN_PROGRESS</code>. If the job execution status is not set to another terminal state before the timer expires, it will be automatically set to <code>TIMED_OUT</code>.',
          })
          .exactOptional(),
        files: z
          .array(OTAUpdateFileSchema)
          .min(1)
          .meta({ description: 'The files to be streamed by the OTA update.' }),
        roleArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              'The IAM role that grants Amazon Web Services IoT Core access to the Amazon S3, IoT jobs and Amazon Web Services Code Signing resources to create an OTA update job.',
          }),
        additionalParameters: z
          .record(z.string(), ValueSchema)
          .meta({
            description: 'A list of additional OTA update parameters which are name-value pairs.',
          })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .meta({ description: 'Metadata which can be used to manage updates.' })
          .exactOptional(),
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
      z.object({
        otaUpdateId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
        deleteStream: z.stringbool().exactOptional(),
        forceDeleteAWSJob: z.stringbool().exactOptional(),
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
      z.object({
        policyName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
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
      z.object({
        policyName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
        policyDocument: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(404600)
          .meta({
            description:
              'The JSON document that describes the policy. <b>policyDocument</b> must have a minimum length of 1, with a maximum length of 2048, excluding whitespace.',
          }),
        tags: z
          .array(TagSchema)
          .meta({
            description:
              '<p>Metadata which can be used to manage the policy.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
          })
          .exactOptional(),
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
      z.object({
        policyName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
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
      z.object({
        policyName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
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
      z.object({
        policyName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
        setAsDefault: z.stringbool().exactOptional(),
        policyDocument: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(404600)
          .meta({
            description:
              'The JSON document that describes the policy. Minimum length of 1. Maximum length of 2048, excluding whitespace.',
          }),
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
      z.object({
        templateName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(36),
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
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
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
      z.object({
        templateName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(36)
          .meta({ description: 'The name of the provisioning template.' }),
        description: z
          .string()
          .regex(/[^\p{C}]*/u)
          .min(0)
          .max(500)
          .meta({ description: 'The description of the provisioning template.' })
          .exactOptional(),
        templateBody: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(10240)
          .meta({ description: 'The JSON formatted contents of the provisioning template.' }),
        enabled: z
          .boolean()
          .meta({ description: 'True to enable the provisioning template, otherwise false.' })
          .exactOptional(),
        provisioningRoleArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              'The role ARN for the role associated with the provisioning template. This IoT role grants permission to provision a device.',
          }),
        preProvisioningHook: z
          .object({
            payloadVersion: z
              .intersection(
                PayloadVersionSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The payload that was sent to the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
                  }),
              )
              .exactOptional(),
            targetArn: z
              .intersection(
                TargetArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The ARN of the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Structure that contains <code>payloadVersion</code> and <code>targetArn</code>.',
          })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .meta({
            description:
              '<p>Metadata which can be used to manage the provisioning template.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
          })
          .exactOptional(),
        type: z
          .enum(['FLEET_PROVISIONING', 'JITP'])
          .meta({
            description:
              'The type you define in a provisioning template. You can create a template with only one type. You can\'t change the template type after its creation. The default value is <code>FLEET_PROVISIONING</code>. For more information about provisioning template, see: <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning template</a>. ',
          })
          .exactOptional(),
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
      z.object({
        templateName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(36),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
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
      z.object({
        templateName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(36),
        setAsDefault: z.stringbool().exactOptional(),
        templateBody: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(10240)
          .meta({ description: 'The JSON formatted contents of the provisioning template.' }),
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
      z.object({
        roleAlias: z
          .string()
          .regex(/[\w=,@-]+/)
          .min(1)
          .max(128),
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
      z.object({
        roleAlias: z
          .string()
          .regex(/[\w=,@-]+/)
          .min(1)
          .max(128),
        roleArn: z.string().min(20).max(2048).meta({ description: 'The role ARN.' }),
        credentialDurationSeconds: z
          .int()
          .min(900)
          .max(43200)
          .meta({
            description:
              '<p>How long (in seconds) the credentials will be valid. The default value is 3,600 seconds.</p> <p>This value must be less than or equal to the maximum session duration of the IAM role that the role alias references.</p>',
          })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .meta({
            description:
              '<p>Metadata which can be used to manage the role alias.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
          })
          .exactOptional(),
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
      z.object({
        roleAlias: z
          .string()
          .regex(/[\w=,@-]+/)
          .min(1)
          .max(128),
        roleArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({ description: 'The role ARN.' })
          .exactOptional(),
        credentialDurationSeconds: z
          .int()
          .min(900)
          .max(43200)
          .meta({
            description:
              '<p>The number of seconds the credential will be valid.</p> <p>This value must be less than or equal to the maximum session duration of the IAM role that the role alias references.</p>',
          })
          .exactOptional(),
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
      z.object({
        roleAlias: z
          .string()
          .regex(/[\w=,@-]+/)
          .min(1)
          .max(128),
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
      z.object({
        scheduledAuditName: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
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
      z.object({
        scheduledAuditName: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
        frequency: z
          .enum(['DAILY', 'WEEKLY', 'BIWEEKLY', 'MONTHLY'])
          .meta({
            description:
              'How often the scheduled audit takes place, either <code>DAILY</code>, <code>WEEKLY</code>, <code>BIWEEKLY</code> or <code>MONTHLY</code>. The start time of each audit is determined by the system.',
          }),
        dayOfMonth: z
          .string()
          .regex(/^([1-9]|[12][0-9]|3[01])$|^LAST$/)
          .meta({
            description:
              'The day of the month on which the scheduled audit takes place. This can be "1" through "31" or "LAST". This field is required if the "frequency" parameter is set to <code>MONTHLY</code>. If days 29 to 31 are specified, and the month doesn\'t have that many days, the audit takes place on the <code>LAST</code> day of the month.',
          })
          .exactOptional(),
        dayOfWeek: z
          .enum(['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'])
          .meta({
            description:
              'The day of the week on which the scheduled audit takes place, either <code>SUN</code>, <code>MON</code>, <code>TUE</code>, <code>WED</code>, <code>THU</code>, <code>FRI</code>, or <code>SAT</code>. This field is required if the <code>frequency</code> parameter is set to <code>WEEKLY</code> or <code>BIWEEKLY</code>.',
          })
          .exactOptional(),
        targetCheckNames: z
          .array(AuditCheckNameSchema)
          .meta({
            description:
              'Which checks are performed during the scheduled audit. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
          }),
        tags: z
          .array(TagSchema)
          .meta({ description: 'Metadata that can be used to manage the scheduled audit.' })
          .exactOptional(),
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
      z.object({
        scheduledAuditName: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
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
      z.object({
        scheduledAuditName: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
        frequency: z
          .enum(['DAILY', 'WEEKLY', 'BIWEEKLY', 'MONTHLY'])
          .meta({
            description:
              'How often the scheduled audit takes place, either <code>DAILY</code>, <code>WEEKLY</code>, <code>BIWEEKLY</code>, or <code>MONTHLY</code>. The start time of each audit is determined by the system.',
          })
          .exactOptional(),
        dayOfMonth: z
          .string()
          .regex(/^([1-9]|[12][0-9]|3[01])$|^LAST$/)
          .meta({
            description:
              'The day of the month on which the scheduled audit takes place. This can be <code>1</code> through <code>31</code> or <code>LAST</code>. This field is required if the <code>frequency</code> parameter is set to <code>MONTHLY</code>. If days 29-31 are specified, and the month does not have that many days, the audit takes place on the "LAST" day of the month.',
          })
          .exactOptional(),
        dayOfWeek: z
          .enum(['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'])
          .meta({
            description:
              'The day of the week on which the scheduled audit takes place. This can be one of <code>SUN</code>, <code>MON</code>, <code>TUE</code>, <code>WED</code>, <code>THU</code>, <code>FRI</code>, or <code>SAT</code>. This field is required if the "frequency" parameter is set to <code>WEEKLY</code> or <code>BIWEEKLY</code>.',
          })
          .exactOptional(),
        targetCheckNames: z
          .array(AuditCheckNameSchema)
          .meta({
            description:
              'Which checks are performed during the scheduled audit. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
          })
          .exactOptional(),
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
      z.object({
        securityProfileName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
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
      z.object({
        securityProfileName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        securityProfileDescription: z
          .string()
          .regex(/[\p{Graph}\x20]*/u)
          .max(1000)
          .meta({ description: 'A description of the security profile.' })
          .exactOptional(),
        behaviors: z
          .array(BehaviorSchema)
          .max(100)
          .meta({
            description:
              'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
          })
          .exactOptional(),
        alertTargets: z
          .record(z.string(), AlertTargetSchema)
          .meta({
            description:
              'Specifies the destinations to which alerts are sent. (Alerts are always sent to the console.) Alerts are generated when a device (thing) violates a behavior.',
          })
          .exactOptional(),
        additionalMetricsToRetain: z
          .array(BehaviorMetricSchema)
          .meta({
            description:
              "<p> <i>Please use <a>CreateSecurityProfileRequest$additionalMetricsToRetainV2</a> instead.</i> </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.</p>",
          })
          .exactOptional(),
        additionalMetricsToRetainV2: z
          .array(MetricToRetainSchema)
          .meta({
            description:
              "A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.",
          })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .meta({ description: 'Metadata that can be used to manage the security profile.' })
          .exactOptional(),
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
      z.object({
        securityProfileName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        expectedVersion: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        securityProfileName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        expectedVersion: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        securityProfileDescription: z
          .string()
          .regex(/[\p{Graph}\x20]*/u)
          .max(1000)
          .meta({ description: 'A description of the security profile.' })
          .exactOptional(),
        behaviors: z
          .array(BehaviorSchema)
          .max(100)
          .meta({
            description:
              'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
          })
          .exactOptional(),
        alertTargets: z
          .record(z.string(), AlertTargetSchema)
          .meta({
            description: 'Where the alerts are sent. (Alerts are always sent to the console.)',
          })
          .exactOptional(),
        additionalMetricsToRetain: z
          .array(BehaviorMetricSchema)
          .meta({
            description:
              "<p> <i>Please use <a>UpdateSecurityProfileRequest$additionalMetricsToRetainV2</a> instead.</i> </p> <p>A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's <code>behaviors</code>, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.</p>",
          })
          .exactOptional(),
        additionalMetricsToRetainV2: z
          .array(MetricToRetainSchema)
          .meta({
            description:
              "A list of metrics whose data is retained (stored). By default, data is retained for any metric used in the profile's behaviors, but it is also retained for any metric specified here. Can be used with custom metrics; cannot be used with dimensions.",
          })
          .exactOptional(),
        deleteBehaviors: z
          .boolean()
          .meta({
            description:
              'If true, delete all <code>behaviors</code> defined for this security profile. If any <code>behaviors</code> are defined in the current invocation, an exception occurs.',
          })
          .exactOptional(),
        deleteAlertTargets: z
          .boolean()
          .meta({
            description:
              'If true, delete all <code>alertTargets</code> defined for this security profile. If any <code>alertTargets</code> are defined in the current invocation, an exception occurs.',
          })
          .exactOptional(),
        deleteAdditionalMetricsToRetain: z
          .boolean()
          .meta({
            description:
              'If true, delete all <code>additionalMetricsToRetain</code> defined for this security profile. If any <code>additionalMetricsToRetain</code> are defined in the current invocation, an exception occurs.',
          })
          .exactOptional(),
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
      z.object({
        streamId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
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
      z.object({
        streamId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
        description: z
          .string()
          .regex(/[^\p{C}]+/u)
          .max(2028)
          .meta({ description: 'A description of the stream.' })
          .exactOptional(),
        files: z
          .array(StreamFileSchema)
          .min(1)
          .max(50)
          .meta({ description: 'The files to stream.' }),
        roleArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              'An IAM role that allows the IoT service principal to access your S3 files.',
          }),
        tags: z
          .array(TagSchema)
          .meta({ description: 'Metadata which can be used to manage streams.' })
          .exactOptional(),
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
      z.object({
        streamId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
        description: z
          .string()
          .regex(/[^\p{C}]+/u)
          .max(2028)
          .meta({ description: 'The description of the stream.' })
          .exactOptional(),
        files: z
          .array(StreamFileSchema)
          .min(1)
          .max(50)
          .meta({ description: 'The files associated with the stream.' })
          .exactOptional(),
        roleArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              'An IAM role that allows the IoT service principal assumes to access your S3 files.',
          })
          .exactOptional(),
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
      z.object({
        streamId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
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
      z.object({
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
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
      z.object({
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        thingTypeName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the thing type associated with the new thing.' })
          .exactOptional(),
        attributePayload: z
          .object({
            attributes: z
              .intersection(
                AttributesSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A JSON string containing up to three key-value pair in JSON format. For example:</p> <p> <code>{\\"attributes\\":{\\"string1\\":\\"string2\\"}}</code> </p>',
                  }),
              )
              .exactOptional(),
            merge: z
              .intersection(
                FlagSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Specifies whether the list of attributes provided in the <code>AttributePayload</code> is merged with the attributes stored in the registry, instead of overwriting them.</p> <p>To remove an attribute, call <code>UpdateThing</code> with an empty attribute value.</p> <note> <p>The <code>merge</code> attribute is only valid when calling <code>UpdateThing</code> or <code>UpdateThingGroup</code>.</p> </note>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The attribute payload.' })
          .exactOptional(),
        billingGroupName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the billing group the thing will be added to.' })
          .exactOptional(),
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
      z.object({
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        expectedVersion: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        thingTypeName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the thing type.' })
          .exactOptional(),
        attributePayload: z
          .object({
            attributes: z
              .intersection(
                AttributesSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A JSON string containing up to three key-value pair in JSON format. For example:</p> <p> <code>{\\"attributes\\":{\\"string1\\":\\"string2\\"}}</code> </p>',
                  }),
              )
              .exactOptional(),
            merge: z
              .intersection(
                FlagSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Specifies whether the list of attributes provided in the <code>AttributePayload</code> is merged with the attributes stored in the registry, instead of overwriting them.</p> <p>To remove an attribute, call <code>UpdateThing</code> with an empty attribute value.</p> <note> <p>The <code>merge</code> attribute is only valid when calling <code>UpdateThing</code> or <code>UpdateThingGroup</code>.</p> </note>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The attribute payload.' })
          .exactOptional(),
        expectedVersion: z
          .int()
          .meta({
            description:
              'The expected version of the thing record in the registry. If the version of the record in the registry does not match the expected version specified in the request, the <code>UpdateThing</code> request is rejected with a <code>VersionConflictException</code>.',
          })
          .exactOptional(),
        removeThingType: z
          .boolean()
          .meta({
            description:
              'Remove a thing type association. If <b>true</b>, the association is removed.',
          })
          .exactOptional(),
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
      z.object({
        thingGroupName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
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
      z.object({
        thingGroupName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        parentGroupName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the parent thing group.' })
          .exactOptional(),
        thingGroupProperties: z
          .object({
            thingGroupDescription: z
              .intersection(
                ThingGroupDescriptionSchema,
                z.any().meta({ description: 'The thing group description.' }),
              )
              .exactOptional(),
            attributePayload: z
              .intersection(
                AttributePayloadSchema,
                z.any().meta({ description: 'The thing group attributes in JSON format.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Thing group properties.' })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .meta({ description: 'Metadata which can be used to manage the thing group.' })
          .exactOptional(),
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
      z.object({
        thingGroupName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        expectedVersion: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        thingGroupName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        thingGroupProperties: z
          .object({
            thingGroupDescription: z
              .intersection(
                ThingGroupDescriptionSchema,
                z.any().meta({ description: 'The thing group description.' }),
              )
              .exactOptional(),
            attributePayload: z
              .intersection(
                AttributePayloadSchema,
                z.any().meta({ description: 'The thing group attributes in JSON format.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Thing group properties.' }),
        expectedVersion: z
          .int()
          .meta({
            description:
              'The expected version of the thing group. If this does not match the version of the thing group being updated, the update will fail.',
          })
          .exactOptional(),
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
      z.object({
        thingTypeName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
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
      z.object({
        thingTypeName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        thingTypeProperties: z
          .object({
            thingTypeDescription: z
              .intersection(
                ThingTypeDescriptionSchema,
                z.any().meta({ description: 'The description of the thing type.' }),
              )
              .exactOptional(),
            searchableAttributes: z
              .intersection(
                SearchableAttributesSchema,
                z.any().meta({ description: 'A list of searchable thing attribute names.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The ThingTypeProperties contains information about the thing type including: a thing type description, and a list of searchable thing attribute names.',
          })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .meta({ description: 'Metadata which can be used to manage the thing type.' })
          .exactOptional(),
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
      z.object({
        thingTypeName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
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
      z.object({
        ruleName: z
          .string()
          .regex(/^[a-zA-Z0-9_]+$/)
          .min(1)
          .max(128),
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
      z.object({
        ruleName: z
          .string()
          .regex(/^[a-zA-Z0-9_]+$/)
          .min(1)
          .max(128),
        topicRulePayload: z
          .object({
            sql: z
              .intersection(
                SQLSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The SQL statement used to query the topic. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-sql-reference.html">IoT SQL Reference</a> in the <i>IoT Developer Guide</i>.',
                  }),
              )
              .exactOptional(),
            description: z
              .intersection(
                DescriptionSchema,
                z.any().meta({ description: 'The description of the rule.' }),
              )
              .exactOptional(),
            actions: z
              .intersection(
                ActionListSchema,
                z.any().meta({ description: 'The actions associated with the rule.' }),
              )
              .exactOptional(),
            ruleDisabled: z
              .intersection(
                IsDisabledSchema,
                z.any().meta({ description: 'Specifies whether the rule is disabled.' }),
              )
              .exactOptional(),
            awsIotSqlVersion: z
              .intersection(
                AwsIotSqlVersionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The version of the SQL rules engine to use when evaluating the rule.',
                  }),
              )
              .exactOptional(),
            errorAction: z
              .intersection(
                ActionSchema,
                z.any().meta({ description: 'The action to take when an error occurs.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a rule.' }),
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
      z.object({
        ruleName: z
          .string()
          .regex(/^[a-zA-Z0-9_]+$/)
          .min(1)
          .max(128),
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
      z.object({
        ruleName: z
          .string()
          .regex(/^[a-zA-Z0-9_]+$/)
          .min(1)
          .max(128),
        topicRulePayload: z
          .object({
            sql: z
              .intersection(
                SQLSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The SQL statement used to query the topic. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-sql-reference.html">IoT SQL Reference</a> in the <i>IoT Developer Guide</i>.',
                  }),
              )
              .exactOptional(),
            description: z
              .intersection(
                DescriptionSchema,
                z.any().meta({ description: 'The description of the rule.' }),
              )
              .exactOptional(),
            actions: z
              .intersection(
                ActionListSchema,
                z.any().meta({ description: 'The actions associated with the rule.' }),
              )
              .exactOptional(),
            ruleDisabled: z
              .intersection(
                IsDisabledSchema,
                z.any().meta({ description: 'Specifies whether the rule is disabled.' }),
              )
              .exactOptional(),
            awsIotSqlVersion: z
              .intersection(
                AwsIotSqlVersionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The version of the SQL rules engine to use when evaluating the rule.',
                  }),
              )
              .exactOptional(),
            errorAction: z
              .intersection(
                ActionSchema,
                z.any().meta({ description: 'The action to take when an error occurs.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes a rule.' }),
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
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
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
      z.object({
        destinationConfiguration: z
          .object({
            httpUrlConfiguration: z
              .intersection(
                HttpUrlDestinationConfigurationSchema,
                z.any().meta({ description: 'Configuration of the HTTP URL.' }),
              )
              .exactOptional(),
            vpcConfiguration: z
              .intersection(
                VpcDestinationConfigurationSchema,
                z
                  .any()
                  .meta({
                    description: 'Configuration of the virtual private cloud (VPC) connection.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configuration of the topic rule destination.' }),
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
      z.object({
        arn: z.string().meta({ description: 'The ARN of the topic rule destination.' }),
        status: z
          .enum(['ENABLED', 'IN_PROGRESS', 'DISABLED', 'ERROR', 'DELETING'])
          .meta({
            description:
              '<p>The status of the topic rule destination. Valid values are:</p> <dl> <dt>IN_PROGRESS</dt> <dd> <p>A topic rule destination was created but has not been confirmed. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> <dt>ENABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is allowed. You can set <code>status</code> to <code>DISABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>DISABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is not allowed. You can set <code>status</code> to <code>ENABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>ERROR</dt> <dd> <p>Confirmation could not be completed, for example if the confirmation timed out. You can call <code>GetTopicRuleDestination</code> for details about the error. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> </dl>',
          }),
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
    .input(z.object({ deleteScheduledAudits: z.stringbool().exactOptional() }))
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
      z.object({
        roleArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the role that grants permission to IoT to access information about your devices, policies, certificates, and other items as required when performing an audit.',
          })
          .exactOptional(),
        auditNotificationTargetConfigurations: z
          .record(z.string(), AuditNotificationTargetSchema)
          .meta({
            description: 'Information about the targets to which audit notifications are sent.',
          })
          .exactOptional(),
        auditCheckConfigurations: z
          .record(z.string(), AuditCheckConfigurationSchema)
          .meta({
            description:
              "<p>Specifies which audit checks are enabled and disabled for this account. Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are currently enabled.</p> <p>Some data collection might start immediately when certain checks are enabled. When a check is disabled, any data collected so far in relation to the check is deleted.</p> <p>You cannot disable a check if it's used by any scheduled audit. You must first delete the check from the scheduled audit or delete the scheduled audit itself.</p> <p>On the first call to <code>UpdateAccountAuditConfiguration</code>, this parameter is required and must specify at least one enabled check.</p>",
          })
          .exactOptional(),
      }),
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
      z.object({
        checkName: z
          .string()
          .meta({
            description:
              'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
          }),
        resourceIdentifier: z
          .object({
            deviceCertificateId: z
              .intersection(
                CertificateIdSchema,
                z
                  .any()
                  .meta({ description: 'The ID of the certificate attached to the resource.' }),
              )
              .exactOptional(),
            caCertificateId: z
              .intersection(
                CertificateIdSchema,
                z
                  .any()
                  .meta({
                    description: 'The ID of the CA certificate used to authorize the certificate.',
                  }),
              )
              .exactOptional(),
            cognitoIdentityPoolId: z
              .intersection(
                CognitoIdentityPoolIdSchema,
                z.any().meta({ description: 'The ID of the Amazon Cognito identity pool.' }),
              )
              .exactOptional(),
            clientId: z
              .intersection(ClientIdSchema, z.any().meta({ description: 'The client ID.' }))
              .exactOptional(),
            policyVersionIdentifier: z
              .intersection(
                PolicyVersionIdentifierSchema,
                z
                  .any()
                  .meta({ description: 'The version of the policy associated with the resource.' }),
              )
              .exactOptional(),
            account: z
              .intersection(
                AwsAccountIdSchema,
                z.any().meta({ description: 'The account with which the resource is associated.' }),
              )
              .exactOptional(),
            iamRoleArn: z
              .intersection(
                RoleArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the IAM role that has overly permissive actions.',
                  }),
              )
              .exactOptional(),
            roleAliasArn: z
              .intersection(
                RoleAliasArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the role alias that has overly permissive actions.',
                  }),
              )
              .exactOptional(),
            issuerCertificateIdentifier: z
              .intersection(
                IssuerCertificateIdentifierSchema,
                z.any().meta({ description: 'The issuer certificate identifier.' }),
              )
              .exactOptional(),
            deviceCertificateArn: z
              .intersection(
                CertificateArnSchema,
                z.any().meta({ description: 'The ARN of the identified device certificate.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information that identifies the noncompliant resource.' }),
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
      z.object({
        caCertificateId: z
          .string()
          .regex(/(0x)?[a-fA-F0-9]+/)
          .length(64),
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
      z.object({
        caCertificateId: z
          .string()
          .regex(/(0x)?[a-fA-F0-9]+/)
          .length(64),
        newStatus: z.enum(['ACTIVE', 'INACTIVE']).exactOptional(),
        newAutoRegistrationStatus: z.enum(['ENABLE', 'DISABLE']).exactOptional(),
        registrationConfig: z
          .object({
            templateBody: z
              .intersection(TemplateBodySchema, z.any().meta({ description: 'The template body.' }))
              .exactOptional(),
            roleArn: z
              .intersection(RoleArnSchema, z.any().meta({ description: 'The ARN of the role.' }))
              .exactOptional(),
            templateName: z
              .intersection(
                TemplateNameSchema,
                z.any().meta({ description: 'The name of the provisioning template.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The registration configuration.' })
          .exactOptional(),
        removeAutoRegistration: z
          .boolean()
          .meta({ description: 'If true, removes auto registration.' })
          .exactOptional(),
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
      z.object({
        caCertificateId: z
          .string()
          .regex(/(0x)?[a-fA-F0-9]+/)
          .length(64),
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
      z.object({
        certificateId: z
          .string()
          .regex(/(0x)?[a-fA-F0-9]+/)
          .length(64),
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
      z.object({
        certificateId: z
          .string()
          .regex(/(0x)?[a-fA-F0-9]+/)
          .length(64),
        forceDelete: z.stringbool().exactOptional(),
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
      z.object({
        jobId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(64),
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        executionNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        force: z.stringbool().exactOptional(),
        namespaceId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .exactOptional(),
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
      z.object({
        policyName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
        policyVersionId: z.string().regex(/[0-9]+/),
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
      z.object({
        policyName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
        policyVersionId: z.string().regex(/[0-9]+/),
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
      z.object({
        policyName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
        policyVersionId: z.string().regex(/[0-9]+/),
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
      z.object({
        templateName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(36),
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
      z.object({
        templateName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(36),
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
      z.object({
        templateName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(36),
        description: z
          .string()
          .regex(/[^\p{C}]*/u)
          .min(0)
          .max(500)
          .meta({ description: 'The description of the provisioning template.' })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({ description: 'True to enable the provisioning template, otherwise false.' })
          .exactOptional(),
        defaultVersionId: z
          .int()
          .meta({ description: 'The ID of the default provisioning template version.' })
          .exactOptional(),
        provisioningRoleArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({
            description:
              'The ARN of the role associated with the provisioning template. This IoT role grants permission to provision a device.',
          })
          .exactOptional(),
        preProvisioningHook: z
          .object({
            payloadVersion: z
              .intersection(
                PayloadVersionSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The payload that was sent to the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
                  }),
              )
              .exactOptional(),
            targetArn: z
              .intersection(
                TargetArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The ARN of the target function.</p> <p> <i>Note:</i> Only Lambda functions are currently supported.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Structure that contains <code>payloadVersion</code> and <code>targetArn</code>.',
          })
          .exactOptional(),
        removePreProvisioningHook: z
          .boolean()
          .meta({ description: 'Removes pre-provisioning hook template.' })
          .exactOptional(),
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
      z.object({
        templateName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(36),
        versionId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        templateName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(36),
        versionId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
    .input(z.object({ arn: z.string() }))
    .output(GetTopicRuleDestinationResponseSchema),
  deleteDestinationsArn: oc
    .route({
      method: 'DELETE',
      path: '/destinations/{arn}',
      description:
        '<p>Deletes a topic rule destination.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteTopicRuleDestination</a> action.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ arn: z.string() }))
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
      z.object({
        targetType: z.enum(['DEFAULT', 'THING_GROUP', 'CLIENT_ID', 'SOURCE_IP', 'PRINCIPAL_ID']),
        targetName: z.string(),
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
      z.object({
        thingTypeName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        undoDeprecate: z
          .boolean()
          .meta({
            description:
              'Whether to undeprecate a deprecated thing type. If <b>true</b>, the thing type will not be deprecated anymore and you can associate it with things.',
          })
          .exactOptional(),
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
      z.object({
        findingId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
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
      z.object({
        taskId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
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
      z.object({
        taskId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
        target: z
          .object({
            auditTaskId: z
              .intersection(
                AuditTaskIdSchema,
                z
                  .any()
                  .meta({
                    description:
                      'If the task will apply a mitigation action to findings from a specific audit, this value uniquely identifies the audit.',
                  }),
              )
              .exactOptional(),
            findingIds: z
              .intersection(
                FindingIdsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'If the task will apply a mitigation action to one or more listed findings, this value uniquely identifies those findings.',
                  }),
              )
              .exactOptional(),
            auditCheckToReasonCodeFilter: z
              .intersection(
                AuditCheckToReasonCodeFilterSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies a filter in the form of an audit check and set of reason codes that identify the findings from the audit to which the audit mitigation actions task apply.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Used in MitigationActionParams, this information identifies the target findings to which the mitigation actions are applied. Only one entry appears.',
          }),
        auditCheckToActionsMapping: z
          .record(z.string(), MitigationActionNameListSchema)
          .meta({
            description:
              'For an audit check, specifies which mitigation actions to apply. Those actions must be defined in your Amazon Web Services accounts.',
          }),
        clientRequestToken: z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Each audit mitigation task must have a unique client request token. If you try to start a new task with the same token as a task that already exists, an exception occurs. If you omit this value, a unique client request token is generated automatically.',
          }),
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
      z.object({
        checkName: z
          .string()
          .meta({
            description:
              'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
          }),
        resourceIdentifier: z
          .object({
            deviceCertificateId: z
              .intersection(
                CertificateIdSchema,
                z
                  .any()
                  .meta({ description: 'The ID of the certificate attached to the resource.' }),
              )
              .exactOptional(),
            caCertificateId: z
              .intersection(
                CertificateIdSchema,
                z
                  .any()
                  .meta({
                    description: 'The ID of the CA certificate used to authorize the certificate.',
                  }),
              )
              .exactOptional(),
            cognitoIdentityPoolId: z
              .intersection(
                CognitoIdentityPoolIdSchema,
                z.any().meta({ description: 'The ID of the Amazon Cognito identity pool.' }),
              )
              .exactOptional(),
            clientId: z
              .intersection(ClientIdSchema, z.any().meta({ description: 'The client ID.' }))
              .exactOptional(),
            policyVersionIdentifier: z
              .intersection(
                PolicyVersionIdentifierSchema,
                z
                  .any()
                  .meta({ description: 'The version of the policy associated with the resource.' }),
              )
              .exactOptional(),
            account: z
              .intersection(
                AwsAccountIdSchema,
                z.any().meta({ description: 'The account with which the resource is associated.' }),
              )
              .exactOptional(),
            iamRoleArn: z
              .intersection(
                RoleArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the IAM role that has overly permissive actions.',
                  }),
              )
              .exactOptional(),
            roleAliasArn: z
              .intersection(
                RoleAliasArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the role alias that has overly permissive actions.',
                  }),
              )
              .exactOptional(),
            issuerCertificateIdentifier: z
              .intersection(
                IssuerCertificateIdentifierSchema,
                z.any().meta({ description: 'The issuer certificate identifier.' }),
              )
              .exactOptional(),
            deviceCertificateArn: z
              .intersection(
                CertificateArnSchema,
                z.any().meta({ description: 'The ARN of the identified device certificate.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information that identifies the noncompliant resource.' }),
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
      z.object({
        taskId: z
          .string()
          .regex(/[a-zA-Z0-9\-]+/)
          .min(1)
          .max(40),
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
      z.object({
        taskId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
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
      z.object({
        taskId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
        target: z
          .object({
            violationIds: z
              .intersection(
                TargetViolationIdsForDetectMitigationActionsSchema,
                z.any().meta({ description: ' The unique identifiers of the violations. ' }),
              )
              .exactOptional(),
            securityProfileName: z
              .intersection(
                SecurityProfileNameSchema,
                z.any().meta({ description: ' The name of the security profile. ' }),
              )
              .exactOptional(),
            behaviorName: z
              .intersection(
                BehaviorNameSchema,
                z.any().meta({ description: ' The name of the behavior. ' }),
              )
              .exactOptional(),
          })
          .meta({ description: ' The target of a mitigation action task. ' }),
        actions: z
          .array(MitigationActionNameSchema)
          .min(1)
          .max(5)
          .meta({
            description: ' The actions to be performed when a device has unexpected behavior. ',
          }),
        violationEventOccurrenceRange: z
          .object({
            startTime: z
              .intersection(
                TimestampSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' The start date and time of a time period in which violation events occurred. ',
                  }),
              )
              .exactOptional(),
            endTime: z
              .intersection(
                TimestampSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' The end date and time of a time period in which violation events occurred. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: ' Specifies the time period of which violation events occurred between. ',
          })
          .exactOptional(),
        includeOnlyActiveViolations: z
          .boolean()
          .meta({ description: ' Specifies to list only active violations. ' })
          .exactOptional(),
        includeSuppressedAlerts: z
          .boolean()
          .meta({ description: ' Specifies to include suppressed alerts. ' })
          .exactOptional(),
        clientRequestToken: z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              ' Each mitigation action task must have a unique client request token. If you try to create a new task with the same token as a task that already exists, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request. ',
          }),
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
      z.object({
        endpointType: z
          .string()
          .regex(/[\s\S]*/)
          .max(128)
          .exactOptional(),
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
      z.object({
        eventConfigurations: z
          .record(z.string(), ConfigurationSchema)
          .meta({ description: 'The new event configuration values.' })
          .exactOptional(),
      }),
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
      z.object({
        indexName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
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
      z.object({
        jobId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(64),
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        executionNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        templateName: z.string().min(1).max(64),
        templateVersion: z
          .string()
          .regex(/^[1-9]+.[0-9]+/)
          .exactOptional(),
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
    .input(z.object({ taskId: z.string().max(40) }))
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
      z.object({
        ruleName: z
          .string()
          .regex(/^[a-zA-Z0-9_]+$/)
          .min(1)
          .max(128),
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
      z.object({
        ruleName: z
          .string()
          .regex(/^[a-zA-Z0-9_]+$/)
          .min(1)
          .max(128),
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
      z.object({
        securityProfileName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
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
      z.object({
        indexName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the index to search.' })
          .exactOptional(),
        queryString: z.string().min(1).meta({ description: 'The search query string.' }),
        aggregationField: z.string().min(1).meta({ description: 'The aggregation field.' }),
        queryVersion: z.string().meta({ description: 'The version of the query.' }).exactOptional(),
        bucketsAggregationType: z
          .object({
            termsAggregation: z
              .intersection(
                TermsAggregationSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Performs an aggregation that will return a list of buckets. The list of buckets is a ranked list of the number of occurrences of an aggregation field value.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The type of bucketed aggregation performed.' }),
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
      z.object({
        indexName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the index to search.' })
          .exactOptional(),
        queryString: z.string().min(1).meta({ description: 'The search query string.' }),
        aggregationField: z
          .string()
          .min(1)
          .meta({ description: 'The field to aggregate.' })
          .exactOptional(),
        queryVersion: z.string().meta({ description: 'The query version.' }).exactOptional(),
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
      z.object({
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
        principal: z
          .string()
          .meta({
            description:
              'The principal. Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>).',
          })
          .exactOptional(),
        cognitoIdentityPoolId: z
          .string()
          .meta({ description: 'The Cognito identity pool ID.' })
          .exactOptional(),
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
      z.object({
        thingIndexingConfiguration: z
          .object({
            thingIndexingMode: z
              .intersection(
                ThingIndexingModeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Thing indexing mode. Valid values are:</p> <ul> <li> <p>REGISTRY – Your thing index contains registry data only.</p> </li> <li> <p>REGISTRY_AND_SHADOW - Your thing index contains registry and shadow data.</p> </li> <li> <p>OFF - Thing indexing is disabled.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            thingConnectivityIndexingMode: z
              .intersection(
                ThingConnectivityIndexingModeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Thing connectivity indexing mode. Valid values are: </p> <ul> <li> <p>STATUS – Your thing index contains connectivity status. To enable thing connectivity indexing, <i>thingIndexMode</i> must not be set to OFF.</p> </li> <li> <p>OFF - Thing connectivity status indexing is disabled.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
            deviceDefenderIndexingMode: z
              .intersection(
                DeviceDefenderIndexingModeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Device Defender indexing mode. Valid values are:</p> <ul> <li> <p>VIOLATIONS – Your thing index contains Device Defender violations. To enable Device Defender indexing, <i>deviceDefenderIndexingMode</i> must not be set to OFF.</p> </li> <li> <p>OFF - Device Defender indexing is disabled.</p> </li> </ul> <p>For more information about Device Defender violations, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/device-defender-detect.html">Device Defender Detect.</a> </p>',
                  }),
              )
              .exactOptional(),
            namedShadowIndexingMode: z
              .intersection(
                NamedShadowIndexingModeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Named shadow indexing mode. Valid values are:</p> <ul> <li> <p>ON – Your thing index contains named shadow. To enable thing named shadow indexing, <i>namedShadowIndexingMode</i> must not be set to OFF.</p> </li> <li> <p>OFF - Named shadow indexing is disabled.</p> </li> </ul> <p>For more information about Shadows, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/iot-device-shadows.html">IoT Device Shadow service.</a> </p>',
                  }),
              )
              .exactOptional(),
            managedFields: z
              .intersection(
                FieldsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Contains fields that are indexed and whose types are already known by the Fleet Indexing service.',
                  }),
              )
              .exactOptional(),
            customFields: z
              .intersection(
                FieldsSchema,
                z.any().meta({ description: 'Contains custom field names and their data type.' }),
              )
              .exactOptional(),
            filter: z
              .intersection(
                IndexingFilterSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Provides additional filters for specific data sources. Named shadow is the only data source that currently supports and requires a filter. To add named shadows to your fleet indexing configuration, set <code>namedShadowIndexingMode</code> to be <code>ON</code> and specify your shadow names in <code>filter</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The thing indexing configuration. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/managing-index.html">Managing Thing Indexing</a>.',
          })
          .exactOptional(),
        thingGroupIndexingConfiguration: z
          .object({
            thingGroupIndexingMode: z
              .intersection(
                ThingGroupIndexingModeSchema,
                z.any().meta({ description: 'Thing group indexing mode.' }),
              )
              .exactOptional(),
            managedFields: z
              .intersection(
                FieldsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Contains fields that are indexed and whose types are already known by the Fleet Indexing service. This is an optional field. For more information, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/managing-fleet-index.html#managed-field">Managed fields</a> in the <i>Amazon Web Services IoT Core Developer Guide</i>.',
                  }),
              )
              .exactOptional(),
            customFields: z
              .intersection(
                FieldsSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A list of thing group fields to index. This list cannot contain any managed fields. Use the GetIndexingConfiguration API to get a list of managed fields.</p> <p>Contains custom field names and their data type.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Thing group indexing configuration.' })
          .exactOptional(),
      }),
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
      z.object({
        jobId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(64),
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
      z.object({
        loggingOptionsPayload: z
          .object({
            roleArn: z
              .intersection(
                AwsArnSchema,
                z.any().meta({ description: 'The ARN of the IAM role that grants access.' }),
              )
              .exactOptional(),
            logLevel: z
              .intersection(LogLevelSchema, z.any().meta({ description: 'The log level.' }))
              .exactOptional(),
          })
          .meta({ description: 'Describes the logging options payload.' }),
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
      z.object({
        indexName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the index to search.' })
          .exactOptional(),
        queryString: z.string().min(1).meta({ description: 'The search query string.' }),
        aggregationField: z
          .string()
          .min(1)
          .meta({ description: 'The field to aggregate.' })
          .exactOptional(),
        queryVersion: z.string().meta({ description: 'The query version.' }).exactOptional(),
        percents: z
          .array(PercentSchema)
          .meta({ description: 'The percentile groups returned.' })
          .exactOptional(),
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
      z.object({
        indexName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({
            description:
              'The name of the index to search. The default value is <code>AWS_Things</code>.',
          })
          .exactOptional(),
        queryString: z
          .string()
          .min(1)
          .meta({
            description:
              'The query used to search. You can specify "*" for the query string to get the count of all indexed things in your Amazon Web Services account.',
          }),
        aggregationField: z
          .string()
          .min(1)
          .meta({ description: 'The aggregation field name.' })
          .exactOptional(),
        queryVersion: z
          .string()
          .meta({ description: 'The version of the query used to search.' })
          .exactOptional(),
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
      z.object({
        roleArn: z
          .string()
          .meta({ description: 'The ARN of the role that allows IoT to write to Cloudwatch logs.' })
          .exactOptional(),
        defaultLogLevel: z
          .enum(['DEBUG', 'INFO', 'ERROR', 'WARN', 'DISABLED'])
          .meta({ description: 'The default logging level.' })
          .exactOptional(),
        disableAllLogs: z
          .boolean()
          .meta({ description: 'If true all logs are disabled. The default is false.' })
          .exactOptional(),
      }),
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
      z.object({
        thingName: z.string().min(1).max(128).exactOptional(),
        securityProfileName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
        behaviorCriteriaType: z.enum(['STATIC', 'STATISTICAL', 'MACHINE_LEARNING']).exactOptional(),
        listSuppressedAlerts: z.stringbool().exactOptional(),
        verificationState: z
          .enum(['FALSE_POSITIVE', 'BENIGN_POSITIVE', 'TRUE_POSITIVE', 'UNKNOWN'])
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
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
      z.object({
        target: z.string(),
        recursive: z.stringbool().exactOptional(),
        marker: z
          .string()
          .regex(/[A-Za-z0-9+\/]+={0,2}/)
          .max(1024)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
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
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        taskId: z
          .string()
          .regex(/[a-zA-Z0-9\-]+/)
          .min(1)
          .max(40)
          .meta({
            description:
              'A filter to limit results to the audit with the specified ID. You must specify either the taskId or the startTime and endTime, but not both.',
          })
          .exactOptional(),
        checkName: z
          .string()
          .meta({
            description:
              'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
          })
          .exactOptional(),
        resourceIdentifier: z
          .object({
            deviceCertificateId: z
              .intersection(
                CertificateIdSchema,
                z
                  .any()
                  .meta({ description: 'The ID of the certificate attached to the resource.' }),
              )
              .exactOptional(),
            caCertificateId: z
              .intersection(
                CertificateIdSchema,
                z
                  .any()
                  .meta({
                    description: 'The ID of the CA certificate used to authorize the certificate.',
                  }),
              )
              .exactOptional(),
            cognitoIdentityPoolId: z
              .intersection(
                CognitoIdentityPoolIdSchema,
                z.any().meta({ description: 'The ID of the Amazon Cognito identity pool.' }),
              )
              .exactOptional(),
            clientId: z
              .intersection(ClientIdSchema, z.any().meta({ description: 'The client ID.' }))
              .exactOptional(),
            policyVersionIdentifier: z
              .intersection(
                PolicyVersionIdentifierSchema,
                z
                  .any()
                  .meta({ description: 'The version of the policy associated with the resource.' }),
              )
              .exactOptional(),
            account: z
              .intersection(
                AwsAccountIdSchema,
                z.any().meta({ description: 'The account with which the resource is associated.' }),
              )
              .exactOptional(),
            iamRoleArn: z
              .intersection(
                RoleArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the IAM role that has overly permissive actions.',
                  }),
              )
              .exactOptional(),
            roleAliasArn: z
              .intersection(
                RoleAliasArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the role alias that has overly permissive actions.',
                  }),
              )
              .exactOptional(),
            issuerCertificateIdentifier: z
              .intersection(
                IssuerCertificateIdentifierSchema,
                z.any().meta({ description: 'The issuer certificate identifier.' }),
              )
              .exactOptional(),
            deviceCertificateArn: z
              .intersection(
                CertificateArnSchema,
                z.any().meta({ description: 'The ARN of the identified device certificate.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information that identifies the noncompliant resource.' })
          .exactOptional(),
        startTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'A filter to limit results to those found after the specified time. You must specify either the startTime and endTime or the taskId, but not both.',
          })
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'A filter to limit results to those found before the specified time. You must specify either the startTime and endTime or the taskId, but not both.',
          })
          .exactOptional(),
        listSuppressedFindings: z
          .boolean()
          .meta({
            description:
              " Boolean flag indicating whether only the suppressed findings or the unsuppressed findings should be listed. If this parameter isn't provided, the response will list both suppressed and unsuppressed findings. ",
          })
          .exactOptional(),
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
      z.object({
        taskId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
        actionStatus: z
          .enum(['IN_PROGRESS', 'COMPLETED', 'FAILED', 'CANCELED', 'SKIPPED', 'PENDING'])
          .exactOptional(),
        findingId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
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
      z.object({
        auditTaskId: z
          .string()
          .regex(/[a-zA-Z0-9\-]+/)
          .min(1)
          .max(40)
          .exactOptional(),
        findingId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
        taskStatus: z.enum(['IN_PROGRESS', 'COMPLETED', 'FAILED', 'CANCELED']).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        startTime: z.iso.datetime({ offset: true }),
        endTime: z.iso.datetime({ offset: true }),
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
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        checkName: z
          .string()
          .meta({
            description:
              'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
          })
          .exactOptional(),
        resourceIdentifier: z
          .object({
            deviceCertificateId: z
              .intersection(
                CertificateIdSchema,
                z
                  .any()
                  .meta({ description: 'The ID of the certificate attached to the resource.' }),
              )
              .exactOptional(),
            caCertificateId: z
              .intersection(
                CertificateIdSchema,
                z
                  .any()
                  .meta({
                    description: 'The ID of the CA certificate used to authorize the certificate.',
                  }),
              )
              .exactOptional(),
            cognitoIdentityPoolId: z
              .intersection(
                CognitoIdentityPoolIdSchema,
                z.any().meta({ description: 'The ID of the Amazon Cognito identity pool.' }),
              )
              .exactOptional(),
            clientId: z
              .intersection(ClientIdSchema, z.any().meta({ description: 'The client ID.' }))
              .exactOptional(),
            policyVersionIdentifier: z
              .intersection(
                PolicyVersionIdentifierSchema,
                z
                  .any()
                  .meta({ description: 'The version of the policy associated with the resource.' }),
              )
              .exactOptional(),
            account: z
              .intersection(
                AwsAccountIdSchema,
                z.any().meta({ description: 'The account with which the resource is associated.' }),
              )
              .exactOptional(),
            iamRoleArn: z
              .intersection(
                RoleArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the IAM role that has overly permissive actions.',
                  }),
              )
              .exactOptional(),
            roleAliasArn: z
              .intersection(
                RoleAliasArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the role alias that has overly permissive actions.',
                  }),
              )
              .exactOptional(),
            issuerCertificateIdentifier: z
              .intersection(
                IssuerCertificateIdentifierSchema,
                z.any().meta({ description: 'The issuer certificate identifier.' }),
              )
              .exactOptional(),
            deviceCertificateArn: z
              .intersection(
                CertificateArnSchema,
                z.any().meta({ description: 'The ARN of the identified device certificate.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information that identifies the noncompliant resource.' })
          .exactOptional(),
        ascendingOrder: z
          .boolean()
          .meta({
            description:
              " Determines whether suppressions are listed in ascending order by expiration date or not. If parameter isn't provided, <code>ascendingOrder=true</code>. ",
          })
          .exactOptional(),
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
      z.object({
        startTime: z.iso.datetime({ offset: true }),
        endTime: z.iso.datetime({ offset: true }),
        taskType: z.enum(['ON_DEMAND_AUDIT_TASK', 'SCHEDULED_AUDIT_TASK']).exactOptional(),
        taskStatus: z.enum(['IN_PROGRESS', 'COMPLETED', 'FAILED', 'CANCELED']).exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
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
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        marker: z
          .string()
          .regex(/[A-Za-z0-9+\/]+={0,2}/)
          .max(1024)
          .exactOptional(),
        isAscendingOrder: z.stringbool().exactOptional(),
        status: z.enum(['ACTIVE', 'INACTIVE']).exactOptional(),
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
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        namePrefixFilter: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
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
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        marker: z
          .string()
          .regex(/[A-Za-z0-9+\/]+={0,2}/)
          .max(1024)
          .exactOptional(),
        isAscendingOrder: z.stringbool().exactOptional(),
        templateName: z
          .string()
          .regex(/^[0-9A-Za-z_-]+$/)
          .min(1)
          .max(36)
          .exactOptional(),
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
      z.object({
        caCertificateId: z
          .string()
          .regex(/(0x)?[a-fA-F0-9]+/)
          .length(64),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        marker: z
          .string()
          .regex(/[A-Za-z0-9+\/]+={0,2}/)
          .max(1024)
          .exactOptional(),
        isAscendingOrder: z.stringbool().exactOptional(),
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
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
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
      z.object({
        taskId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
        violationId: z
          .string()
          .regex(/[a-zA-Z0-9\-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
        thingName: z.string().min(1).max(128).exactOptional(),
        startTime: z.iso.datetime({ offset: true }).exactOptional(),
        endTime: z.iso.datetime({ offset: true }).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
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
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        startTime: z.iso.datetime({ offset: true }),
        endTime: z.iso.datetime({ offset: true }),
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
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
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
      z.object({
        marker: z
          .string()
          .regex(/[A-Za-z0-9+\/]+={0,2}/)
          .max(1024)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        serviceType: z.enum(['DATA', 'CREDENTIAL_PROVIDER', 'JOBS']).exactOptional(),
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
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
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
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .exactOptional(),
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
      z.object({
        jobId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(64),
        status: z
          .enum([
            'QUEUED',
            'IN_PROGRESS',
            'SUCCEEDED',
            'FAILED',
            'TIMED_OUT',
            'REJECTED',
            'REMOVED',
            'CANCELED',
          ])
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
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
      z.object({
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        status: z
          .enum([
            'QUEUED',
            'IN_PROGRESS',
            'SUCCEEDED',
            'FAILED',
            'TIMED_OUT',
            'REJECTED',
            'REMOVED',
            'CANCELED',
          ])
          .exactOptional(),
        namespaceId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        jobId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(64)
          .exactOptional(),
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
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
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
      z.object({
        status: z
          .enum(['IN_PROGRESS', 'CANCELED', 'COMPLETED', 'DELETION_IN_PROGRESS', 'SCHEDULED'])
          .exactOptional(),
        targetSelection: z.enum(['CONTINUOUS', 'SNAPSHOT']).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        thingGroupName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
        thingGroupId: z
          .string()
          .regex(/[a-zA-Z0-9\-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
        namespaceId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .exactOptional(),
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
      z.object({
        templateName: z.string().min(1).max(64).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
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
      z.object({
        thingName: z.string().min(1).max(128),
        metricName: z.string(),
        dimensionName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
        dimensionValueOperator: z.enum(['IN', 'NOT_IN']).exactOptional(),
        startTime: z.iso.datetime({ offset: true }),
        endTime: z.iso.datetime({ offset: true }),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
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
      z.object({
        actionType: z
          .enum([
            'UPDATE_DEVICE_CERTIFICATE',
            'UPDATE_CA_CERTIFICATE',
            'ADD_THINGS_TO_THING_GROUP',
            'REPLACE_DEFAULT_POLICY_VERSION',
            'ENABLE_IOT_LOGGING',
            'PUBLISH_FINDING_TO_SNS',
          ])
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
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
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        otaUpdateStatus: z
          .enum([
            'CREATE_PENDING',
            'CREATE_IN_PROGRESS',
            'CREATE_COMPLETE',
            'CREATE_FAILED',
            'DELETE_IN_PROGRESS',
            'DELETE_FAILED',
          ])
          .exactOptional(),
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
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        marker: z
          .string()
          .regex(/[A-Za-z0-9+\/]+={0,2}/)
          .max(1024)
          .exactOptional(),
        isAscendingOrder: z.stringbool().exactOptional(),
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
      z.object({
        marker: z
          .string()
          .regex(/[A-Za-z0-9+\/]+={0,2}/)
          .max(1024)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        isAscendingOrder: z.stringbool().exactOptional(),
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
      z.object({
        marker: z
          .string()
          .regex(/[A-Za-z0-9+\/]+={0,2}/)
          .max(1024)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        isAscendingOrder: z.stringbool().exactOptional(),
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
      z.object({
        marker: z
          .string()
          .regex(/[A-Za-z0-9+\/]+={0,2}/)
          .max(1024)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        isAscendingOrder: z.stringbool().exactOptional(),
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
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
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
      z.object({
        findingId: z
          .string()
          .regex(/[a-zA-Z0-9_-]+/)
          .min(1)
          .max(128),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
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
      z.object({
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        marker: z
          .string()
          .regex(/[A-Za-z0-9+\/]+={0,2}/)
          .max(1024)
          .exactOptional(),
        isAscendingOrder: z.stringbool().exactOptional(),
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
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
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
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        dimensionName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
        metricName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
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
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        recursive: z.stringbool().exactOptional(),
        securityProfileTargetArn: z.string(),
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
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        isAscendingOrder: z.stringbool().exactOptional(),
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
    .input(z.object({ resourceArn: z.string(), nextToken: z.string().exactOptional() }))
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
      z.object({
        policyName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
        marker: z
          .string()
          .regex(/[A-Za-z0-9+\/]+={0,2}/)
          .max(1024)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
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
      z.object({
        securityProfileName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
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
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        parentGroup: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
        namePrefixFilter: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
        recursive: z.stringbool().exactOptional(),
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
      z.object({
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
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
      z.object({
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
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
      z.object({
        taskId: z.string().max(40),
        reportType: z.enum(['ERRORS', 'RESULTS']),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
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
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        status: z
          .enum(['InProgress', 'Completed', 'Failed', 'Cancelled', 'Cancelling'])
          .exactOptional(),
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
      z.object({
        templateBody: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(10240)
          .meta({ description: 'The provisioning template.' }),
        inputFileBucket: z
          .string()
          .regex(/[a-zA-Z0-9._-]+/)
          .min(3)
          .max(256)
          .meta({ description: 'The S3 bucket that contains the input file.' }),
        inputFileKey: z
          .string()
          .regex(/[a-zA-Z0-9!_.*'()-\/]+/)
          .min(1)
          .max(1024)
          .meta({
            description:
              'The name of input file within the S3 bucket. This file contains a newline delimited JSON file. Each line contains the parameter values to provision one device (thing).',
          }),
        roleArn: z
          .string()
          .min(20)
          .max(2048)
          .meta({ description: 'The IAM role ARN that grants permission the input file.' }),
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
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        thingTypeName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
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
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
        attributeName: z
          .string()
          .regex(/[a-zA-Z0-9_.,@\/:#-]+/)
          .max(128)
          .exactOptional(),
        attributeValue: z
          .string()
          .regex(/[a-zA-Z0-9_.,@\/:#-]*/)
          .max(800)
          .exactOptional(),
        thingTypeName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
        usePrefixAttributeValue: z.stringbool().exactOptional(),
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
      z.object({
        templateBody: z
          .string()
          .regex(/[\s\S]*/)
          .min(0)
          .max(10240)
          .meta({
            description:
              'The provisioning template. See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-w-cert.html">Provisioning Devices That Have Device Certificates</a> for more information.',
          }),
        parameters: z
          .record(z.string(), ValueSchema)
          .meta({
            description:
              'The parameters for provisioning a thing. See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning Templates</a> for more information.',
          })
          .exactOptional(),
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
      z.object({
        billingGroupName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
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
      z.object({
        thingGroupName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        recursive: z.stringbool().exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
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
      z.object({
        topic: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        ruleDisabled: z.stringbool().exactOptional(),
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
      z.object({
        targetType: z
          .enum(['DEFAULT', 'THING_GROUP', 'CLIENT_ID', 'SOURCE_IP', 'PRINCIPAL_ID'])
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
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
      z.object({
        logTarget: z
          .object({
            targetType: z
              .intersection(LogTargetTypeSchema, z.any().meta({ description: 'The target type.' }))
              .exactOptional(),
            targetName: z
              .intersection(LogTargetNameSchema, z.any().meta({ description: 'The target name.' }))
              .exactOptional(),
          })
          .meta({ description: 'A log target.' }),
        logLevel: z
          .enum(['DEBUG', 'INFO', 'ERROR', 'WARN', 'DISABLED'])
          .meta({ description: 'The log level.' }),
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
      z.object({
        startTime: z.iso.datetime({ offset: true }),
        endTime: z.iso.datetime({ offset: true }),
        thingName: z.string().min(1).max(128).exactOptional(),
        securityProfileName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
        behaviorCriteriaType: z.enum(['STATIC', 'STATISTICAL', 'MACHINE_LEARNING']).exactOptional(),
        listSuppressedAlerts: z.stringbool().exactOptional(),
        verificationState: z
          .enum(['FALSE_POSITIVE', 'BENIGN_POSITIVE', 'TRUE_POSITIVE', 'UNKNOWN'])
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .exactOptional(),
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
      z.object({
        violationId: z
          .string()
          .regex(/[a-zA-Z0-9\-]+/)
          .min(1)
          .max(128),
        verificationState: z
          .enum(['FALSE_POSITIVE', 'BENIGN_POSITIVE', 'TRUE_POSITIVE', 'UNKNOWN'])
          .meta({ description: 'The verification state of the violation.' }),
        verificationStateDescription: z
          .string()
          .regex(/[^\p{Cntrl}]*/u)
          .max(1000)
          .meta({
            description:
              'The description of the verification state of the violation (detect alarm).',
          })
          .exactOptional(),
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
      z.object({
        setAsActive: z.stringbool().exactOptional(),
        allowAutoRegistration: z.stringbool().exactOptional(),
        caCertificate: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(65536)
          .meta({ description: 'The PEM of a certificate.' }),
        verificationCertificate: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(65536)
          .meta({ description: 'The PEM of a certificate.' })
          .exactOptional(),
        registrationConfig: z
          .object({
            templateBody: z
              .intersection(TemplateBodySchema, z.any().meta({ description: 'The template body.' }))
              .exactOptional(),
            roleArn: z
              .intersection(RoleArnSchema, z.any().meta({ description: 'The ARN of the role.' }))
              .exactOptional(),
            templateName: z
              .intersection(
                TemplateNameSchema,
                z.any().meta({ description: 'The name of the provisioning template.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The registration configuration.' })
          .exactOptional(),
        tags: z
          .array(TagSchema)
          .meta({
            description:
              '<p>Metadata which can be used to manage the CA certificate.</p> <note> <p>For URI Request parameters use format: ...key1=value1&amp;key2=value2...</p> <p>For the CLI command-line parameter use format: &amp;&amp;tags "key1=value1&amp;key2=value2..."</p> <p>For the cli-input-json file use format: "tags": "key1=value1&amp;key2=value2..."</p> </note>',
          })
          .exactOptional(),
        certificateMode: z
          .enum(['DEFAULT', 'SNI_ONLY'])
          .meta({
            description:
              'Describes the certificate mode in which the Certificate Authority (CA) will be registered. If the <code>verificationCertificate</code> field is not provided, set <code>certificateMode</code> to be <code>SNI_ONLY</code>. If the <code>verificationCertificate</code> field is provided, set <code>certificateMode</code> to be <code>DEFAULT</code>. When <code>certificateMode</code> is not provided, it defaults to <code>DEFAULT</code>. All the device certificates that are registered using this CA will be registered in the same certificate mode as the CA. For more information about certificate mode for device certificates, see <a href="https://docs.aws.amazon.com/iot/latest/apireference/API_CertificateDescription.html#iot-Type-CertificateDescription-certificateMode"> certificate mode</a>. ',
          })
          .exactOptional(),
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
      z.object({
        setAsActive: z.stringbool().exactOptional(),
        certificatePem: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(65536)
          .meta({ description: 'The PEM of a certificate.' }),
        caCertificatePem: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(65536)
          .meta({ description: 'The PEM of a certificate.' })
          .exactOptional(),
        status: z
          .enum([
            'ACTIVE',
            'INACTIVE',
            'REVOKED',
            'PENDING_TRANSFER',
            'REGISTER_INACTIVE',
            'PENDING_ACTIVATION',
          ])
          .meta({
            description:
              'The status of the register certificate request. Valid values that you can use include <code>ACTIVE</code>, <code>INACTIVE</code>, and <code>REVOKED</code>.',
          })
          .exactOptional(),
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
      z.object({
        certificatePem: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(65536)
          .meta({ description: 'The PEM of a certificate.' }),
        status: z
          .enum([
            'ACTIVE',
            'INACTIVE',
            'REVOKED',
            'PENDING_TRANSFER',
            'REGISTER_INACTIVE',
            'PENDING_ACTIVATION',
          ])
          .meta({ description: 'The status of the register certificate request.' })
          .exactOptional(),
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
      z.object({
        certificateId: z
          .string()
          .regex(/(0x)?[a-fA-F0-9]+/)
          .length(64),
        rejectReason: z
          .string()
          .regex(/[\s\S]*/)
          .max(128)
          .meta({ description: 'The reason the certificate transfer was rejected.' })
          .exactOptional(),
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
      z.object({
        billingGroupName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the billing group.' })
          .exactOptional(),
        billingGroupArn: z
          .string()
          .meta({ description: 'The ARN of the billing group.' })
          .exactOptional(),
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the thing to be removed from the billing group.' })
          .exactOptional(),
        thingArn: z
          .string()
          .meta({ description: 'The ARN of the thing to be removed from the billing group.' })
          .exactOptional(),
      }),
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
      z.object({
        thingGroupName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({ description: 'The group name.' })
          .exactOptional(),
        thingGroupArn: z.string().meta({ description: 'The group ARN.' }).exactOptional(),
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({ description: 'The name of the thing to remove from the group.' })
          .exactOptional(),
        thingArn: z
          .string()
          .meta({ description: 'The ARN of the thing to remove from the group.' })
          .exactOptional(),
      }),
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
      z.object({
        indexName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({ description: 'The search index name.' })
          .exactOptional(),
        queryString: z
          .string()
          .min(1)
          .meta({
            description:
              'The search query string. For more information about the search query syntax, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/query-syntax.html">Query syntax</a>.',
          }),
        nextToken: z
          .string()
          .meta({
            description:
              'The token used to get the next set of results, or <code>null</code> if there are no additional results.',
          })
          .exactOptional(),
        maxResults: z
          .int()
          .min(1)
          .max(500)
          .meta({ description: 'The maximum number of results to return at one time.' })
          .exactOptional(),
        queryVersion: z.string().meta({ description: 'The query version.' }).exactOptional(),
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
      z.object({
        targetCheckNames: z
          .array(AuditCheckNameSchema)
          .meta({
            description:
              'Which checks are performed during the audit. The checks you specify must be enabled for your account or an exception occurs. Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.',
          }),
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
    .input(z.object({ taskId: z.string().max(40) }))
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
      z.object({
        resourceArn: z.string().meta({ description: 'The ARN of the resource.' }),
        tags: z
          .array(TagSchema)
          .meta({ description: 'The new or modified tags for the resource.' }),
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
      z.object({
        clientId: z.string().exactOptional(),
        principal: z
          .string()
          .meta({
            description:
              'The principal. Valid principals are CertificateArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:cert/<i>certificateId</i>), thingGroupArn (arn:aws:iot:<i>region</i>:<i>accountId</i>:thinggroup/<i>groupName</i>) and CognitoId (<i>region</i>:<i>id</i>).',
          })
          .exactOptional(),
        cognitoIdentityPoolId: z
          .string()
          .meta({ description: 'The Cognito identity pool ID.' })
          .exactOptional(),
        authInfos: z
          .array(AuthInfoSchema)
          .min(1)
          .max(10)
          .meta({
            description:
              'A list of authorization info objects. Simulating authorization will create a response for each <code>authInfo</code> object in the list.',
          }),
        policyNamesToAdd: z
          .array(PolicyNameSchema)
          .meta({
            description:
              'When testing custom authorization, the policies specified here are treated as if they are attached to the principal being authorized.',
          })
          .exactOptional(),
        policyNamesToSkip: z
          .array(PolicyNameSchema)
          .meta({
            description:
              'When testing custom authorization, the policies specified here are treated as if they are not attached to the principal being authorized.',
          })
          .exactOptional(),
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
      z.object({
        authorizerName: z
          .string()
          .regex(/[\w=,@-]+/)
          .min(1)
          .max(128),
        token: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(6144)
          .meta({ description: 'The token returned by your custom authentication service.' })
          .exactOptional(),
        tokenSignature: z
          .string()
          .regex(/[A-Za-z0-9+\/]+={0,2}/)
          .min(1)
          .max(2560)
          .meta({
            description:
              "The signature made with the token and your custom authentication service's private key. This value must be Base-64-encoded.",
          })
          .exactOptional(),
        httpContext: z
          .object({
            headers: z
              .intersection(
                HttpHeadersSchema,
                z
                  .any()
                  .meta({
                    description: 'The header keys and values in an HTTP authorization request.',
                  }),
              )
              .exactOptional(),
            queryString: z
              .intersection(
                HttpQueryStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The query string keys and values in an HTTP authorization request.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Specifies the HTTP context to use for the test authorizer request.',
          })
          .exactOptional(),
        mqttContext: z
          .object({
            username: z
              .intersection(
                MqttUsernameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The value of the <code>username</code> key in an MQTT authorization request.',
                  }),
              )
              .exactOptional(),
            password: z
              .intersection(
                MqttPasswordSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The value of the <code>password</code> key in an MQTT authorization request.',
                  }),
              )
              .exactOptional(),
            clientId: z
              .intersection(
                MqttClientIdSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The value of the <code>clientId</code> key in an MQTT authorization request.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Specifies the MQTT context to use for the test authorizer request',
          })
          .exactOptional(),
        tlsContext: z
          .object({
            serverName: z
              .intersection(
                ServerNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The value of the <code>serverName</code> key in a TLS authorization request.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Specifies the TLS context to use for the test authorizer request.',
          })
          .exactOptional(),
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
      z.object({
        certificateId: z
          .string()
          .regex(/(0x)?[a-fA-F0-9]+/)
          .length(64),
        targetAwsAccount: z
          .string()
          .regex(/[0-9]+/)
          .length(12),
        transferMessage: z
          .string()
          .regex(/[\s\S]*/)
          .max(128)
          .meta({ description: 'The transfer message.' })
          .exactOptional(),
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
      z.object({
        resourceArn: z.string().meta({ description: 'The ARN of the resource.' }),
        tagKeys: z
          .array(TagKeySchema)
          .meta({ description: 'A list of the keys of the tags to be removed from the resource.' }),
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
      z.object({
        checkName: z
          .string()
          .meta({
            description:
              'An audit check name. Checks must be enabled for your account. (Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or use <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.)',
          }),
        resourceIdentifier: z
          .object({
            deviceCertificateId: z
              .intersection(
                CertificateIdSchema,
                z
                  .any()
                  .meta({ description: 'The ID of the certificate attached to the resource.' }),
              )
              .exactOptional(),
            caCertificateId: z
              .intersection(
                CertificateIdSchema,
                z
                  .any()
                  .meta({
                    description: 'The ID of the CA certificate used to authorize the certificate.',
                  }),
              )
              .exactOptional(),
            cognitoIdentityPoolId: z
              .intersection(
                CognitoIdentityPoolIdSchema,
                z.any().meta({ description: 'The ID of the Amazon Cognito identity pool.' }),
              )
              .exactOptional(),
            clientId: z
              .intersection(ClientIdSchema, z.any().meta({ description: 'The client ID.' }))
              .exactOptional(),
            policyVersionIdentifier: z
              .intersection(
                PolicyVersionIdentifierSchema,
                z
                  .any()
                  .meta({ description: 'The version of the policy associated with the resource.' }),
              )
              .exactOptional(),
            account: z
              .intersection(
                AwsAccountIdSchema,
                z.any().meta({ description: 'The account with which the resource is associated.' }),
              )
              .exactOptional(),
            iamRoleArn: z
              .intersection(
                RoleArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the IAM role that has overly permissive actions.',
                  }),
              )
              .exactOptional(),
            roleAliasArn: z
              .intersection(
                RoleAliasArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The ARN of the role alias that has overly permissive actions.',
                  }),
              )
              .exactOptional(),
            issuerCertificateIdentifier: z
              .intersection(
                IssuerCertificateIdentifierSchema,
                z.any().meta({ description: 'The issuer certificate identifier.' }),
              )
              .exactOptional(),
            deviceCertificateArn: z
              .intersection(
                CertificateArnSchema,
                z.any().meta({ description: 'The ARN of the identified device certificate.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information that identifies the noncompliant resource.' }),
        expirationDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              ' The expiration date (epoch timestamp in seconds) that you want the suppression to adhere to. ',
          })
          .exactOptional(),
        suppressIndefinitely: z
          .boolean()
          .meta({
            description: ' Indicates whether a suppression should exist indefinitely or not. ',
          })
          .exactOptional(),
        description: z
          .string()
          .regex(/[\p{Graph}\x20]*/u)
          .max(1000)
          .meta({ description: ' The description of the audit suppression. ' })
          .exactOptional(),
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
      z.object({
        certificateId: z
          .string()
          .regex(/(0x)?[a-fA-F0-9]+/)
          .length(64),
        newStatus: z.enum([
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
      z.object({
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .meta({ description: 'The thing whose group memberships will be updated.' })
          .exactOptional(),
        thingGroupsToAdd: z
          .array(ThingGroupNameSchema)
          .meta({ description: 'The groups to which the thing will be added.' })
          .exactOptional(),
        thingGroupsToRemove: z
          .array(ThingGroupNameSchema)
          .meta({ description: 'The groups from which the thing will be removed.' })
          .exactOptional(),
        overrideDynamicGroups: z
          .boolean()
          .meta({
            description:
              'Override dynamic thing groups with static thing groups when 10-group limit is reached. If a thing belongs to 10 thing groups, and one or more of those groups are dynamic thing groups, adding a thing to a static group removes the thing from the last dynamic group.',
          })
          .exactOptional(),
      }),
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
      z.object({
        behaviors: z
          .array(BehaviorSchema)
          .max(100)
          .meta({
            description:
              'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
          }),
      }),
    )
    .output(ValidateSecurityProfileBehaviorsResponseSchema),
}
