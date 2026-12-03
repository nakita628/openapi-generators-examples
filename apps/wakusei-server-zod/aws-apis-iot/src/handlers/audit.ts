import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      taskId: z
        .string()
        .regex(/[a-zA-Z0-9_-]+/)
        .min(1)
        .max(128),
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
    z.object({
      taskId: z
        .string()
        .regex(/[a-zA-Z0-9\-]+/)
        .min(1)
        .max(40),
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
              z.any().meta({ description: 'The ID of the certificate attached to the resource.' }),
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
    z.object({
      scheduledAuditName: z
        .string()
        .regex(/[a-zA-Z0-9_-]+/)
        .min(1)
        .max(128),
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
    z.object({
      scheduledAuditName: z
        .string()
        .regex(/[a-zA-Z0-9_-]+/)
        .min(1)
        .max(128),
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
  .input(z.object({ deleteScheduledAudits: z.stringbool().exactOptional() }))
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
              z.any().meta({ description: 'The ID of the certificate attached to the resource.' }),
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
    z.object({
      findingId: z
        .string()
        .regex(/[a-zA-Z0-9_-]+/)
        .min(1)
        .max(128),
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
    z.object({
      taskId: z
        .string()
        .regex(/[a-zA-Z0-9_-]+/)
        .min(1)
        .max(128),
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
              z.any().meta({ description: 'The ID of the certificate attached to the resource.' }),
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
    z.object({
      taskId: z
        .string()
        .regex(/[a-zA-Z0-9\-]+/)
        .min(1)
        .max(40),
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
              z.any().meta({ description: 'The ID of the certificate attached to the resource.' }),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      startTime: z.iso.datetime({ offset: true }),
      endTime: z.iso.datetime({ offset: true }),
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
              z.any().meta({ description: 'The ID of the certificate attached to the resource.' }),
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
    z.object({
      startTime: z.iso.datetime({ offset: true }),
      endTime: z.iso.datetime({ offset: true }),
      taskType: z.enum(['ON_DEMAND_AUDIT_TASK', 'SCHEDULED_AUDIT_TASK']).exactOptional(),
      taskStatus: z.enum(['IN_PROGRESS', 'COMPLETED', 'FAILED', 'CANCELED']).exactOptional(),
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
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
    z.object({
      findingId: z
        .string()
        .regex(/[a-zA-Z0-9_-]+/)
        .min(1)
        .max(128),
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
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
    z.object({
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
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
    z.object({
      targetCheckNames: z
        .array(AuditCheckNameSchema)
        .meta({
          description:
            'Which checks are performed during the audit. The checks you specify must be enabled for your account or an exception occurs. Use <code>DescribeAccountAuditConfiguration</code> to see the list of all checks, including those that are enabled or <code>UpdateAccountAuditConfiguration</code> to select which checks are enabled.',
        }),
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
              z.any().meta({ description: 'The ID of the certificate attached to the resource.' }),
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
  .output(UpdateAuditSuppressionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
