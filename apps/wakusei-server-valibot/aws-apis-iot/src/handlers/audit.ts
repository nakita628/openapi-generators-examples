import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AuditCheckConfigurationSchema,
  AuditCheckNameSchema,
  AuditCheckToReasonCodeFilterSchema,
  AuditNotificationTargetSchema,
  AuditTaskIdSchema,
  AwsAccountIdSchema,
  CancelAuditMitigationActionsTaskResponseSchema,
  CancelAuditTaskResponseSchema,
  CertificateArnSchema,
  CertificateIdSchema,
  ClientIdSchema,
  CognitoIdentityPoolIdSchema,
  CreateAuditSuppressionResponseSchema,
  CreateScheduledAuditResponseSchema,
  DeleteAccountAuditConfigurationResponseSchema,
  DeleteAuditSuppressionResponseSchema,
  DeleteScheduledAuditResponseSchema,
  DescribeAccountAuditConfigurationResponseSchema,
  DescribeAuditFindingResponseSchema,
  DescribeAuditMitigationActionsTaskResponseSchema,
  DescribeAuditSuppressionResponseSchema,
  DescribeAuditTaskResponseSchema,
  DescribeScheduledAuditResponseSchema,
  FindingIdsSchema,
  IssuerCertificateIdentifierSchema,
  ListAuditFindingsResponseSchema,
  ListAuditMitigationActionsExecutionsResponseSchema,
  ListAuditMitigationActionsTasksResponseSchema,
  ListAuditSuppressionsResponseSchema,
  ListAuditTasksResponseSchema,
  ListRelatedResourcesForAuditFindingResponseSchema,
  ListScheduledAuditsResponseSchema,
  MitigationActionNameListSchema,
  PolicyVersionIdentifierSchema,
  RoleAliasArnSchema,
  RoleArnSchema,
  StartAuditMitigationActionsTaskResponseSchema,
  StartOnDemandAuditTaskResponseSchema,
  TagSchema,
  UpdateAccountAuditConfigurationResponseSchema,
  UpdateAuditSuppressionResponseSchema,
  UpdateScheduledAuditResponseSchema,
} from '../components'

export const putAuditMitigationactionsTasksTaskIdCancel = os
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
  .output(CancelAuditMitigationActionsTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAuditTasksTaskIdCancel = os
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
  .output(CancelAuditTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuditSuppressionsCreate = os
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
              v.pipe(v.any(), v.description('The ID of the certificate attached to the resource.')),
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
              v.pipe(v.any(), v.description('The account with which the resource is associated.')),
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
  .output(CreateAuditSuppressionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuditScheduledauditsScheduledAuditName = os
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
  .output(DescribeScheduledAuditResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuditScheduledauditsScheduledAuditName = os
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
  .output(CreateScheduledAuditResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuditScheduledauditsScheduledAuditName = os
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
  .output(DeleteScheduledAuditResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAuditScheduledauditsScheduledAuditName = os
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
  .output(UpdateScheduledAuditResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuditConfiguration = os
  .route({
    method: 'GET',
    path: '/audit/configuration',
    description:
      '<p>Gets information about the Device Defender audit settings for this account. Settings include how audit notifications are sent and which audit checks are enabled or disabled.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeAccountAuditConfiguration</a> action.</p>',
    successDescription: 'Success',
  })
  .output(DescribeAccountAuditConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuditConfiguration = os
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
  .output(DeleteAccountAuditConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAuditConfiguration = os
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
  .output(UpdateAccountAuditConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuditSuppressionsDelete = os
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
              v.pipe(v.any(), v.description('The ID of the certificate attached to the resource.')),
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
              v.pipe(v.any(), v.description('The account with which the resource is associated.')),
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
  .output(DeleteAuditSuppressionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuditFindingsFindingId = os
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
  .output(DescribeAuditFindingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuditMitigationactionsTasksTaskId = os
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
  .output(DescribeAuditMitigationActionsTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuditMitigationactionsTasksTaskId = os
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
  .output(StartAuditMitigationActionsTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuditSuppressionsDescribe = os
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
              v.pipe(v.any(), v.description('The ID of the certificate attached to the resource.')),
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
              v.pipe(v.any(), v.description('The account with which the resource is associated.')),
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
  .output(DescribeAuditSuppressionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuditTasksTaskId = os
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
  .output(DescribeAuditTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuditFindings = os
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
  .output(ListAuditFindingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuditMitigationactionsExecutionsTaskIdFindingId = os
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
  .output(ListAuditMitigationActionsExecutionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuditMitigationactionsTasksStartTimeEndTime = os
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
  .output(ListAuditMitigationActionsTasksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuditSuppressionsList = os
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
  .output(ListAuditSuppressionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuditTasksStartTimeEndTime = os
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
  .output(ListAuditTasksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuditRelatedResourcesFindingId = os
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
  .output(ListRelatedResourcesForAuditFindingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuditScheduledaudits = os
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
  .output(ListScheduledAuditsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuditTasks = os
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
  .output(StartOnDemandAuditTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAuditSuppressionsUpdate = os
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
              v.pipe(v.any(), v.description('The ID of the certificate attached to the resource.')),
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
              v.pipe(v.any(), v.description('The account with which the resource is associated.')),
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
  .output(UpdateAuditSuppressionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
