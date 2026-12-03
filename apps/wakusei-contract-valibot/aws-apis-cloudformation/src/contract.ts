import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AccountFilterTypeSchema,
  AccountListSchema,
  AccountSchema,
  AccountsUrlSchema,
  AutoDeploymentNullableSchema,
  CapabilitySchema,
  CategorySchema,
  FailureToleranceCountSchema,
  FailureTolerancePercentageSchema,
  LogGroupNameSchema,
  LogicalResourceIdSchema,
  ManagedExecutionNullableSchema,
  MaxConcurrentCountSchema,
  MaxConcurrentPercentageSchema,
  MonitoringTimeInMinutesSchema,
  NotificationARNSchema,
  OperationResultFilterSchema,
  OrganizationalUnitIdListSchema,
  OrganizationalUnitIdSchema,
  ParameterSchema,
  PublisherIdSchema,
  RegionConcurrencyTypeSchema,
  RegionListSchema,
  RegionSchema,
  ResourceToImportSchema,
  ResourceToSkipSchema,
  ResourceTypeSchema,
  RetainStacksOnAccountRemovalNullableSchema,
  RoleArnSchema,
  RollbackTriggersSchema,
  StackIdSchema,
  StackInstanceFilterSchema,
  StackResourceDriftStatusSchema,
  StackStatusSchema,
  TagSchema,
  TreatUnrecognizedResourceTypesAsWarningsSchema,
  TypeConfigurationIdentifierSchema,
  TypeNamePrefixSchema,
} from './components'

export const contract = {
  getActionActivateOrganizationsAccess: oc
    .route({
      method: 'GET',
      path: '/#Action=ActivateOrganizationsAccess',
      description:
        'Activate trusted access with Organizations. With trusted access between StackSets and Organizations activated, the management account has permissions to create and manage StackSets for your organization.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('ActivateOrganizationsAccess'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionActivateOrganizationsAccess: oc
    .route({
      method: 'POST',
      path: '/#Action=ActivateOrganizationsAccess',
      description:
        'Activate trusted access with Organizations. With trusted access between StackSets and Organizations activated, the management account has permissions to create and manage StackSets for your organization.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('ActivateOrganizationsAccess'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  getActionActivateType: oc
    .route({
      method: 'GET',
      path: '/#Action=ActivateType',
      description:
        '<p>Activates a public third-party extension, making it available for use in stack templates. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html">Using public extensions</a> in the <i>CloudFormation User Guide</i>.</p> <p>Once you have activated a public third-party extension in your account and Region, use <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_SetTypeConfiguration.html">SetTypeConfiguration</a> to specify configuration properties for the extension. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
        PublicTypeArn: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}::type\/.+\/[0-9a-zA-Z]{12,40}\/.+/,
            ),
            v.maxCodePoints(1024),
          ),
        ),
        PublisherId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[0-9a-zA-Z]{12,40}/),
            v.minCodePoints(1),
            v.maxCodePoints(40),
          ),
        ),
        TypeName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
            v.minCodePoints(10),
            v.maxCodePoints(204),
          ),
        ),
        TypeNameAlias: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
            v.minCodePoints(10),
            v.maxCodePoints(204),
          ),
        ),
        AutoUpdate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        LoggingConfig: v.optional(
          v.pipe(
            v.object({
              LogRoleArn: v.intersect([
                RoleArnSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Amazon Resource Name (ARN) of the role that CloudFormation should assume when sending log entries to CloudWatch Logs.',
                  ),
                ),
              ]),
              LogGroupName: v.intersect([
                LogGroupNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "The Amazon CloudWatch Logs group to which CloudFormation sends error logging information when invoking the extension's handlers.",
                  ),
                ),
              ]),
            }),
            v.description('Contains logging configuration information for an extension.'),
          ),
        ),
        ExecutionRoleArn: v.optional(
          v.pipe(
            v.string(),
            v.regex(/arn:.+:iam::[0-9]{12}:role\/.+/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
        ),
        VersionBump: v.optional(v.picklist(['MAJOR', 'MINOR'])),
        MajorVersion: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100000),
          ),
        ),
        Action: v.literal('ActivateType'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionActivateType: oc
    .route({
      method: 'POST',
      path: '/#Action=ActivateType',
      description:
        '<p>Activates a public third-party extension, making it available for use in stack templates. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html">Using public extensions</a> in the <i>CloudFormation User Guide</i>.</p> <p>Once you have activated a public third-party extension in your account and Region, use <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_SetTypeConfiguration.html">SetTypeConfiguration</a> to specify configuration properties for the extension. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('ActivateType'), Version: v.literal('2010-05-15') })),
  getActionBatchDescribeTypeConfigurations: oc
    .route({
      method: 'GET',
      path: '/#Action=BatchDescribeTypeConfigurations',
      description:
        '<p>Returns configuration data for the specified CloudFormation extensions, from the CloudFormation registry for the account and Region.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TypeConfigurationIdentifiers: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TypeConfigurationIdentifierSchema),
          v.minLength(1),
        ),
        Action: v.literal('BatchDescribeTypeConfigurations'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionBatchDescribeTypeConfigurations: oc
    .route({
      method: 'POST',
      path: '/#Action=BatchDescribeTypeConfigurations',
      description:
        '<p>Returns configuration data for the specified CloudFormation extensions, from the CloudFormation registry for the account and Region.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('BatchDescribeTypeConfigurations'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  getActionCancelUpdateStack: oc
    .route({
      method: 'GET',
      path: '/#Action=CancelUpdateStack',
      description:
        '<p>Cancels an update on the specified stack. If the call completes successfully, the stack rolls back the update and reverts to the previous stack configuration.</p> <note> <p>You can cancel only stacks that are in the <code>UPDATE_IN_PROGRESS</code> state.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackName: v.string(),
        ClientRequestToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
        Action: v.literal('CancelUpdateStack'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionCancelUpdateStack: oc
    .route({
      method: 'POST',
      path: '/#Action=CancelUpdateStack',
      description:
        '<p>Cancels an update on the specified stack. If the call completes successfully, the stack rolls back the update and reverts to the previous stack configuration.</p> <note> <p>You can cancel only stacks that are in the <code>UPDATE_IN_PROGRESS</code> state.</p> </note>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('CancelUpdateStack'), Version: v.literal('2010-05-15') })),
  getActionContinueUpdateRollback: oc
    .route({
      method: 'GET',
      path: '/#Action=ContinueUpdateRollback',
      description:
        "<p>For a specified stack that's in the <code>UPDATE_ROLLBACK_FAILED</code> state, continues rolling it back to the <code>UPDATE_ROLLBACK_COMPLETE</code> state. Depending on the cause of the failure, you can manually <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html#troubleshooting-errors-update-rollback-failed\"> fix the error</a> and continue the rollback. By continuing the rollback, you can return your stack to a working state (the <code>UPDATE_ROLLBACK_COMPLETE</code> state), and then try to update the stack again.</p> <p>A stack goes into the <code>UPDATE_ROLLBACK_FAILED</code> state when CloudFormation can't roll back all changes after a failed stack update. For example, you might have a stack that's rolling back to an old database instance that was deleted outside of CloudFormation. Because CloudFormation doesn't know the database was deleted, it assumes that the database instance still exists and attempts to roll back to it, causing the update rollback to fail.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackName: v.pipe(
          v.string(),
          v.regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/),
          v.minCodePoints(1),
        ),
        RoleARN: v.optional(v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))),
        ResourcesToSkip: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ResourceToSkipSchema),
          ),
        ),
        ClientRequestToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
        Action: v.literal('ContinueUpdateRollback'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionContinueUpdateRollback: oc
    .route({
      method: 'POST',
      path: '/#Action=ContinueUpdateRollback',
      description:
        "<p>For a specified stack that's in the <code>UPDATE_ROLLBACK_FAILED</code> state, continues rolling it back to the <code>UPDATE_ROLLBACK_COMPLETE</code> state. Depending on the cause of the failure, you can manually <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html#troubleshooting-errors-update-rollback-failed\"> fix the error</a> and continue the rollback. By continuing the rollback, you can return your stack to a working state (the <code>UPDATE_ROLLBACK_COMPLETE</code> state), and then try to update the stack again.</p> <p>A stack goes into the <code>UPDATE_ROLLBACK_FAILED</code> state when CloudFormation can't roll back all changes after a failed stack update. For example, you might have a stack that's rolling back to an old database instance that was deleted outside of CloudFormation. Because CloudFormation doesn't know the database was deleted, it assumes that the database instance still exists and attempts to roll back to it, causing the update rollback to fail.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('ContinueUpdateRollback'), Version: v.literal('2010-05-15') }),
    ),
  getActionCreateChangeSet: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateChangeSet',
      description:
        "<p>Creates a list of changes that will be applied to a stack so that you can review the changes before executing them. You can create a change set for a stack that doesn't exist or an existing stack. If you create a change set for a stack that doesn't exist, the change set shows all of the resources that CloudFormation will create. If you create a change set for an existing stack, CloudFormation compares the stack's information with the information that you submit in the change set and lists the differences. Use change sets to understand which resources CloudFormation will create or change, and how it will change resources in an existing stack, before you create or update a stack.</p> <p>To create a change set for a stack that doesn't exist, for the <code>ChangeSetType</code> parameter, specify <code>CREATE</code>. To create a change set for an existing stack, specify <code>UPDATE</code> for the <code>ChangeSetType</code> parameter. To create a change set for an import operation, specify <code>IMPORT</code> for the <code>ChangeSetType</code> parameter. After the <code>CreateChangeSet</code> call successfully completes, CloudFormation starts creating the change set. To check the status of the change set or to review it, use the <a>DescribeChangeSet</a> action.</p> <p>When you are satisfied with the changes the change set will make, execute the change set by using the <a>ExecuteChangeSet</a> action. CloudFormation doesn't make changes until you execute the change set.</p> <p>To create a change set for the entire stack hierarchy, set <code>IncludeNestedStacks</code> to <code>True</code>.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackName: v.pipe(
          v.string(),
          v.regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/),
          v.minCodePoints(1),
        ),
        TemplateBody: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        TemplateURL: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        UsePreviousTemplate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Parameters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ParameterSchema),
          ),
        ),
        Capabilities: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CapabilitySchema),
          ),
        ),
        ResourceTypes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ResourceTypeSchema),
          ),
        ),
        RoleARN: v.optional(v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))),
        RollbackConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                RollbackTriggers: v.intersect([
                  RollbackTriggersSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>The triggers to monitor during stack creation or update actions.</p> <p>By default, CloudFormation saves the rollback triggers specified for a stack and applies them to any subsequent update operations for the stack, unless you specify otherwise. If you do specify rollback triggers for this parameter, those triggers replace any list of triggers previously specified for the stack. This means:</p> <ul> <li> <p>To use the rollback triggers previously specified for this stack, if any, don't specify this parameter.</p> </li> <li> <p>To specify new or updated rollback triggers, you must specify <i>all</i> the triggers that you want used for this stack, even triggers you've specified before (for example, when creating the stack or during a previous stack update). Any triggers that you don't include in the updated list of triggers are no longer applied to the stack.</p> </li> <li> <p>To remove all currently specified triggers, specify an empty list for this parameter.</p> </li> </ul> <p>If a specified trigger is missing, the entire stack operation fails and is rolled back.</p>",
                    ),
                  ),
                ]),
                MonitoringTimeInMinutes: v.intersect([
                  MonitoringTimeInMinutesSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The amount of time, in minutes, during which CloudFormation should monitor all the rollback triggers after the stack creation or update operation deploys all necessary resources.</p> <p>The default is 0 minutes.</p> <p>If you specify a monitoring period but don\'t specify any rollback triggers, CloudFormation still waits the specified period of time before cleaning up old resources after update operations. You can use this monitoring period to perform any manual stack validation desired, and manually cancel the stack creation or update (using <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CancelUpdateStack.html">CancelUpdateStack</a>, for example) as necessary.</p> <p>If you specify 0 for this parameter, CloudFormation still monitors the specified rollback triggers during stack creation and update operations. Then, for update operations, it begins disposing of old resources immediately once the operation completes.</p>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>Structure containing the rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.</p> <p>Rollback triggers enable you to have CloudFormation monitor the state of your application during stack creation and updating, and to roll back that operation if the application breaches the threshold of any of the alarms you\'ve specified. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-rollback-triggers.html">Monitor and Roll Back Stack Operations</a>.</p>',
            ),
          ),
        ),
        NotificationARNs: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(NotificationARNSchema),
            v.maxLength(5),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TagSchema),
            v.maxLength(50),
          ),
        ),
        ChangeSetName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z][-a-zA-Z0-9]*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        ClientToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
        Description: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        ChangeSetType: v.optional(v.picklist(['CREATE', 'UPDATE', 'IMPORT'])),
        ResourcesToImport: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ResourceToImportSchema),
            v.maxLength(200),
          ),
        ),
        IncludeNestedStacks: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        OnStackFailure: v.optional(v.picklist(['DO_NOTHING', 'ROLLBACK', 'DELETE'])),
        Action: v.literal('CreateChangeSet'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionCreateChangeSet: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateChangeSet',
      description:
        "<p>Creates a list of changes that will be applied to a stack so that you can review the changes before executing them. You can create a change set for a stack that doesn't exist or an existing stack. If you create a change set for a stack that doesn't exist, the change set shows all of the resources that CloudFormation will create. If you create a change set for an existing stack, CloudFormation compares the stack's information with the information that you submit in the change set and lists the differences. Use change sets to understand which resources CloudFormation will create or change, and how it will change resources in an existing stack, before you create or update a stack.</p> <p>To create a change set for a stack that doesn't exist, for the <code>ChangeSetType</code> parameter, specify <code>CREATE</code>. To create a change set for an existing stack, specify <code>UPDATE</code> for the <code>ChangeSetType</code> parameter. To create a change set for an import operation, specify <code>IMPORT</code> for the <code>ChangeSetType</code> parameter. After the <code>CreateChangeSet</code> call successfully completes, CloudFormation starts creating the change set. To check the status of the change set or to review it, use the <a>DescribeChangeSet</a> action.</p> <p>When you are satisfied with the changes the change set will make, execute the change set by using the <a>ExecuteChangeSet</a> action. CloudFormation doesn't make changes until you execute the change set.</p> <p>To create a change set for the entire stack hierarchy, set <code>IncludeNestedStacks</code> to <code>True</code>.</p>",
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('CreateChangeSet'), Version: v.literal('2010-05-15') })),
  getActionCreateStack: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateStack',
      description:
        'Creates a stack as specified in the template. After the call completes successfully, the stack creation starts. You can check the status of the stack through the <a>DescribeStacks</a> operation.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackName: v.string(),
        TemplateBody: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        TemplateURL: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        Parameters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ParameterSchema),
          ),
        ),
        DisableRollback: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        RollbackConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                RollbackTriggers: v.intersect([
                  RollbackTriggersSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>The triggers to monitor during stack creation or update actions.</p> <p>By default, CloudFormation saves the rollback triggers specified for a stack and applies them to any subsequent update operations for the stack, unless you specify otherwise. If you do specify rollback triggers for this parameter, those triggers replace any list of triggers previously specified for the stack. This means:</p> <ul> <li> <p>To use the rollback triggers previously specified for this stack, if any, don't specify this parameter.</p> </li> <li> <p>To specify new or updated rollback triggers, you must specify <i>all</i> the triggers that you want used for this stack, even triggers you've specified before (for example, when creating the stack or during a previous stack update). Any triggers that you don't include in the updated list of triggers are no longer applied to the stack.</p> </li> <li> <p>To remove all currently specified triggers, specify an empty list for this parameter.</p> </li> </ul> <p>If a specified trigger is missing, the entire stack operation fails and is rolled back.</p>",
                    ),
                  ),
                ]),
                MonitoringTimeInMinutes: v.intersect([
                  MonitoringTimeInMinutesSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The amount of time, in minutes, during which CloudFormation should monitor all the rollback triggers after the stack creation or update operation deploys all necessary resources.</p> <p>The default is 0 minutes.</p> <p>If you specify a monitoring period but don\'t specify any rollback triggers, CloudFormation still waits the specified period of time before cleaning up old resources after update operations. You can use this monitoring period to perform any manual stack validation desired, and manually cancel the stack creation or update (using <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CancelUpdateStack.html">CancelUpdateStack</a>, for example) as necessary.</p> <p>If you specify 0 for this parameter, CloudFormation still monitors the specified rollback triggers during stack creation and update operations. Then, for update operations, it begins disposing of old resources immediately once the operation completes.</p>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>Structure containing the rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.</p> <p>Rollback triggers enable you to have CloudFormation monitor the state of your application during stack creation and updating, and to roll back that operation if the application breaches the threshold of any of the alarms you\'ve specified. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-rollback-triggers.html">Monitor and Roll Back Stack Operations</a>.</p>',
            ),
          ),
        ),
        TimeoutInMinutes: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
        NotificationARNs: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(NotificationARNSchema),
            v.maxLength(5),
          ),
        ),
        Capabilities: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CapabilitySchema),
          ),
        ),
        ResourceTypes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ResourceTypeSchema),
          ),
        ),
        RoleARN: v.optional(v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))),
        OnFailure: v.optional(v.picklist(['DO_NOTHING', 'ROLLBACK', 'DELETE'])),
        StackPolicyBody: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384))),
        StackPolicyURL: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1350))),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TagSchema),
            v.maxLength(50),
          ),
        ),
        ClientRequestToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
        EnableTerminationProtection: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        RetainExceptOnCreate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('CreateStack'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionCreateStack: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateStack',
      description:
        'Creates a stack as specified in the template. After the call completes successfully, the stack creation starts. You can check the status of the stack through the <a>DescribeStacks</a> operation.',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('CreateStack'), Version: v.literal('2010-05-15') })),
  getActionCreateStackInstances: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateStackInstances',
      description:
        'Creates stack instances for the specified accounts, within the specified Amazon Web Services Regions. A stack instance refers to a stack in a specific account and Region. You must specify at least one value for either <code>Accounts</code> or <code>DeploymentTargets</code>, and you must specify at least one value for <code>Regions</code>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackSetName: v.string(),
        Accounts: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AccountSchema),
          ),
        ),
        DeploymentTargets: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Accounts: v.intersect([
                  AccountListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The names of one or more Amazon Web Services accounts for which you want to deploy stack set updates.',
                    ),
                  ),
                ]),
                AccountsUrl: v.intersect([
                  AccountsUrlSchema,
                  v.pipe(
                    v.any(),
                    v.description('Returns the value of the <code>AccountsUrl</code> property.'),
                  ),
                ]),
                OrganizationalUnitIds: v.intersect([
                  OrganizationalUnitIdListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The organization root ID or organizational unit (OU) IDs to which StackSets deploys.',
                    ),
                  ),
                ]),
                AccountFilterType: v.intersect([
                  AccountFilterTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Limit deployment targets to individual accounts or include additional accounts with provided OUs.</p> <p>The following is a list of possible values for the <code>AccountFilterType</code> operation.</p> <ul> <li> <p> <code>INTERSECTION</code>: StackSets deploys to the accounts specified in <code>Accounts</code> parameter. </p> </li> <li> <p> <code>DIFFERENCE</code>: StackSets excludes the accounts specified in <code>Accounts</code> parameter. This enables user to avoid certain accounts within an OU such as suspended accounts.</p> </li> <li> <p> <code>UNION</code>: StackSets includes additional accounts deployment targets. </p> <p>This is the default value if <code>AccountFilterType</code> is not provided. This enables user to update an entire OU and individual accounts from a different OU in one request, which used to be two separate requests.</p> </li> <li> <p> <code>NONE</code>: Deploys to all the accounts in specified organizational units (OU).</p> </li> </ul>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              "<p>[Service-managed permissions] The Organizations accounts to which StackSets deploys. StackSets doesn't deploy stack instances to the organization management account, even if the organization management account is in your organization or in an OU in your organization.</p> <p>For update operations, you can specify either <code>Accounts</code> or <code>OrganizationalUnitIds</code>. For create and delete operations, specify <code>OrganizationalUnitIds</code>.</p>",
            ),
          ),
        ),
        Regions: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(RegionSchema),
        ),
        ParameterOverrides: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ParameterSchema),
          ),
        ),
        OperationPreferences: v.optional(
          v.pipe(
            v.partial(
              v.object({
                RegionConcurrencyType: v.intersect([
                  RegionConcurrencyTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
                    ),
                  ),
                ]),
                RegionOrder: v.intersect([
                  RegionListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The order of the Regions where you want to perform the stack operation.',
                    ),
                  ),
                ]),
                FailureToleranceCount: v.intersect([
                  FailureToleranceCountSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
                    ),
                  ),
                ]),
                FailureTolerancePercentage: v.intersect([
                  FailureTolerancePercentageSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
                    ),
                  ),
                ]),
                MaxConcurrentCount: v.intersect([
                  MaxConcurrentCountSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
                    ),
                  ),
                ]),
                MaxConcurrentPercentage: v.intersect([
                  MaxConcurrentPercentageSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
            ),
          ),
        ),
        OperationId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
        CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
        Action: v.literal('CreateStackInstances'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionCreateStackInstances: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateStackInstances',
      description:
        'Creates stack instances for the specified accounts, within the specified Amazon Web Services Regions. A stack instance refers to a stack in a specific account and Region. You must specify at least one value for either <code>Accounts</code> or <code>DeploymentTargets</code>, and you must specify at least one value for <code>Regions</code>.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('CreateStackInstances'), Version: v.literal('2010-05-15') }),
    ),
  getActionCreateStackSet: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateStackSet',
      description: 'Creates a stack set.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackSetName: v.string(),
        Description: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        TemplateBody: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        TemplateURL: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        StackId: v.optional(v.string()),
        Parameters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ParameterSchema),
          ),
        ),
        Capabilities: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CapabilitySchema),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TagSchema),
            v.maxLength(50),
          ),
        ),
        AdministrationRoleARN: v.optional(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        ),
        ExecutionRoleName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z_0-9+=,.@-]+/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
        ),
        PermissionModel: v.optional(v.picklist(['SERVICE_MANAGED', 'SELF_MANAGED'])),
        AutoDeployment: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Enabled: v.intersect([
                  AutoDeploymentNullableSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'If set to <code>true</code>, StackSets automatically deploys additional stack instances to Organizations accounts that are added to a target organization or organizational unit (OU) in the specified Regions. If an account is removed from a target organization or OU, StackSets deletes stack instances from the account in the specified Regions.',
                    ),
                  ),
                ]),
                RetainStacksOnAccountRemoval: v.intersect([
                  RetainStacksOnAccountRemovalNullableSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'If set to <code>true</code>, stack resources are retained when an account is removed from a target organization or OU. If set to <code>false</code>, stack resources are deleted. Specify only if <code>Enabled</code> is set to <code>True</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '[Service-managed permissions] Describes whether StackSets automatically deploys to Organizations accounts that are added to a target organization or organizational unit (OU).',
            ),
          ),
        ),
        CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
        ClientRequestToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
        ManagedExecution: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Active: v.intersect([
                  ManagedExecutionNullableSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>When <code>true</code>, StackSets performs non-conflicting operations concurrently and queues conflicting operations. After conflicting operations finish, StackSets starts queued operations in request order.</p> <note> <p>If there are already running or queued operations, StackSets queues all incoming operations even if they are non-conflicting.</p> <p>You can't modify your stack set's execution configuration while there are running or queued operations for that stack set.</p> </note> <p>When <code>false</code> (default), StackSets performs one operation at a time in request order.</p>",
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
            ),
          ),
        ),
        Action: v.literal('CreateStackSet'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionCreateStackSet: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateStackSet',
      description: 'Creates a stack set.',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('CreateStackSet'), Version: v.literal('2010-05-15') })),
  getActionDeactivateOrganizationsAccess: oc
    .route({
      method: 'GET',
      path: '/#Action=DeactivateOrganizationsAccess',
      description:
        'Deactivates trusted access with Organizations. If trusted access is deactivated, the management account does not have permissions to create and manage service-managed StackSets for your organization.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DeactivateOrganizationsAccess'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionDeactivateOrganizationsAccess: oc
    .route({
      method: 'POST',
      path: '/#Action=DeactivateOrganizationsAccess',
      description:
        'Deactivates trusted access with Organizations. If trusted access is deactivated, the management account does not have permissions to create and manage service-managed StackSets for your organization.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DeactivateOrganizationsAccess'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  getActionDeactivateType: oc
    .route({
      method: 'GET',
      path: '/#Action=DeactivateType',
      description:
        "<p>Deactivates a public extension that was previously activated in this account and Region.</p> <p>Once deactivated, an extension can't be used in any CloudFormation operation. This includes stack update operations where the stack template includes the extension, even if no updates are being made to the extension. In addition, deactivated extensions aren't automatically updated if a new version of the extension is released.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        TypeName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
            v.minCodePoints(10),
            v.maxCodePoints(204),
          ),
        ),
        Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
        Arn: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\/.+/,
            ),
            v.maxCodePoints(1024),
          ),
        ),
        Action: v.literal('DeactivateType'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionDeactivateType: oc
    .route({
      method: 'POST',
      path: '/#Action=DeactivateType',
      description:
        "<p>Deactivates a public extension that was previously activated in this account and Region.</p> <p>Once deactivated, an extension can't be used in any CloudFormation operation. This includes stack update operations where the stack template includes the extension, even if no updates are being made to the extension. In addition, deactivated extensions aren't automatically updated if a new version of the extension is released.</p>",
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('DeactivateType'), Version: v.literal('2010-05-15') })),
  getActionDeleteChangeSet: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteChangeSet',
      description:
        '<p>Deletes the specified change set. Deleting change sets ensures that no one executes the wrong change set.</p> <p>If the call successfully completes, CloudFormation successfully deleted the change set.</p> <p>If <code>IncludeNestedStacks</code> specifies <code>True</code> during the creation of the nested change set, then <code>DeleteChangeSet</code> will delete all change sets that belong to the stacks hierarchy and will also delete all change sets for nested stacks with the status of <code>REVIEW_IN_PROGRESS</code>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ChangeSetName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/),
          v.minCodePoints(1),
          v.maxCodePoints(1600),
        ),
        StackName: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/,
            ),
            v.minCodePoints(1),
          ),
        ),
        Action: v.literal('DeleteChangeSet'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionDeleteChangeSet: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteChangeSet',
      description:
        '<p>Deletes the specified change set. Deleting change sets ensures that no one executes the wrong change set.</p> <p>If the call successfully completes, CloudFormation successfully deleted the change set.</p> <p>If <code>IncludeNestedStacks</code> specifies <code>True</code> during the creation of the nested change set, then <code>DeleteChangeSet</code> will delete all change sets that belong to the stacks hierarchy and will also delete all change sets for nested stacks with the status of <code>REVIEW_IN_PROGRESS</code>.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('DeleteChangeSet'), Version: v.literal('2010-05-15') })),
  getActionDeleteStack: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteStack',
      description:
        "Deletes a specified stack. Once the call completes successfully, stack deletion starts. Deleted stacks don't show up in the <a>DescribeStacks</a> operation if the deletion has been completed successfully.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackName: v.string(),
        RetainResources: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(LogicalResourceIdSchema),
          ),
        ),
        RoleARN: v.optional(v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))),
        ClientRequestToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
        Action: v.literal('DeleteStack'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionDeleteStack: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteStack',
      description:
        "Deletes a specified stack. Once the call completes successfully, stack deletion starts. Deleted stacks don't show up in the <a>DescribeStacks</a> operation if the deletion has been completed successfully.",
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('DeleteStack'), Version: v.literal('2010-05-15') })),
  getActionDeleteStackInstances: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteStackInstances',
      description:
        'Deletes stack instances for the specified accounts, in the specified Amazon Web Services Regions.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackSetName: v.string(),
        Accounts: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AccountSchema),
          ),
        ),
        DeploymentTargets: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Accounts: v.intersect([
                  AccountListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The names of one or more Amazon Web Services accounts for which you want to deploy stack set updates.',
                    ),
                  ),
                ]),
                AccountsUrl: v.intersect([
                  AccountsUrlSchema,
                  v.pipe(
                    v.any(),
                    v.description('Returns the value of the <code>AccountsUrl</code> property.'),
                  ),
                ]),
                OrganizationalUnitIds: v.intersect([
                  OrganizationalUnitIdListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The organization root ID or organizational unit (OU) IDs to which StackSets deploys.',
                    ),
                  ),
                ]),
                AccountFilterType: v.intersect([
                  AccountFilterTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Limit deployment targets to individual accounts or include additional accounts with provided OUs.</p> <p>The following is a list of possible values for the <code>AccountFilterType</code> operation.</p> <ul> <li> <p> <code>INTERSECTION</code>: StackSets deploys to the accounts specified in <code>Accounts</code> parameter. </p> </li> <li> <p> <code>DIFFERENCE</code>: StackSets excludes the accounts specified in <code>Accounts</code> parameter. This enables user to avoid certain accounts within an OU such as suspended accounts.</p> </li> <li> <p> <code>UNION</code>: StackSets includes additional accounts deployment targets. </p> <p>This is the default value if <code>AccountFilterType</code> is not provided. This enables user to update an entire OU and individual accounts from a different OU in one request, which used to be two separate requests.</p> </li> <li> <p> <code>NONE</code>: Deploys to all the accounts in specified organizational units (OU).</p> </li> </ul>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              "<p>[Service-managed permissions] The Organizations accounts to which StackSets deploys. StackSets doesn't deploy stack instances to the organization management account, even if the organization management account is in your organization or in an OU in your organization.</p> <p>For update operations, you can specify either <code>Accounts</code> or <code>OrganizationalUnitIds</code>. For create and delete operations, specify <code>OrganizationalUnitIds</code>.</p>",
            ),
          ),
        ),
        Regions: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(RegionSchema),
        ),
        OperationPreferences: v.optional(
          v.pipe(
            v.partial(
              v.object({
                RegionConcurrencyType: v.intersect([
                  RegionConcurrencyTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
                    ),
                  ),
                ]),
                RegionOrder: v.intersect([
                  RegionListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The order of the Regions where you want to perform the stack operation.',
                    ),
                  ),
                ]),
                FailureToleranceCount: v.intersect([
                  FailureToleranceCountSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
                    ),
                  ),
                ]),
                FailureTolerancePercentage: v.intersect([
                  FailureTolerancePercentageSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
                    ),
                  ),
                ]),
                MaxConcurrentCount: v.intersect([
                  MaxConcurrentCountSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
                    ),
                  ),
                ]),
                MaxConcurrentPercentage: v.intersect([
                  MaxConcurrentPercentageSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
            ),
          ),
        ),
        RetainStacks: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        OperationId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
        CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
        Action: v.literal('DeleteStackInstances'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionDeleteStackInstances: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteStackInstances',
      description:
        'Deletes stack instances for the specified accounts, in the specified Amazon Web Services Regions.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('DeleteStackInstances'), Version: v.literal('2010-05-15') }),
    ),
  getActionDeleteStackSet: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteStackSet',
      description:
        'Deletes a stack set. Before you can delete a stack set, all its member stack instances must be deleted. For more information about how to complete this, see <a>DeleteStackInstances</a>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackSetName: v.string(),
        CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
        Action: v.literal('DeleteStackSet'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionDeleteStackSet: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteStackSet',
      description:
        'Deletes a stack set. Before you can delete a stack set, all its member stack instances must be deleted. For more information about how to complete this, see <a>DeleteStackInstances</a>.',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('DeleteStackSet'), Version: v.literal('2010-05-15') })),
  getActionDeregisterType: oc
    .route({
      method: 'GET',
      path: '/#Action=DeregisterType',
      description:
        '<p>Marks an extension or extension version as <code>DEPRECATED</code> in the CloudFormation registry, removing it from active use. Deprecated extensions or extension versions cannot be used in CloudFormation operations.</p> <p>To deregister an entire extension, you must individually deregister all active versions of that extension. If an extension has only a single active version, deregistering that version results in the extension itself being deregistered and marked as deprecated in the registry.</p> <p>You can\'t deregister the default version of an extension if there are other active version of that extension. If you do deregister the default version of an extension, the extension type itself is deregistered as well and marked as deprecated.</p> <p>To view the deprecation status of an extension or extension version, use <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DescribeType.html">DescribeType</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Arn: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\/.+/,
            ),
            v.maxCodePoints(1024),
          ),
        ),
        Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
        TypeName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
            v.minCodePoints(10),
            v.maxCodePoints(204),
          ),
        ),
        VersionId: v.optional(
          v.pipe(v.string(), v.regex(/[A-Za-z0-9-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
        Action: v.literal('DeregisterType'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionDeregisterType: oc
    .route({
      method: 'POST',
      path: '/#Action=DeregisterType',
      description:
        '<p>Marks an extension or extension version as <code>DEPRECATED</code> in the CloudFormation registry, removing it from active use. Deprecated extensions or extension versions cannot be used in CloudFormation operations.</p> <p>To deregister an entire extension, you must individually deregister all active versions of that extension. If an extension has only a single active version, deregistering that version results in the extension itself being deregistered and marked as deprecated in the registry.</p> <p>You can\'t deregister the default version of an extension if there are other active version of that extension. If you do deregister the default version of an extension, the extension type itself is deregistered as well and marked as deprecated.</p> <p>To view the deprecation status of an extension or extension version, use <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DescribeType.html">DescribeType</a>.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('DeregisterType'), Version: v.literal('2010-05-15') })),
  getActionDescribeAccountLimits: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeAccountLimits',
      description:
        'Retrieves your account\'s CloudFormation limits, such as the maximum number of stacks that you can create in your account. For more information about account limits, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cloudformation-limits.html">CloudFormation Quotas</a> in the <i>CloudFormation User Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        Action: v.literal('DescribeAccountLimits'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionDescribeAccountLimits: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeAccountLimits',
      description:
        'Retrieves your account\'s CloudFormation limits, such as the maximum number of stacks that you can create in your account. For more information about account limits, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cloudformation-limits.html">CloudFormation Quotas</a> in the <i>CloudFormation User Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeAccountLimits'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  getActionDescribeChangeSet: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeChangeSet',
      description:
        'Returns the inputs for the change set and a list of changes that CloudFormation will make if you execute the change set. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html">Updating Stacks Using Change Sets</a> in the CloudFormation User Guide.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ChangeSetName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/),
          v.minCodePoints(1),
          v.maxCodePoints(1600),
        ),
        StackName: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/,
            ),
            v.minCodePoints(1),
          ),
        ),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        Action: v.literal('DescribeChangeSet'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionDescribeChangeSet: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeChangeSet',
      description:
        'Returns the inputs for the change set and a list of changes that CloudFormation will make if you execute the change set. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html">Updating Stacks Using Change Sets</a> in the CloudFormation User Guide.',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('DescribeChangeSet'), Version: v.literal('2010-05-15') })),
  getActionDescribeChangeSetHooks: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeChangeSetHooks',
      description:
        'Returns hook-related information for the change set and a list of changes that CloudFormation makes when you run the change set.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ChangeSetName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/),
          v.minCodePoints(1),
          v.maxCodePoints(1600),
        ),
        StackName: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/,
            ),
            v.minCodePoints(1),
          ),
        ),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        LogicalResourceId: v.optional(v.string()),
        Action: v.literal('DescribeChangeSetHooks'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionDescribeChangeSetHooks: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeChangeSetHooks',
      description:
        'Returns hook-related information for the change set and a list of changes that CloudFormation makes when you run the change set.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('DescribeChangeSetHooks'), Version: v.literal('2010-05-15') }),
    ),
  getActionDescribeOrganizationsAccess: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeOrganizationsAccess',
      description:
        "Retrieves information about the account's <code>OrganizationAccess</code> status. This API can be called either by the management account or the delegated administrator by using the <code>CallAs</code> parameter. This API can also be called without the <code>CallAs</code> parameter by the management account.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
        Action: v.literal('DescribeOrganizationsAccess'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionDescribeOrganizationsAccess: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeOrganizationsAccess',
      description:
        "Retrieves information about the account's <code>OrganizationAccess</code> status. This API can be called either by the management account or the delegated administrator by using the <code>CallAs</code> parameter. This API can also be called without the <code>CallAs</code> parameter by the management account.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DescribeOrganizationsAccess'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  getActionDescribePublisher: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribePublisher',
      description:
        '<p>Returns information about a CloudFormation extension publisher.</p> <p>If you don\'t supply a <code>PublisherId</code>, and you have registered as an extension publisher, <code>DescribePublisher</code> returns information about your own publisher account.</p> <p>For more information about registering as a publisher, see:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterPublisher.html">RegisterPublisher</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html">Publishing extensions to make them available for public use</a> in the <i>CloudFormation CLI User Guide</i> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        PublisherId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[0-9a-zA-Z]{12,40}/),
            v.minCodePoints(1),
            v.maxCodePoints(40),
          ),
        ),
        Action: v.literal('DescribePublisher'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionDescribePublisher: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribePublisher',
      description:
        '<p>Returns information about a CloudFormation extension publisher.</p> <p>If you don\'t supply a <code>PublisherId</code>, and you have registered as an extension publisher, <code>DescribePublisher</code> returns information about your own publisher account.</p> <p>For more information about registering as a publisher, see:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterPublisher.html">RegisterPublisher</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html">Publishing extensions to make them available for public use</a> in the <i>CloudFormation CLI User Guide</i> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('DescribePublisher'), Version: v.literal('2010-05-15') })),
  getActionDescribeStackDriftDetectionStatus: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeStackDriftDetectionStatus',
      description:
        '<p>Returns information about a stack drift detection operation. A stack drift detection operation detects whether a stack\'s actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. A stack is considered to have drifted if one or more of its resources have drifted. For more information about stack and resource drift, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.</p> <p>Use <a>DetectStackDrift</a> to initiate a stack drift detection operation. <code>DetectStackDrift</code> returns a <code>StackDriftDetectionId</code> you can use to monitor the progress of the operation using <code>DescribeStackDriftDetectionStatus</code>. Once the drift detection operation has completed, use <a>DescribeStackResourceDrifts</a> to return drift information about the stack and its resources.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackDriftDetectionId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
        Action: v.literal('DescribeStackDriftDetectionStatus'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionDescribeStackDriftDetectionStatus: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeStackDriftDetectionStatus',
      description:
        '<p>Returns information about a stack drift detection operation. A stack drift detection operation detects whether a stack\'s actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. A stack is considered to have drifted if one or more of its resources have drifted. For more information about stack and resource drift, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.</p> <p>Use <a>DetectStackDrift</a> to initiate a stack drift detection operation. <code>DetectStackDrift</code> returns a <code>StackDriftDetectionId</code> you can use to monitor the progress of the operation using <code>DescribeStackDriftDetectionStatus</code>. Once the drift detection operation has completed, use <a>DescribeStackResourceDrifts</a> to return drift information about the stack and its resources.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DescribeStackDriftDetectionStatus'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  getActionDescribeStackEvents: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeStackEvents',
      description:
        '<p>Returns all stack related events for a specified stack in reverse chronological order. For more information about a stack\'s event history, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/concept-stack.html">Stacks</a> in the CloudFormation User Guide.</p> <note> <p>You can list events for stacks that have failed to create or have been deleted by specifying the unique stack identifier (stack ID).</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackName: v.optional(v.string()),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        Action: v.literal('DescribeStackEvents'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionDescribeStackEvents: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeStackEvents',
      description:
        '<p>Returns all stack related events for a specified stack in reverse chronological order. For more information about a stack\'s event history, go to <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/concept-stack.html">Stacks</a> in the CloudFormation User Guide.</p> <note> <p>You can list events for stacks that have failed to create or have been deleted by specifying the unique stack identifier (stack ID).</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeStackEvents'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  getActionDescribeStackInstance: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeStackInstance',
      description:
        "<p>Returns the stack instance that's associated with the specified StackSet, Amazon Web Services account, and Amazon Web Services Region.</p> <p>For a list of stack instances that are associated with a specific StackSet, use <a>ListStackInstances</a>.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackSetName: v.string(),
        StackInstanceAccount: v.pipe(v.string(), v.regex(/^[0-9]{12}$/)),
        StackInstanceRegion: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,128}$/)),
        CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
        Action: v.literal('DescribeStackInstance'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionDescribeStackInstance: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeStackInstance',
      description:
        "<p>Returns the stack instance that's associated with the specified StackSet, Amazon Web Services account, and Amazon Web Services Region.</p> <p>For a list of stack instances that are associated with a specific StackSet, use <a>ListStackInstances</a>.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('DescribeStackInstance'), Version: v.literal('2010-05-15') }),
    ),
  getActionDescribeStackResource: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeStackResource',
      description:
        '<p>Returns a description of the specified resource in the specified stack.</p> <p>For deleted stacks, DescribeStackResource returns resource information for up to 90 days after the stack has been deleted.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackName: v.string(),
        LogicalResourceId: v.string(),
        Action: v.literal('DescribeStackResource'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionDescribeStackResource: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeStackResource',
      description:
        '<p>Returns a description of the specified resource in the specified stack.</p> <p>For deleted stacks, DescribeStackResource returns resource information for up to 90 days after the stack has been deleted.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('DescribeStackResource'), Version: v.literal('2010-05-15') }),
    ),
  getActionDescribeStackResourceDrifts: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeStackResourceDrifts',
      description:
        "<p>Returns drift information for the resources that have been checked for drift in the specified stack. This includes actual and expected configuration values for resources where CloudFormation detects configuration drift.</p> <p>For a given stack, there will be one <code>StackResourceDrift</code> for each stack resource that has been checked for drift. Resources that haven't yet been checked for drift aren't included. Resources that don't currently support drift detection aren't checked, and so not included. For a list of resources that support drift detection, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html\">Resources that Support Drift Detection</a>.</p> <p>Use <a>DetectStackResourceDrift</a> to detect drift on individual resources, or <a>DetectStackDrift</a> to detect drift on all supported resources for a given stack.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackName: v.pipe(
          v.string(),
          v.regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/),
          v.minCodePoints(1),
        ),
        StackResourceDriftStatusFilters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StackResourceDriftStatusSchema),
            v.minLength(1),
            v.maxLength(4),
          ),
        ),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        MaxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        Action: v.literal('DescribeStackResourceDrifts'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionDescribeStackResourceDrifts: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeStackResourceDrifts',
      description:
        "<p>Returns drift information for the resources that have been checked for drift in the specified stack. This includes actual and expected configuration values for resources where CloudFormation detects configuration drift.</p> <p>For a given stack, there will be one <code>StackResourceDrift</code> for each stack resource that has been checked for drift. Resources that haven't yet been checked for drift aren't included. Resources that don't currently support drift detection aren't checked, and so not included. For a list of resources that support drift detection, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html\">Resources that Support Drift Detection</a>.</p> <p>Use <a>DetectStackResourceDrift</a> to detect drift on individual resources, or <a>DetectStackDrift</a> to detect drift on all supported resources for a given stack.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeStackResourceDrifts'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  getActionDescribeStackResources: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeStackResources',
      description:
        '<p>Returns Amazon Web Services resource descriptions for running and deleted stacks. If <code>StackName</code> is specified, all the associated resources that are part of the stack are returned. If <code>PhysicalResourceId</code> is specified, the associated resources of the stack that the resource belongs to are returned.</p> <note> <p>Only the first 100 resources will be returned. If your stack has more resources than this, you should use <code>ListStackResources</code> instead.</p> </note> <p>For deleted stacks, <code>DescribeStackResources</code> returns resource information for up to 90 days after the stack has been deleted.</p> <p>You must specify either <code>StackName</code> or <code>PhysicalResourceId</code>, but not both. In addition, you can specify <code>LogicalResourceId</code> to filter the returned result. For more information about resources, the <code>LogicalResourceId</code> and <code>PhysicalResourceId</code>, go to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/">CloudFormation User Guide</a>.</p> <note> <p>A <code>ValidationError</code> is returned if you specify both <code>StackName</code> and <code>PhysicalResourceId</code> in the same request.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackName: v.optional(v.string()),
        LogicalResourceId: v.optional(v.string()),
        PhysicalResourceId: v.optional(v.string()),
        Action: v.literal('DescribeStackResources'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionDescribeStackResources: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeStackResources',
      description:
        '<p>Returns Amazon Web Services resource descriptions for running and deleted stacks. If <code>StackName</code> is specified, all the associated resources that are part of the stack are returned. If <code>PhysicalResourceId</code> is specified, the associated resources of the stack that the resource belongs to are returned.</p> <note> <p>Only the first 100 resources will be returned. If your stack has more resources than this, you should use <code>ListStackResources</code> instead.</p> </note> <p>For deleted stacks, <code>DescribeStackResources</code> returns resource information for up to 90 days after the stack has been deleted.</p> <p>You must specify either <code>StackName</code> or <code>PhysicalResourceId</code>, but not both. In addition, you can specify <code>LogicalResourceId</code> to filter the returned result. For more information about resources, the <code>LogicalResourceId</code> and <code>PhysicalResourceId</code>, go to the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/">CloudFormation User Guide</a>.</p> <note> <p>A <code>ValidationError</code> is returned if you specify both <code>StackName</code> and <code>PhysicalResourceId</code> in the same request.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('DescribeStackResources'), Version: v.literal('2010-05-15') }),
    ),
  getActionDescribeStackSet: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeStackSet',
      description: 'Returns the description of the specified StackSet.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackSetName: v.string(),
        CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
        Action: v.literal('DescribeStackSet'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionDescribeStackSet: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeStackSet',
      description: 'Returns the description of the specified StackSet.',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('DescribeStackSet'), Version: v.literal('2010-05-15') })),
  getActionDescribeStackSetOperation: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeStackSetOperation',
      description: 'Returns the description of the specified StackSet operation.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackSetName: v.string(),
        OperationId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
        Action: v.literal('DescribeStackSetOperation'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionDescribeStackSetOperation: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeStackSetOperation',
      description: 'Returns the description of the specified StackSet operation.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DescribeStackSetOperation'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  getActionDescribeStacks: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeStacks',
      description:
        "<p>Returns the description for the specified stack; if no stack name was specified, then it returns the description for all the stacks created.</p> <note> <p>If the stack doesn't exist, an <code>ValidationError</code> is returned.</p> </note>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackName: v.optional(v.string()),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        Action: v.literal('DescribeStacks'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionDescribeStacks: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeStacks',
      description:
        "<p>Returns the description for the specified stack; if no stack name was specified, then it returns the description for all the stacks created.</p> <note> <p>If the stack doesn't exist, an <code>ValidationError</code> is returned.</p> </note>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        Action: v.literal('DescribeStacks'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  getActionDescribeType: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeType',
      description:
        '<p>Returns detailed information about an extension that has been registered.</p> <p>If you specify a <code>VersionId</code>, <code>DescribeType</code> returns information about that specific extension version. Otherwise, it returns information about the default extension version.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
        TypeName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
            v.minCodePoints(10),
            v.maxCodePoints(204),
          ),
        ),
        Arn: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/,
            ),
            v.maxCodePoints(1024),
          ),
        ),
        VersionId: v.optional(
          v.pipe(v.string(), v.regex(/[A-Za-z0-9-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
        PublisherId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[0-9a-zA-Z]{12,40}/),
            v.minCodePoints(1),
            v.maxCodePoints(40),
          ),
        ),
        PublicVersionNumber: v.optional(
          v.pipe(v.string(), v.regex(/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(.*)$/), v.minCodePoints(5)),
        ),
        Action: v.literal('DescribeType'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionDescribeType: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeType',
      description:
        '<p>Returns detailed information about an extension that has been registered.</p> <p>If you specify a <code>VersionId</code>, <code>DescribeType</code> returns information about that specific extension version. Otherwise, it returns information about the default extension version.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('DescribeType'), Version: v.literal('2010-05-15') })),
  getActionDescribeTypeRegistration: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeTypeRegistration',
      description:
        "<p>Returns information about an extension's registration, including its current status and type and version identifiers.</p> <p>When you initiate a registration request using <a>RegisterType</a>, you can then use <a>DescribeTypeRegistration</a> to monitor the progress of that registration request.</p> <p>Once the registration request has completed, use <a>DescribeType</a> to return detailed information about an extension.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        RegistrationToken: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        Action: v.literal('DescribeTypeRegistration'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionDescribeTypeRegistration: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeTypeRegistration',
      description:
        "<p>Returns information about an extension's registration, including its current status and type and version identifiers.</p> <p>When you initiate a registration request using <a>RegisterType</a>, you can then use <a>DescribeTypeRegistration</a> to monitor the progress of that registration request.</p> <p>Once the registration request has completed, use <a>DescribeType</a> to return detailed information about an extension.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('DescribeTypeRegistration'), Version: v.literal('2010-05-15') }),
    ),
  getActionDetectStackDrift: oc
    .route({
      method: 'GET',
      path: '/#Action=DetectStackDrift',
      description:
        '<p>Detects whether a stack\'s actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. For each resource in the stack that supports drift detection, CloudFormation compares the actual configuration of the resource with its expected template configuration. Only resource properties explicitly defined in the stack template are checked for drift. A stack is considered to have drifted if one or more of its resources differ from their expected template configurations. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.</p> <p>Use <code>DetectStackDrift</code> to detect drift on all supported resources for a given stack, or <a>DetectStackResourceDrift</a> to detect drift on individual resources.</p> <p>For a list of stack resources that currently support drift detection, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html">Resources that Support Drift Detection</a>.</p> <p> <code>DetectStackDrift</code> can take up to several minutes, depending on the number of resources contained within the stack. Use <a>DescribeStackDriftDetectionStatus</a> to monitor the progress of a detect stack drift operation. Once the drift detection operation has completed, use <a>DescribeStackResourceDrifts</a> to return drift information about the stack and its resources.</p> <p>When detecting drift on a stack, CloudFormation doesn\'t detect drift on any nested stacks belonging to that stack. Perform <code>DetectStackDrift</code> directly on the nested stack itself.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackName: v.pipe(
          v.string(),
          v.regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/),
          v.minCodePoints(1),
        ),
        LogicalResourceIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(LogicalResourceIdSchema),
            v.minLength(1),
            v.maxLength(200),
          ),
        ),
        Action: v.literal('DetectStackDrift'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionDetectStackDrift: oc
    .route({
      method: 'POST',
      path: '/#Action=DetectStackDrift',
      description:
        '<p>Detects whether a stack\'s actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. For each resource in the stack that supports drift detection, CloudFormation compares the actual configuration of the resource with its expected template configuration. Only resource properties explicitly defined in the stack template are checked for drift. A stack is considered to have drifted if one or more of its resources differ from their expected template configurations. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.</p> <p>Use <code>DetectStackDrift</code> to detect drift on all supported resources for a given stack, or <a>DetectStackResourceDrift</a> to detect drift on individual resources.</p> <p>For a list of stack resources that currently support drift detection, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html">Resources that Support Drift Detection</a>.</p> <p> <code>DetectStackDrift</code> can take up to several minutes, depending on the number of resources contained within the stack. Use <a>DescribeStackDriftDetectionStatus</a> to monitor the progress of a detect stack drift operation. Once the drift detection operation has completed, use <a>DescribeStackResourceDrifts</a> to return drift information about the stack and its resources.</p> <p>When detecting drift on a stack, CloudFormation doesn\'t detect drift on any nested stacks belonging to that stack. Perform <code>DetectStackDrift</code> directly on the nested stack itself.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('DetectStackDrift'), Version: v.literal('2010-05-15') })),
  getActionDetectStackResourceDrift: oc
    .route({
      method: 'GET',
      path: '/#Action=DetectStackResourceDrift',
      description:
        '<p>Returns information about whether a resource\'s actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. This information includes actual and expected property values for resources in which CloudFormation detects drift. Only resource properties explicitly defined in the stack template are checked for drift. For more information about stack and resource drift, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.</p> <p>Use <code>DetectStackResourceDrift</code> to detect drift on individual resources, or <a>DetectStackDrift</a> to detect drift on all resources in a given stack that support drift detection.</p> <p>Resources that don\'t currently support drift detection can\'t be checked. For a list of resources that support drift detection, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html">Resources that Support Drift Detection</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackName: v.pipe(
          v.string(),
          v.regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/),
          v.minCodePoints(1),
        ),
        LogicalResourceId: v.string(),
        Action: v.literal('DetectStackResourceDrift'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionDetectStackResourceDrift: oc
    .route({
      method: 'POST',
      path: '/#Action=DetectStackResourceDrift',
      description:
        '<p>Returns information about whether a resource\'s actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. This information includes actual and expected property values for resources in which CloudFormation detects drift. Only resource properties explicitly defined in the stack template are checked for drift. For more information about stack and resource drift, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.</p> <p>Use <code>DetectStackResourceDrift</code> to detect drift on individual resources, or <a>DetectStackDrift</a> to detect drift on all resources in a given stack that support drift detection.</p> <p>Resources that don\'t currently support drift detection can\'t be checked. For a list of resources that support drift detection, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html">Resources that Support Drift Detection</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('DetectStackResourceDrift'), Version: v.literal('2010-05-15') }),
    ),
  getActionDetectStackSetDrift: oc
    .route({
      method: 'GET',
      path: '/#Action=DetectStackSetDrift',
      description:
        '<p>Detect drift on a stack set. When CloudFormation performs drift detection on a stack set, it performs drift detection on the stack associated with each stack instance in the stack set. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-drift.html">How CloudFormation performs drift detection on a stack set</a>.</p> <p> <code>DetectStackSetDrift</code> returns the <code>OperationId</code> of the stack set drift detection operation. Use this operation id with <a>DescribeStackSetOperation</a> to monitor the progress of the drift detection operation. The drift detection operation may take some time, depending on the number of stack instances included in the stack set, in addition to the number of resources included in each stack.</p> <p>Once the operation has completed, use the following actions to return drift information:</p> <ul> <li> <p>Use <a>DescribeStackSet</a> to return detailed information about the stack set, including detailed information about the last <i>completed</i> drift operation performed on the stack set. (Information about drift operations that are in progress isn\'t included.)</p> </li> <li> <p>Use <a>ListStackInstances</a> to return a list of stack instances belonging to the stack set, including the drift status and last drift time checked of each instance.</p> </li> <li> <p>Use <a>DescribeStackInstance</a> to return detailed information about a specific stack instance, including its drift status and last drift time checked.</p> </li> </ul> <p>For more information about performing a drift detection operation on a stack set, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-drift.html">Detecting unmanaged changes in stack sets</a>.</p> <p>You can only run a single drift detection operation on a given stack set at one time.</p> <p>To stop a drift detection stack set operation, use <a>StopStackSetOperation</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackSetName: v.pipe(
          v.string(),
          v.regex(
            /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
          ),
        ),
        OperationPreferences: v.optional(
          v.pipe(
            v.partial(
              v.object({
                RegionConcurrencyType: v.intersect([
                  RegionConcurrencyTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
                    ),
                  ),
                ]),
                RegionOrder: v.intersect([
                  RegionListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The order of the Regions where you want to perform the stack operation.',
                    ),
                  ),
                ]),
                FailureToleranceCount: v.intersect([
                  FailureToleranceCountSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
                    ),
                  ),
                ]),
                FailureTolerancePercentage: v.intersect([
                  FailureTolerancePercentageSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
                    ),
                  ),
                ]),
                MaxConcurrentCount: v.intersect([
                  MaxConcurrentCountSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
                    ),
                  ),
                ]),
                MaxConcurrentPercentage: v.intersect([
                  MaxConcurrentPercentageSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
            ),
          ),
        ),
        OperationId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
        CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
        Action: v.literal('DetectStackSetDrift'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionDetectStackSetDrift: oc
    .route({
      method: 'POST',
      path: '/#Action=DetectStackSetDrift',
      description:
        '<p>Detect drift on a stack set. When CloudFormation performs drift detection on a stack set, it performs drift detection on the stack associated with each stack instance in the stack set. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-drift.html">How CloudFormation performs drift detection on a stack set</a>.</p> <p> <code>DetectStackSetDrift</code> returns the <code>OperationId</code> of the stack set drift detection operation. Use this operation id with <a>DescribeStackSetOperation</a> to monitor the progress of the drift detection operation. The drift detection operation may take some time, depending on the number of stack instances included in the stack set, in addition to the number of resources included in each stack.</p> <p>Once the operation has completed, use the following actions to return drift information:</p> <ul> <li> <p>Use <a>DescribeStackSet</a> to return detailed information about the stack set, including detailed information about the last <i>completed</i> drift operation performed on the stack set. (Information about drift operations that are in progress isn\'t included.)</p> </li> <li> <p>Use <a>ListStackInstances</a> to return a list of stack instances belonging to the stack set, including the drift status and last drift time checked of each instance.</p> </li> <li> <p>Use <a>DescribeStackInstance</a> to return detailed information about a specific stack instance, including its drift status and last drift time checked.</p> </li> </ul> <p>For more information about performing a drift detection operation on a stack set, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-drift.html">Detecting unmanaged changes in stack sets</a>.</p> <p>You can only run a single drift detection operation on a given stack set at one time.</p> <p>To stop a drift detection stack set operation, use <a>StopStackSetOperation</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('DetectStackSetDrift'), Version: v.literal('2010-05-15') }),
    ),
  getActionEstimateTemplateCost: oc
    .route({
      method: 'GET',
      path: '/#Action=EstimateTemplateCost',
      description:
        'Returns the estimated monthly cost of a template. The return value is an Amazon Web Services Simple Monthly Calculator URL with a query string that describes the resources required to run the template.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TemplateBody: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        TemplateURL: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        Parameters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ParameterSchema),
          ),
        ),
        Action: v.literal('EstimateTemplateCost'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionEstimateTemplateCost: oc
    .route({
      method: 'POST',
      path: '/#Action=EstimateTemplateCost',
      description:
        'Returns the estimated monthly cost of a template. The return value is an Amazon Web Services Simple Monthly Calculator URL with a query string that describes the resources required to run the template.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('EstimateTemplateCost'), Version: v.literal('2010-05-15') }),
    ),
  getActionExecuteChangeSet: oc
    .route({
      method: 'GET',
      path: '/#Action=ExecuteChangeSet',
      description:
        "<p>Updates a stack using the input information that was provided when the specified change set was created. After the call successfully completes, CloudFormation starts updating the stack. Use the <a>DescribeStacks</a> action to view the status of the update.</p> <p>When you execute a change set, CloudFormation deletes all other change sets associated with the stack because they aren't valid for the updated stack.</p> <p>If a stack policy is associated with the stack, CloudFormation enforces the policy during the update. You can't specify a temporary stack policy that overrides the current policy.</p> <p>To create a change set for the entire stack hierarchy, <code>IncludeNestedStacks</code> must have been set to <code>True</code>.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        ChangeSetName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/),
          v.minCodePoints(1),
          v.maxCodePoints(1600),
        ),
        StackName: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/,
            ),
            v.minCodePoints(1),
          ),
        ),
        ClientRequestToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
        DisableRollback: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        RetainExceptOnCreate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('ExecuteChangeSet'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionExecuteChangeSet: oc
    .route({
      method: 'POST',
      path: '/#Action=ExecuteChangeSet',
      description:
        "<p>Updates a stack using the input information that was provided when the specified change set was created. After the call successfully completes, CloudFormation starts updating the stack. Use the <a>DescribeStacks</a> action to view the status of the update.</p> <p>When you execute a change set, CloudFormation deletes all other change sets associated with the stack because they aren't valid for the updated stack.</p> <p>If a stack policy is associated with the stack, CloudFormation enforces the policy during the update. You can't specify a temporary stack policy that overrides the current policy.</p> <p>To create a change set for the entire stack hierarchy, <code>IncludeNestedStacks</code> must have been set to <code>True</code>.</p>",
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('ExecuteChangeSet'), Version: v.literal('2010-05-15') })),
  getActionGetStackPolicy: oc
    .route({
      method: 'GET',
      path: '/#Action=GetStackPolicy',
      description:
        "Returns the stack policy for a specified stack. If a stack doesn't have a policy, a null value is returned.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackName: v.string(),
        Action: v.literal('GetStackPolicy'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionGetStackPolicy: oc
    .route({
      method: 'POST',
      path: '/#Action=GetStackPolicy',
      description:
        "Returns the stack policy for a specified stack. If a stack doesn't have a policy, a null value is returned.",
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('GetStackPolicy'), Version: v.literal('2010-05-15') })),
  getActionGetTemplate: oc
    .route({
      method: 'GET',
      path: '/#Action=GetTemplate',
      description:
        "<p>Returns the template body for a specified stack. You can get the template for running or deleted stacks.</p> <p>For deleted stacks, <code>GetTemplate</code> returns the template for up to 90 days after the stack has been deleted.</p> <note> <p>If the template doesn't exist, a <code>ValidationError</code> is returned.</p> </note>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackName: v.optional(v.string()),
        ChangeSetName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/),
            v.minCodePoints(1),
            v.maxCodePoints(1600),
          ),
        ),
        TemplateStage: v.optional(v.picklist(['Original', 'Processed'])),
        Action: v.literal('GetTemplate'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionGetTemplate: oc
    .route({
      method: 'POST',
      path: '/#Action=GetTemplate',
      description:
        "<p>Returns the template body for a specified stack. You can get the template for running or deleted stacks.</p> <p>For deleted stacks, <code>GetTemplate</code> returns the template for up to 90 days after the stack has been deleted.</p> <note> <p>If the template doesn't exist, a <code>ValidationError</code> is returned.</p> </note>",
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('GetTemplate'), Version: v.literal('2010-05-15') })),
  getActionGetTemplateSummary: oc
    .route({
      method: 'GET',
      path: '/#Action=GetTemplateSummary',
      description:
        "<p>Returns information about a new or existing template. The <code>GetTemplateSummary</code> action is useful for viewing parameter information, such as default parameter values and parameter types, before you create or update a stack or stack set.</p> <p>You can use the <code>GetTemplateSummary</code> action when you submit a template, or you can get template information for a stack set, or a running or deleted stack.</p> <p>For deleted stacks, <code>GetTemplateSummary</code> returns the template information for up to 90 days after the stack has been deleted. If the template doesn't exist, a <code>ValidationError</code> is returned.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        TemplateBody: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        TemplateURL: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        StackName: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/,
            ),
            v.minCodePoints(1),
          ),
        ),
        StackSetName: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
            ),
          ),
        ),
        CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
        TemplateSummaryConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                TreatUnrecognizedResourceTypesAsWarnings: v.intersect([
                  TreatUnrecognizedResourceTypesAsWarningsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'If set to <code>True</code>, any unrecognized resource types generate warnings and not an error. Any unrecognized resource types are returned in the <code>Warnings</code> output parameter.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Options for the <code>GetTemplateSummary</code> API action.'),
          ),
        ),
        Action: v.literal('GetTemplateSummary'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionGetTemplateSummary: oc
    .route({
      method: 'POST',
      path: '/#Action=GetTemplateSummary',
      description:
        "<p>Returns information about a new or existing template. The <code>GetTemplateSummary</code> action is useful for viewing parameter information, such as default parameter values and parameter types, before you create or update a stack or stack set.</p> <p>You can use the <code>GetTemplateSummary</code> action when you submit a template, or you can get template information for a stack set, or a running or deleted stack.</p> <p>For deleted stacks, <code>GetTemplateSummary</code> returns the template information for up to 90 days after the stack has been deleted. If the template doesn't exist, a <code>ValidationError</code> is returned.</p>",
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('GetTemplateSummary'), Version: v.literal('2010-05-15') })),
  getActionImportStacksToStackSet: oc
    .route({
      method: 'GET',
      path: '/#Action=ImportStacksToStackSet',
      description:
        'Import existing stacks into a new stack sets. Use the stack import operation to import up to 10 stacks into a new stack set in the same account as the source stack or in a different administrator account and Region, by specifying the stack ID of the stack you intend to import.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackSetName: v.pipe(
          v.string(),
          v.regex(
            /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
          ),
        ),
        StackIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StackIdSchema),
          ),
        ),
        StackIdsUrl: v.optional(
          v.pipe(
            v.string(),
            v.regex(/(s3:\/\/|http(s?):\/\/).+/),
            v.minCodePoints(1),
            v.maxCodePoints(5120),
          ),
        ),
        OrganizationalUnitIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(OrganizationalUnitIdSchema),
          ),
        ),
        OperationPreferences: v.optional(
          v.pipe(
            v.partial(
              v.object({
                RegionConcurrencyType: v.intersect([
                  RegionConcurrencyTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
                    ),
                  ),
                ]),
                RegionOrder: v.intersect([
                  RegionListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The order of the Regions where you want to perform the stack operation.',
                    ),
                  ),
                ]),
                FailureToleranceCount: v.intersect([
                  FailureToleranceCountSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
                    ),
                  ),
                ]),
                FailureTolerancePercentage: v.intersect([
                  FailureTolerancePercentageSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
                    ),
                  ),
                ]),
                MaxConcurrentCount: v.intersect([
                  MaxConcurrentCountSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
                    ),
                  ),
                ]),
                MaxConcurrentPercentage: v.intersect([
                  MaxConcurrentPercentageSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
            ),
          ),
        ),
        OperationId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
        CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
        Action: v.literal('ImportStacksToStackSet'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionImportStacksToStackSet: oc
    .route({
      method: 'POST',
      path: '/#Action=ImportStacksToStackSet',
      description:
        'Import existing stacks into a new stack sets. Use the stack import operation to import up to 10 stacks into a new stack set in the same account as the source stack or in a different administrator account and Region, by specifying the stack ID of the stack you intend to import.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('ImportStacksToStackSet'), Version: v.literal('2010-05-15') }),
    ),
  getActionListChangeSets: oc
    .route({
      method: 'GET',
      path: '/#Action=ListChangeSets',
      description:
        'Returns the ID and status of each active change set for a stack. For example, CloudFormation lists change sets that are in the <code>CREATE_IN_PROGRESS</code> or <code>CREATE_PENDING</code> state.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackName: v.pipe(
          v.string(),
          v.regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/),
          v.minCodePoints(1),
        ),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        Action: v.literal('ListChangeSets'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionListChangeSets: oc
    .route({
      method: 'POST',
      path: '/#Action=ListChangeSets',
      description:
        'Returns the ID and status of each active change set for a stack. For example, CloudFormation lists change sets that are in the <code>CREATE_IN_PROGRESS</code> or <code>CREATE_PENDING</code> state.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        Action: v.literal('ListChangeSets'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  getActionListExports: oc
    .route({
      method: 'GET',
      path: '/#Action=ListExports',
      description:
        '<p>Lists all exported output values in the account and Region in which you call this action. Use this action to see the exported output values that you can import into other stacks. To import values, use the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/intrinsic-function-reference-importvalue.html"> Fn::ImportValue</a> function.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-exports.html"> CloudFormation export stack output values</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        Action: v.literal('ListExports'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionListExports: oc
    .route({
      method: 'POST',
      path: '/#Action=ListExports',
      description:
        '<p>Lists all exported output values in the account and Region in which you call this action. Use this action to see the exported output values that you can import into other stacks. To import values, use the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/intrinsic-function-reference-importvalue.html"> Fn::ImportValue</a> function.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-exports.html"> CloudFormation export stack output values</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        Action: v.literal('ListExports'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  getActionListImports: oc
    .route({
      method: 'GET',
      path: '/#Action=ListImports',
      description:
        '<p>Lists all stacks that are importing an exported output value. To modify or remove an exported output value, first use this action to see which stacks are using it. To see the exported output values in your account, see <a>ListExports</a>.</p> <p>For more information about importing an exported output value, see the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/intrinsic-function-reference-importvalue.html">Fn::ImportValue</a> function.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ExportName: v.string(),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        Action: v.literal('ListImports'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionListImports: oc
    .route({
      method: 'POST',
      path: '/#Action=ListImports',
      description:
        '<p>Lists all stacks that are importing an exported output value. To modify or remove an exported output value, first use this action to see which stacks are using it. To see the exported output values in your account, see <a>ListExports</a>.</p> <p>For more information about importing an exported output value, see the <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/intrinsic-function-reference-importvalue.html">Fn::ImportValue</a> function.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        Action: v.literal('ListImports'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  getActionListStackInstanceResourceDrifts: oc
    .route({
      method: 'GET',
      path: '/#Action=ListStackInstanceResourceDrifts',
      description:
        '<p>Returns drift information for resources in a stack instance.</p> <note> <p> <code>ListStackInstanceResourceDrifts</code> returns drift information for the most recent drift detection operation. If an operation is in progress, it may only return partial results.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackSetName: v.pipe(
          v.string(),
          v.regex(
            /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
          ),
        ),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        MaxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        StackInstanceResourceDriftStatuses: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StackResourceDriftStatusSchema),
            v.minLength(1),
            v.maxLength(4),
          ),
        ),
        StackInstanceAccount: v.pipe(v.string(), v.regex(/^[0-9]{12}$/)),
        StackInstanceRegion: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,128}$/)),
        OperationId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
        Action: v.literal('ListStackInstanceResourceDrifts'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionListStackInstanceResourceDrifts: oc
    .route({
      method: 'POST',
      path: '/#Action=ListStackInstanceResourceDrifts',
      description:
        '<p>Returns drift information for resources in a stack instance.</p> <note> <p> <code>ListStackInstanceResourceDrifts</code> returns drift information for the most recent drift detection operation. If an operation is in progress, it may only return partial results.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('ListStackInstanceResourceDrifts'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  getActionListStackInstances: oc
    .route({
      method: 'GET',
      path: '/#Action=ListStackInstances',
      description:
        'Returns summary information about stack instances that are associated with the specified stack set. You can filter for stack instances that are associated with a specific Amazon Web Services account name or Region, or that have a specific status.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackSetName: v.string(),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        MaxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        Filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StackInstanceFilterSchema),
            v.maxLength(3),
          ),
        ),
        StackInstanceAccount: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{12}$/))),
        StackInstanceRegion: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-]{1,128}$/))),
        CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
        Action: v.literal('ListStackInstances'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionListStackInstances: oc
    .route({
      method: 'POST',
      path: '/#Action=ListStackInstances',
      description:
        'Returns summary information about stack instances that are associated with the specified stack set. You can filter for stack instances that are associated with a specific Amazon Web Services account name or Region, or that have a specific status.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('ListStackInstances'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  getActionListStackResources: oc
    .route({
      method: 'GET',
      path: '/#Action=ListStackResources',
      description:
        '<p>Returns descriptions of all resources of the specified stack.</p> <p>For deleted stacks, ListStackResources returns resource information for up to 90 days after the stack has been deleted.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackName: v.string(),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        Action: v.literal('ListStackResources'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionListStackResources: oc
    .route({
      method: 'POST',
      path: '/#Action=ListStackResources',
      description:
        '<p>Returns descriptions of all resources of the specified stack.</p> <p>For deleted stacks, ListStackResources returns resource information for up to 90 days after the stack has been deleted.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        Action: v.literal('ListStackResources'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  getActionListStackSetOperationResults: oc
    .route({
      method: 'GET',
      path: '/#Action=ListStackSetOperationResults',
      description: 'Returns summary information about the results of a stack set operation.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackSetName: v.string(),
        OperationId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        MaxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
        Filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(OperationResultFilterSchema),
            v.maxLength(1),
          ),
        ),
        Action: v.literal('ListStackSetOperationResults'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionListStackSetOperationResults: oc
    .route({
      method: 'POST',
      path: '/#Action=ListStackSetOperationResults',
      description: 'Returns summary information about the results of a stack set operation.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('ListStackSetOperationResults'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  getActionListStackSetOperations: oc
    .route({
      method: 'GET',
      path: '/#Action=ListStackSetOperations',
      description: 'Returns summary information about operations performed on a stack set.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackSetName: v.string(),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        MaxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
        Action: v.literal('ListStackSetOperations'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionListStackSetOperations: oc
    .route({
      method: 'POST',
      path: '/#Action=ListStackSetOperations',
      description: 'Returns summary information about operations performed on a stack set.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('ListStackSetOperations'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  getActionListStackSets: oc
    .route({
      method: 'GET',
      path: '/#Action=ListStackSets',
      description:
        "<p>Returns summary information about stack sets that are associated with the user.</p> <ul> <li> <p>[Self-managed permissions] If you set the <code>CallAs</code> parameter to <code>SELF</code> while signed in to your Amazon Web Services account, <code>ListStackSets</code> returns all self-managed stack sets in your Amazon Web Services account.</p> </li> <li> <p>[Service-managed permissions] If you set the <code>CallAs</code> parameter to <code>SELF</code> while signed in to the organization's management account, <code>ListStackSets</code> returns all stack sets in the management account.</p> </li> <li> <p>[Service-managed permissions] If you set the <code>CallAs</code> parameter to <code>DELEGATED_ADMIN</code> while signed in to your member account, <code>ListStackSets</code> returns all stack sets with service-managed permissions in the management account.</p> </li> </ul>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        MaxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        Status: v.optional(v.picklist(['ACTIVE', 'DELETED'])),
        CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
        Action: v.literal('ListStackSets'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionListStackSets: oc
    .route({
      method: 'POST',
      path: '/#Action=ListStackSets',
      description:
        "<p>Returns summary information about stack sets that are associated with the user.</p> <ul> <li> <p>[Self-managed permissions] If you set the <code>CallAs</code> parameter to <code>SELF</code> while signed in to your Amazon Web Services account, <code>ListStackSets</code> returns all self-managed stack sets in your Amazon Web Services account.</p> </li> <li> <p>[Service-managed permissions] If you set the <code>CallAs</code> parameter to <code>SELF</code> while signed in to the organization's management account, <code>ListStackSets</code> returns all stack sets in the management account.</p> </li> <li> <p>[Service-managed permissions] If you set the <code>CallAs</code> parameter to <code>DELEGATED_ADMIN</code> while signed in to your member account, <code>ListStackSets</code> returns all stack sets with service-managed permissions in the management account.</p> </li> </ul>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('ListStackSets'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  getActionListStacks: oc
    .route({
      method: 'GET',
      path: '/#Action=ListStacks',
      description:
        'Returns the summary information for stacks whose status matches the specified StackStatusFilter. Summary information for stacks that have been deleted is kept for 90 days after the stack is deleted. If no StackStatusFilter is specified, summary information for all stacks is returned (including existing stacks and stacks that have been deleted).',
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        StackStatusFilter: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StackStatusSchema),
          ),
        ),
        Action: v.literal('ListStacks'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionListStacks: oc
    .route({
      method: 'POST',
      path: '/#Action=ListStacks',
      description:
        'Returns the summary information for stacks whose status matches the specified StackStatusFilter. Summary information for stacks that have been deleted is kept for 90 days after the stack is deleted. If no StackStatusFilter is specified, summary information for all stacks is returned (including existing stacks and stacks that have been deleted).',
      successDescription: 'Success',
    })
    .input(
      v.object({
        NextToken: v.optional(v.string()),
        Action: v.literal('ListStacks'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  getActionListTypeRegistrations: oc
    .route({
      method: 'GET',
      path: '/#Action=ListTypeRegistrations',
      description: 'Returns a list of registration tokens for the specified extension(s).',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
        TypeName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
            v.minCodePoints(10),
            v.maxCodePoints(204),
          ),
        ),
        TypeArn: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/,
            ),
            v.maxCodePoints(1024),
          ),
        ),
        RegistrationStatusFilter: v.optional(v.picklist(['COMPLETE', 'IN_PROGRESS', 'FAILED'])),
        MaxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        Action: v.literal('ListTypeRegistrations'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionListTypeRegistrations: oc
    .route({
      method: 'POST',
      path: '/#Action=ListTypeRegistrations',
      description: 'Returns a list of registration tokens for the specified extension(s).',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('ListTypeRegistrations'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  getActionListTypeVersions: oc
    .route({
      method: 'GET',
      path: '/#Action=ListTypeVersions',
      description: 'Returns summary information about the versions of an extension.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
        TypeName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
            v.minCodePoints(10),
            v.maxCodePoints(204),
          ),
        ),
        Arn: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/,
            ),
            v.maxCodePoints(1024),
          ),
        ),
        MaxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        DeprecatedStatus: v.optional(v.picklist(['LIVE', 'DEPRECATED'])),
        PublisherId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[0-9a-zA-Z]{12,40}/),
            v.minCodePoints(1),
            v.maxCodePoints(40),
          ),
        ),
        Action: v.literal('ListTypeVersions'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionListTypeVersions: oc
    .route({
      method: 'POST',
      path: '/#Action=ListTypeVersions',
      description: 'Returns summary information about the versions of an extension.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('ListTypeVersions'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  getActionListTypes: oc
    .route({
      method: 'GET',
      path: '/#Action=ListTypes',
      description:
        'Returns summary information about extension that have been registered with CloudFormation.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Visibility: v.optional(v.picklist(['PUBLIC', 'PRIVATE'])),
        ProvisioningType: v.optional(
          v.picklist(['NON_PROVISIONABLE', 'IMMUTABLE', 'FULLY_MUTABLE']),
        ),
        DeprecatedStatus: v.optional(v.picklist(['LIVE', 'DEPRECATED'])),
        Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
        Filters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Category: v.intersect([
                  CategorySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The category of extensions to return.</p> <ul> <li> <p> <code>REGISTERED</code>: Private extensions that have been registered for this account and Region.</p> </li> <li> <p> <code>ACTIVATED</code>: Public extensions that have been activated for this account and Region.</p> </li> <li> <p> <code>THIRD_PARTY</code>: Extensions available for use from publishers other than Amazon. This includes:</p> <ul> <li> <p>Private extensions registered in the account.</p> </li> <li> <p>Public extensions from publishers other than Amazon, whether activated or not.</p> </li> </ul> </li> <li> <p> <code>AWS_TYPES</code>: Extensions available for use from Amazon.</p> </li> </ul>',
                    ),
                  ),
                ]),
                PublisherId: v.intersect([
                  PublisherIdSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>The id of the publisher of the extension.</p> <p>Extensions published by Amazon aren't assigned a publisher ID. Use the <code>AWS_TYPES</code> category to specify a list of types published by Amazon.</p>",
                    ),
                  ),
                ]),
                TypeNamePrefix: v.intersect([
                  TypeNamePrefixSchema,
                  v.pipe(v.any(), v.description('A prefix to use as a filter for results.')),
                ]),
              }),
            ),
            v.description('Filter criteria to use in determining which extensions to return.'),
          ),
        ),
        MaxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        Action: v.literal('ListTypes'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionListTypes: oc
    .route({
      method: 'POST',
      path: '/#Action=ListTypes',
      description:
        'Returns summary information about extension that have been registered with CloudFormation.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('ListTypes'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  getActionPublishType: oc
    .route({
      method: 'GET',
      path: '/#Action=PublishType',
      description:
        '<p>Publishes the specified extension to the CloudFormation registry as a public extension in this Region. Public extensions are available for use by all CloudFormation users. For more information about publishing extensions, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html">Publishing extensions to make them available for public use</a> in the <i>CloudFormation CLI User Guide</i>.</p> <p>To publish an extension, you must be registered as a publisher with CloudFormation. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterPublisher.html">RegisterPublisher</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
        Arn: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\/.+/,
            ),
            v.maxCodePoints(1024),
          ),
        ),
        TypeName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
            v.minCodePoints(10),
            v.maxCodePoints(204),
          ),
        ),
        PublicVersionNumber: v.optional(
          v.pipe(v.string(), v.regex(/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(.*)$/), v.minCodePoints(5)),
        ),
        Action: v.literal('PublishType'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionPublishType: oc
    .route({
      method: 'POST',
      path: '/#Action=PublishType',
      description:
        '<p>Publishes the specified extension to the CloudFormation registry as a public extension in this Region. Public extensions are available for use by all CloudFormation users. For more information about publishing extensions, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html">Publishing extensions to make them available for public use</a> in the <i>CloudFormation CLI User Guide</i>.</p> <p>To publish an extension, you must be registered as a publisher with CloudFormation. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterPublisher.html">RegisterPublisher</a>.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('PublishType'), Version: v.literal('2010-05-15') })),
  getActionRecordHandlerProgress: oc
    .route({
      method: 'GET',
      path: '/#Action=RecordHandlerProgress',
      description:
        '<p>Reports progress of a resource handler to CloudFormation.</p> <p>Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>. Don\'t use this API in your code.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        BearerToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        OperationStatus: v.picklist(['PENDING', 'IN_PROGRESS', 'SUCCESS', 'FAILED']),
        CurrentOperationStatus: v.optional(
          v.picklist(['PENDING', 'IN_PROGRESS', 'SUCCESS', 'FAILED']),
        ),
        StatusMessage: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
        ErrorCode: v.optional(
          v.picklist([
            'NotUpdatable',
            'InvalidRequest',
            'AccessDenied',
            'InvalidCredentials',
            'AlreadyExists',
            'NotFound',
            'ResourceConflict',
            'Throttling',
            'ServiceLimitExceeded',
            'NotStabilized',
            'GeneralServiceException',
            'ServiceInternalError',
            'NetworkFailure',
            'InternalFailure',
            'InvalidTypeConfiguration',
            'HandlerInternalFailure',
            'NonCompliant',
            'Unknown',
            'UnsupportedTarget',
          ]),
        ),
        ResourceModel: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384))),
        ClientRequestToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
        Action: v.literal('RecordHandlerProgress'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionRecordHandlerProgress: oc
    .route({
      method: 'POST',
      path: '/#Action=RecordHandlerProgress',
      description:
        '<p>Reports progress of a resource handler to CloudFormation.</p> <p>Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>. Don\'t use this API in your code.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('RecordHandlerProgress'), Version: v.literal('2010-05-15') }),
    ),
  getActionRegisterPublisher: oc
    .route({
      method: 'GET',
      path: '/#Action=RegisterPublisher',
      description:
        '<p>Registers your account as a publisher of public extensions in the CloudFormation registry. Public extensions are available for use by all CloudFormation users. This publisher ID applies to your account in all Amazon Web Services Regions.</p> <p>For information about requirements for registering as a public extension publisher, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html#publish-extension-prereqs">Registering your account to publish CloudFormation extensions</a> in the <i>CloudFormation CLI User Guide</i>.</p> <p/>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AcceptTermsAndConditions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ConnectionArn: v.optional(
          v.pipe(
            v.string(),
            v.regex(/arn:aws(-[\w]+)*:.+:.+:[0-9]{12}:.+/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
        ),
        Action: v.literal('RegisterPublisher'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionRegisterPublisher: oc
    .route({
      method: 'POST',
      path: '/#Action=RegisterPublisher',
      description:
        '<p>Registers your account as a publisher of public extensions in the CloudFormation registry. Public extensions are available for use by all CloudFormation users. This publisher ID applies to your account in all Amazon Web Services Regions.</p> <p>For information about requirements for registering as a public extension publisher, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html#publish-extension-prereqs">Registering your account to publish CloudFormation extensions</a> in the <i>CloudFormation CLI User Guide</i>.</p> <p/>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('RegisterPublisher'), Version: v.literal('2010-05-15') })),
  getActionRegisterType: oc
    .route({
      method: 'GET',
      path: '/#Action=RegisterType',
      description:
        '<p>Registers an extension with the CloudFormation service. Registering an extension makes it available for use in CloudFormation templates in your Amazon Web Services account, and includes:</p> <ul> <li> <p>Validating the extension schema.</p> </li> <li> <p>Determining which handlers, if any, have been specified for the extension.</p> </li> <li> <p>Making the extension available for use in your account.</p> </li> </ul> <p>For more information about how to develop extensions and ready them for registration, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-types.html">Creating Resource Providers</a> in the <i>CloudFormation CLI User Guide</i>.</p> <p>You can have a maximum of 50 resource extension versions registered at a time. This maximum is per account and per Region. Use <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DeregisterType.html">DeregisterType</a> to deregister specific extension versions if necessary.</p> <p>Once you have initiated a registration request using <a>RegisterType</a>, you can use <a>DescribeTypeRegistration</a> to monitor the progress of the registration request.</p> <p>Once you have registered a private extension in your account and Region, use <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_SetTypeConfiguration.html">SetTypeConfiguration</a> to specify configuration properties for the extension. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
        TypeName: v.pipe(
          v.string(),
          v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
          v.minCodePoints(10),
          v.maxCodePoints(204),
        ),
        SchemaHandlerPackage: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
        LoggingConfig: v.optional(
          v.pipe(
            v.object({
              LogRoleArn: v.intersect([
                RoleArnSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Amazon Resource Name (ARN) of the role that CloudFormation should assume when sending log entries to CloudWatch Logs.',
                  ),
                ),
              ]),
              LogGroupName: v.intersect([
                LogGroupNameSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "The Amazon CloudWatch Logs group to which CloudFormation sends error logging information when invoking the extension's handlers.",
                  ),
                ),
              ]),
            }),
            v.description('Contains logging configuration information for an extension.'),
          ),
        ),
        ExecutionRoleArn: v.optional(
          v.pipe(
            v.string(),
            v.regex(/arn:.+:iam::[0-9]{12}:role\/.+/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
        ),
        ClientRequestToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
        Action: v.literal('RegisterType'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionRegisterType: oc
    .route({
      method: 'POST',
      path: '/#Action=RegisterType',
      description:
        '<p>Registers an extension with the CloudFormation service. Registering an extension makes it available for use in CloudFormation templates in your Amazon Web Services account, and includes:</p> <ul> <li> <p>Validating the extension schema.</p> </li> <li> <p>Determining which handlers, if any, have been specified for the extension.</p> </li> <li> <p>Making the extension available for use in your account.</p> </li> </ul> <p>For more information about how to develop extensions and ready them for registration, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-types.html">Creating Resource Providers</a> in the <i>CloudFormation CLI User Guide</i>.</p> <p>You can have a maximum of 50 resource extension versions registered at a time. This maximum is per account and per Region. Use <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DeregisterType.html">DeregisterType</a> to deregister specific extension versions if necessary.</p> <p>Once you have initiated a registration request using <a>RegisterType</a>, you can use <a>DescribeTypeRegistration</a> to monitor the progress of the registration request.</p> <p>Once you have registered a private extension in your account and Region, use <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_SetTypeConfiguration.html">SetTypeConfiguration</a> to specify configuration properties for the extension. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('RegisterType'), Version: v.literal('2010-05-15') })),
  getActionRollbackStack: oc
    .route({
      method: 'GET',
      path: '/#Action=RollbackStack',
      description:
        "<p>When specifying <code>RollbackStack</code>, you preserve the state of previously provisioned resources when an operation fails. You can check the status of the stack through the <a>DescribeStacks</a> operation.</p> <p>Rolls back the specified stack to the last known stable state from <code>CREATE_FAILED</code> or <code>UPDATE_FAILED</code> stack statuses.</p> <p>This operation will delete a stack if it doesn't contain a last known stable state. A last known stable state includes any status in a <code>*_COMPLETE</code>. This includes the following stack statuses.</p> <ul> <li> <p> <code>CREATE_COMPLETE</code> </p> </li> <li> <p> <code>UPDATE_COMPLETE</code> </p> </li> <li> <p> <code>UPDATE_ROLLBACK_COMPLETE</code> </p> </li> <li> <p> <code>IMPORT_COMPLETE</code> </p> </li> <li> <p> <code>IMPORT_ROLLBACK_COMPLETE</code> </p> </li> </ul>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackName: v.pipe(
          v.string(),
          v.regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/),
          v.minCodePoints(1),
        ),
        RoleARN: v.optional(v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))),
        ClientRequestToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
        RetainExceptOnCreate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('RollbackStack'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionRollbackStack: oc
    .route({
      method: 'POST',
      path: '/#Action=RollbackStack',
      description:
        "<p>When specifying <code>RollbackStack</code>, you preserve the state of previously provisioned resources when an operation fails. You can check the status of the stack through the <a>DescribeStacks</a> operation.</p> <p>Rolls back the specified stack to the last known stable state from <code>CREATE_FAILED</code> or <code>UPDATE_FAILED</code> stack statuses.</p> <p>This operation will delete a stack if it doesn't contain a last known stable state. A last known stable state includes any status in a <code>*_COMPLETE</code>. This includes the following stack statuses.</p> <ul> <li> <p> <code>CREATE_COMPLETE</code> </p> </li> <li> <p> <code>UPDATE_COMPLETE</code> </p> </li> <li> <p> <code>UPDATE_ROLLBACK_COMPLETE</code> </p> </li> <li> <p> <code>IMPORT_COMPLETE</code> </p> </li> <li> <p> <code>IMPORT_ROLLBACK_COMPLETE</code> </p> </li> </ul>",
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('RollbackStack'), Version: v.literal('2010-05-15') })),
  getActionSetStackPolicy: oc
    .route({
      method: 'GET',
      path: '/#Action=SetStackPolicy',
      description: 'Sets a stack policy for a specified stack.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackName: v.string(),
        StackPolicyBody: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384))),
        StackPolicyURL: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1350))),
        Action: v.literal('SetStackPolicy'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionSetStackPolicy: oc
    .route({
      method: 'POST',
      path: '/#Action=SetStackPolicy',
      description: 'Sets a stack policy for a specified stack.',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('SetStackPolicy'), Version: v.literal('2010-05-15') })),
  getActionSetTypeConfiguration: oc
    .route({
      method: 'GET',
      path: '/#Action=SetTypeConfiguration',
      description:
        '<p>Specifies the configuration data for a registered CloudFormation extension, in the given account and Region.</p> <p>To view the current configuration data for an extension, refer to the <code>ConfigurationSchema</code> element of <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DescribeType.html">DescribeType</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p> <important> <p>It\'s strongly recommended that you use dynamic references to restrict sensitive configuration definitions, such as third-party credentials. For more details on dynamic references, see <a href="https://docs.aws.amazon.com/">Using dynamic references to specify template values</a> in the <i>CloudFormation User Guide</i>.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TypeArn: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/,
            ),
            v.maxCodePoints(1024),
          ),
        ),
        Configuration: v.pipe(
          v.string(),
          v.regex(/[\s\S]+/),
          v.minCodePoints(1),
          v.maxCodePoints(204800),
        ),
        ConfigurationAlias: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9]{1,256}$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
        ),
        TypeName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
            v.minCodePoints(10),
            v.maxCodePoints(204),
          ),
        ),
        Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
        Action: v.literal('SetTypeConfiguration'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionSetTypeConfiguration: oc
    .route({
      method: 'POST',
      path: '/#Action=SetTypeConfiguration',
      description:
        '<p>Specifies the configuration data for a registered CloudFormation extension, in the given account and Region.</p> <p>To view the current configuration data for an extension, refer to the <code>ConfigurationSchema</code> element of <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DescribeType.html">DescribeType</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p> <important> <p>It\'s strongly recommended that you use dynamic references to restrict sensitive configuration definitions, such as third-party credentials. For more details on dynamic references, see <a href="https://docs.aws.amazon.com/">Using dynamic references to specify template values</a> in the <i>CloudFormation User Guide</i>.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('SetTypeConfiguration'), Version: v.literal('2010-05-15') }),
    ),
  getActionSetTypeDefaultVersion: oc
    .route({
      method: 'GET',
      path: '/#Action=SetTypeDefaultVersion',
      description:
        'Specify the default version of an extension. The default version of an extension will be used in CloudFormation operations.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Arn: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\/.+/,
            ),
            v.maxCodePoints(1024),
          ),
        ),
        Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
        TypeName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
            v.minCodePoints(10),
            v.maxCodePoints(204),
          ),
        ),
        VersionId: v.optional(
          v.pipe(v.string(), v.regex(/[A-Za-z0-9-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
        Action: v.literal('SetTypeDefaultVersion'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionSetTypeDefaultVersion: oc
    .route({
      method: 'POST',
      path: '/#Action=SetTypeDefaultVersion',
      description:
        'Specify the default version of an extension. The default version of an extension will be used in CloudFormation operations.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('SetTypeDefaultVersion'), Version: v.literal('2010-05-15') }),
    ),
  getActionSignalResource: oc
    .route({
      method: 'GET',
      path: '/#Action=SignalResource',
      description:
        "Sends a signal to the specified resource with a success or failure status. You can use the <code>SignalResource</code> operation in conjunction with a creation policy or update policy. CloudFormation doesn't proceed with a stack creation or update until resources receive the required number of signals or the timeout period is exceeded. The <code>SignalResource</code> operation is useful in cases where you want to send signals from anywhere other than an Amazon EC2 instance.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackName: v.pipe(
          v.string(),
          v.regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/),
          v.minCodePoints(1),
        ),
        LogicalResourceId: v.string(),
        UniqueId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        Status: v.picklist(['SUCCESS', 'FAILURE']),
        Action: v.literal('SignalResource'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionSignalResource: oc
    .route({
      method: 'POST',
      path: '/#Action=SignalResource',
      description:
        "Sends a signal to the specified resource with a success or failure status. You can use the <code>SignalResource</code> operation in conjunction with a creation policy or update policy. CloudFormation doesn't proceed with a stack creation or update until resources receive the required number of signals or the timeout period is exceeded. The <code>SignalResource</code> operation is useful in cases where you want to send signals from anywhere other than an Amazon EC2 instance.",
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('SignalResource'), Version: v.literal('2010-05-15') })),
  getActionStopStackSetOperation: oc
    .route({
      method: 'GET',
      path: '/#Action=StopStackSetOperation',
      description:
        'Stops an in-progress operation on a stack set and its associated stack instances. StackSets will cancel all the unstarted stack instance deployments and wait for those are in-progress to complete.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackSetName: v.string(),
        OperationId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
        Action: v.literal('StopStackSetOperation'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionStopStackSetOperation: oc
    .route({
      method: 'POST',
      path: '/#Action=StopStackSetOperation',
      description:
        'Stops an in-progress operation on a stack set and its associated stack instances. StackSets will cancel all the unstarted stack instance deployments and wait for those are in-progress to complete.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('StopStackSetOperation'), Version: v.literal('2010-05-15') }),
    ),
  getActionTestType: oc
    .route({
      method: 'GET',
      path: '/#Action=TestType',
      description:
        '<p>Tests a registered extension to make sure it meets all necessary requirements for being published in the CloudFormation registry.</p> <ul> <li> <p>For resource types, this includes passing all contracts tests defined for the type.</p> </li> <li> <p>For modules, this includes determining if the module\'s model meets all necessary requirements.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html#publish-extension-testing">Testing your public extension prior to publishing</a> in the <i>CloudFormation CLI User Guide</i>.</p> <p>If you don\'t specify a version, CloudFormation uses the default version of the extension in your account and Region for testing.</p> <p>To perform testing, CloudFormation assumes the execution role specified when the type was registered. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">RegisterType</a>.</p> <p>Once you\'ve initiated testing on an extension using <code>TestType</code>, you can pass the returned <code>TypeVersionArn</code> into <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DescribeType.html">DescribeType</a> to monitor the current test status and test status description for the extension.</p> <p>An extension must have a test status of <code>PASSED</code> before it can be published. For more information, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-type-publish.html">Publishing extensions to make them available for public use</a> in the <i>CloudFormation CLI User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Arn: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/,
            ),
            v.maxCodePoints(1024),
          ),
        ),
        Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
        TypeName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
            v.minCodePoints(10),
            v.maxCodePoints(204),
          ),
        ),
        VersionId: v.optional(
          v.pipe(v.string(), v.regex(/[A-Za-z0-9-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
        ),
        LogDeliveryBucket: v.optional(
          v.pipe(v.string(), v.regex(/[\s\S]+/), v.minCodePoints(3), v.maxCodePoints(63)),
        ),
        Action: v.literal('TestType'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionTestType: oc
    .route({
      method: 'POST',
      path: '/#Action=TestType',
      description:
        '<p>Tests a registered extension to make sure it meets all necessary requirements for being published in the CloudFormation registry.</p> <ul> <li> <p>For resource types, this includes passing all contracts tests defined for the type.</p> </li> <li> <p>For modules, this includes determining if the module\'s model meets all necessary requirements.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html#publish-extension-testing">Testing your public extension prior to publishing</a> in the <i>CloudFormation CLI User Guide</i>.</p> <p>If you don\'t specify a version, CloudFormation uses the default version of the extension in your account and Region for testing.</p> <p>To perform testing, CloudFormation assumes the execution role specified when the type was registered. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">RegisterType</a>.</p> <p>Once you\'ve initiated testing on an extension using <code>TestType</code>, you can pass the returned <code>TypeVersionArn</code> into <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DescribeType.html">DescribeType</a> to monitor the current test status and test status description for the extension.</p> <p>An extension must have a test status of <code>PASSED</code> before it can be published. For more information, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-type-publish.html">Publishing extensions to make them available for public use</a> in the <i>CloudFormation CLI User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('TestType'), Version: v.literal('2010-05-15') })),
  getActionUpdateStack: oc
    .route({
      method: 'GET',
      path: '/#Action=UpdateStack',
      description:
        '<p>Updates a stack as specified in the template. After the call completes successfully, the stack update starts. You can check the status of the stack through the <a>DescribeStacks</a> action.</p> <p>To get a copy of the template for an existing stack, you can use the <a>GetTemplate</a> action.</p> <p>For more information about creating an update template, updating a stack, and monitoring the progress of the update, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks.html">Updating a Stack</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackName: v.string(),
        TemplateBody: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        TemplateURL: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        UsePreviousTemplate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        StackPolicyDuringUpdateBody: v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384)),
        ),
        StackPolicyDuringUpdateURL: v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1350)),
        ),
        Parameters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ParameterSchema),
          ),
        ),
        Capabilities: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CapabilitySchema),
          ),
        ),
        ResourceTypes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ResourceTypeSchema),
          ),
        ),
        RoleARN: v.optional(v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))),
        RollbackConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                RollbackTriggers: v.intersect([
                  RollbackTriggersSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>The triggers to monitor during stack creation or update actions.</p> <p>By default, CloudFormation saves the rollback triggers specified for a stack and applies them to any subsequent update operations for the stack, unless you specify otherwise. If you do specify rollback triggers for this parameter, those triggers replace any list of triggers previously specified for the stack. This means:</p> <ul> <li> <p>To use the rollback triggers previously specified for this stack, if any, don't specify this parameter.</p> </li> <li> <p>To specify new or updated rollback triggers, you must specify <i>all</i> the triggers that you want used for this stack, even triggers you've specified before (for example, when creating the stack or during a previous stack update). Any triggers that you don't include in the updated list of triggers are no longer applied to the stack.</p> </li> <li> <p>To remove all currently specified triggers, specify an empty list for this parameter.</p> </li> </ul> <p>If a specified trigger is missing, the entire stack operation fails and is rolled back.</p>",
                    ),
                  ),
                ]),
                MonitoringTimeInMinutes: v.intersect([
                  MonitoringTimeInMinutesSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The amount of time, in minutes, during which CloudFormation should monitor all the rollback triggers after the stack creation or update operation deploys all necessary resources.</p> <p>The default is 0 minutes.</p> <p>If you specify a monitoring period but don\'t specify any rollback triggers, CloudFormation still waits the specified period of time before cleaning up old resources after update operations. You can use this monitoring period to perform any manual stack validation desired, and manually cancel the stack creation or update (using <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CancelUpdateStack.html">CancelUpdateStack</a>, for example) as necessary.</p> <p>If you specify 0 for this parameter, CloudFormation still monitors the specified rollback triggers during stack creation and update operations. Then, for update operations, it begins disposing of old resources immediately once the operation completes.</p>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>Structure containing the rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.</p> <p>Rollback triggers enable you to have CloudFormation monitor the state of your application during stack creation and updating, and to roll back that operation if the application breaches the threshold of any of the alarms you\'ve specified. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-rollback-triggers.html">Monitor and Roll Back Stack Operations</a>.</p>',
            ),
          ),
        ),
        StackPolicyBody: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384))),
        StackPolicyURL: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1350))),
        NotificationARNs: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(NotificationARNSchema),
            v.maxLength(5),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TagSchema),
            v.maxLength(50),
          ),
        ),
        DisableRollback: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ClientRequestToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
        RetainExceptOnCreate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('UpdateStack'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionUpdateStack: oc
    .route({
      method: 'POST',
      path: '/#Action=UpdateStack',
      description:
        '<p>Updates a stack as specified in the template. After the call completes successfully, the stack update starts. You can check the status of the stack through the <a>DescribeStacks</a> action.</p> <p>To get a copy of the template for an existing stack, you can use the <a>GetTemplate</a> action.</p> <p>For more information about creating an update template, updating a stack, and monitoring the progress of the update, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks.html">Updating a Stack</a>.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('UpdateStack'), Version: v.literal('2010-05-15') })),
  getActionUpdateStackInstances: oc
    .route({
      method: 'GET',
      path: '/#Action=UpdateStackInstances',
      description:
        '<p>Updates the parameter values for stack instances for the specified accounts, within the specified Amazon Web Services Regions. A stack instance refers to a stack in a specific account and Region.</p> <p>You can only update stack instances in Amazon Web Services Regions and accounts where they already exist; to create additional stack instances, use <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CreateStackInstances.html">CreateStackInstances</a>.</p> <p>During stack set updates, any parameters overridden for a stack instance aren\'t updated, but retain their overridden value.</p> <p>You can only update the parameter <i>values</i> that are specified in the stack set; to add or delete a parameter itself, use <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_UpdateStackSet.html">UpdateStackSet</a> to update the stack set template. If you add a parameter to a template, before you can override the parameter value specified in the stack set you must first use <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_UpdateStackSet.html">UpdateStackSet</a> to update all stack instances with the updated template and parameter value specified in the stack set. Once a stack instance has been updated with the new parameter, you can then override the parameter value using <code>UpdateStackInstances</code>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackSetName: v.pipe(
          v.string(),
          v.regex(
            /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
          ),
        ),
        Accounts: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AccountSchema),
          ),
        ),
        DeploymentTargets: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Accounts: v.intersect([
                  AccountListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The names of one or more Amazon Web Services accounts for which you want to deploy stack set updates.',
                    ),
                  ),
                ]),
                AccountsUrl: v.intersect([
                  AccountsUrlSchema,
                  v.pipe(
                    v.any(),
                    v.description('Returns the value of the <code>AccountsUrl</code> property.'),
                  ),
                ]),
                OrganizationalUnitIds: v.intersect([
                  OrganizationalUnitIdListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The organization root ID or organizational unit (OU) IDs to which StackSets deploys.',
                    ),
                  ),
                ]),
                AccountFilterType: v.intersect([
                  AccountFilterTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Limit deployment targets to individual accounts or include additional accounts with provided OUs.</p> <p>The following is a list of possible values for the <code>AccountFilterType</code> operation.</p> <ul> <li> <p> <code>INTERSECTION</code>: StackSets deploys to the accounts specified in <code>Accounts</code> parameter. </p> </li> <li> <p> <code>DIFFERENCE</code>: StackSets excludes the accounts specified in <code>Accounts</code> parameter. This enables user to avoid certain accounts within an OU such as suspended accounts.</p> </li> <li> <p> <code>UNION</code>: StackSets includes additional accounts deployment targets. </p> <p>This is the default value if <code>AccountFilterType</code> is not provided. This enables user to update an entire OU and individual accounts from a different OU in one request, which used to be two separate requests.</p> </li> <li> <p> <code>NONE</code>: Deploys to all the accounts in specified organizational units (OU).</p> </li> </ul>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              "<p>[Service-managed permissions] The Organizations accounts to which StackSets deploys. StackSets doesn't deploy stack instances to the organization management account, even if the organization management account is in your organization or in an OU in your organization.</p> <p>For update operations, you can specify either <code>Accounts</code> or <code>OrganizationalUnitIds</code>. For create and delete operations, specify <code>OrganizationalUnitIds</code>.</p>",
            ),
          ),
        ),
        Regions: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(RegionSchema),
        ),
        ParameterOverrides: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ParameterSchema),
          ),
        ),
        OperationPreferences: v.optional(
          v.pipe(
            v.partial(
              v.object({
                RegionConcurrencyType: v.intersect([
                  RegionConcurrencyTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
                    ),
                  ),
                ]),
                RegionOrder: v.intersect([
                  RegionListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The order of the Regions where you want to perform the stack operation.',
                    ),
                  ),
                ]),
                FailureToleranceCount: v.intersect([
                  FailureToleranceCountSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
                    ),
                  ),
                ]),
                FailureTolerancePercentage: v.intersect([
                  FailureTolerancePercentageSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
                    ),
                  ),
                ]),
                MaxConcurrentCount: v.intersect([
                  MaxConcurrentCountSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
                    ),
                  ),
                ]),
                MaxConcurrentPercentage: v.intersect([
                  MaxConcurrentPercentageSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
            ),
          ),
        ),
        OperationId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
        CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
        Action: v.literal('UpdateStackInstances'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionUpdateStackInstances: oc
    .route({
      method: 'POST',
      path: '/#Action=UpdateStackInstances',
      description:
        '<p>Updates the parameter values for stack instances for the specified accounts, within the specified Amazon Web Services Regions. A stack instance refers to a stack in a specific account and Region.</p> <p>You can only update stack instances in Amazon Web Services Regions and accounts where they already exist; to create additional stack instances, use <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CreateStackInstances.html">CreateStackInstances</a>.</p> <p>During stack set updates, any parameters overridden for a stack instance aren\'t updated, but retain their overridden value.</p> <p>You can only update the parameter <i>values</i> that are specified in the stack set; to add or delete a parameter itself, use <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_UpdateStackSet.html">UpdateStackSet</a> to update the stack set template. If you add a parameter to a template, before you can override the parameter value specified in the stack set you must first use <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_UpdateStackSet.html">UpdateStackSet</a> to update all stack instances with the updated template and parameter value specified in the stack set. Once a stack instance has been updated with the new parameter, you can then override the parameter value using <code>UpdateStackInstances</code>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('UpdateStackInstances'), Version: v.literal('2010-05-15') }),
    ),
  getActionUpdateStackSet: oc
    .route({
      method: 'GET',
      path: '/#Action=UpdateStackSet',
      description:
        '<p>Updates the stack set, and associated stack instances in the specified accounts and Amazon Web Services Regions.</p> <p>Even if the stack set operation created by updating the stack set fails (completely or partially, below or above a specified failure tolerance), the stack set is updated with your changes. Subsequent <a>CreateStackInstances</a> calls on the specified stack set use the updated stack set.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        StackSetName: v.string(),
        Description: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        TemplateBody: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        TemplateURL: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        UsePreviousTemplate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Parameters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ParameterSchema),
          ),
        ),
        Capabilities: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(CapabilitySchema),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TagSchema),
            v.maxLength(50),
          ),
        ),
        OperationPreferences: v.optional(
          v.pipe(
            v.partial(
              v.object({
                RegionConcurrencyType: v.intersect([
                  RegionConcurrencyTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
                    ),
                  ),
                ]),
                RegionOrder: v.intersect([
                  RegionListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The order of the Regions where you want to perform the stack operation.',
                    ),
                  ),
                ]),
                FailureToleranceCount: v.intersect([
                  FailureToleranceCountSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
                    ),
                  ),
                ]),
                FailureTolerancePercentage: v.intersect([
                  FailureTolerancePercentageSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
                    ),
                  ),
                ]),
                MaxConcurrentCount: v.intersect([
                  MaxConcurrentCountSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
                    ),
                  ),
                ]),
                MaxConcurrentPercentage: v.intersect([
                  MaxConcurrentPercentageSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
            ),
          ),
        ),
        AdministrationRoleARN: v.optional(
          v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        ),
        ExecutionRoleName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z_0-9+=,.@-]+/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
        ),
        DeploymentTargets: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Accounts: v.intersect([
                  AccountListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The names of one or more Amazon Web Services accounts for which you want to deploy stack set updates.',
                    ),
                  ),
                ]),
                AccountsUrl: v.intersect([
                  AccountsUrlSchema,
                  v.pipe(
                    v.any(),
                    v.description('Returns the value of the <code>AccountsUrl</code> property.'),
                  ),
                ]),
                OrganizationalUnitIds: v.intersect([
                  OrganizationalUnitIdListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The organization root ID or organizational unit (OU) IDs to which StackSets deploys.',
                    ),
                  ),
                ]),
                AccountFilterType: v.intersect([
                  AccountFilterTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Limit deployment targets to individual accounts or include additional accounts with provided OUs.</p> <p>The following is a list of possible values for the <code>AccountFilterType</code> operation.</p> <ul> <li> <p> <code>INTERSECTION</code>: StackSets deploys to the accounts specified in <code>Accounts</code> parameter. </p> </li> <li> <p> <code>DIFFERENCE</code>: StackSets excludes the accounts specified in <code>Accounts</code> parameter. This enables user to avoid certain accounts within an OU such as suspended accounts.</p> </li> <li> <p> <code>UNION</code>: StackSets includes additional accounts deployment targets. </p> <p>This is the default value if <code>AccountFilterType</code> is not provided. This enables user to update an entire OU and individual accounts from a different OU in one request, which used to be two separate requests.</p> </li> <li> <p> <code>NONE</code>: Deploys to all the accounts in specified organizational units (OU).</p> </li> </ul>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              "<p>[Service-managed permissions] The Organizations accounts to which StackSets deploys. StackSets doesn't deploy stack instances to the organization management account, even if the organization management account is in your organization or in an OU in your organization.</p> <p>For update operations, you can specify either <code>Accounts</code> or <code>OrganizationalUnitIds</code>. For create and delete operations, specify <code>OrganizationalUnitIds</code>.</p>",
            ),
          ),
        ),
        PermissionModel: v.optional(v.picklist(['SERVICE_MANAGED', 'SELF_MANAGED'])),
        AutoDeployment: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Enabled: v.intersect([
                  AutoDeploymentNullableSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'If set to <code>true</code>, StackSets automatically deploys additional stack instances to Organizations accounts that are added to a target organization or organizational unit (OU) in the specified Regions. If an account is removed from a target organization or OU, StackSets deletes stack instances from the account in the specified Regions.',
                    ),
                  ),
                ]),
                RetainStacksOnAccountRemoval: v.intersect([
                  RetainStacksOnAccountRemovalNullableSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'If set to <code>true</code>, stack resources are retained when an account is removed from a target organization or OU. If set to <code>false</code>, stack resources are deleted. Specify only if <code>Enabled</code> is set to <code>True</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '[Service-managed permissions] Describes whether StackSets automatically deploys to Organizations accounts that are added to a target organization or organizational unit (OU).',
            ),
          ),
        ),
        OperationId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
        Accounts: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AccountSchema),
          ),
        ),
        Regions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(RegionSchema),
          ),
        ),
        CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
        ManagedExecution: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Active: v.intersect([
                  ManagedExecutionNullableSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "<p>When <code>true</code>, StackSets performs non-conflicting operations concurrently and queues conflicting operations. After conflicting operations finish, StackSets starts queued operations in request order.</p> <note> <p>If there are already running or queued operations, StackSets queues all incoming operations even if they are non-conflicting.</p> <p>You can't modify your stack set's execution configuration while there are running or queued operations for that stack set.</p> </note> <p>When <code>false</code> (default), StackSets performs one operation at a time in request order.</p>",
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
            ),
          ),
        ),
        Action: v.literal('UpdateStackSet'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionUpdateStackSet: oc
    .route({
      method: 'POST',
      path: '/#Action=UpdateStackSet',
      description:
        '<p>Updates the stack set, and associated stack instances in the specified accounts and Amazon Web Services Regions.</p> <p>Even if the stack set operation created by updating the stack set fails (completely or partially, below or above a specified failure tolerance), the stack set is updated with your changes. Subsequent <a>CreateStackInstances</a> calls on the specified stack set use the updated stack set.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('UpdateStackSet'), Version: v.literal('2010-05-15') })),
  getActionUpdateTerminationProtection: oc
    .route({
      method: 'GET',
      path: '/#Action=UpdateTerminationProtection',
      description:
        '<p>Updates termination protection for the specified stack. If a user attempts to delete a stack with termination protection enabled, the operation fails and the stack remains unchanged. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-protect-stacks.html">Protecting a Stack From Being Deleted</a> in the <i>CloudFormation User Guide</i>.</p> <p>For <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html">nested stacks</a>, termination protection is set on the root stack and can\'t be changed directly on the nested stack.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        EnableTerminationProtection: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        StackName: v.pipe(
          v.string(),
          v.regex(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/),
          v.minCodePoints(1),
        ),
        Action: v.literal('UpdateTerminationProtection'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionUpdateTerminationProtection: oc
    .route({
      method: 'POST',
      path: '/#Action=UpdateTerminationProtection',
      description:
        '<p>Updates termination protection for the specified stack. If a user attempts to delete a stack with termination protection enabled, the operation fails and the stack remains unchanged. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-protect-stacks.html">Protecting a Stack From Being Deleted</a> in the <i>CloudFormation User Guide</i>.</p> <p>For <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html">nested stacks</a>, termination protection is set on the root stack and can\'t be changed directly on the nested stack.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('UpdateTerminationProtection'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  getActionValidateTemplate: oc
    .route({
      method: 'GET',
      path: '/#Action=ValidateTemplate',
      description:
        "Validates a specified template. CloudFormation first checks if the template is valid JSON. If it isn't, CloudFormation checks if the template is valid YAML. If both these checks fail, CloudFormation returns a template validation error.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        TemplateBody: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        TemplateURL: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        Action: v.literal('ValidateTemplate'),
        Version: v.literal('2010-05-15'),
      }),
    ),
  postActionValidateTemplate: oc
    .route({
      method: 'POST',
      path: '/#Action=ValidateTemplate',
      description:
        "Validates a specified template. CloudFormation first checks if the template is valid JSON. If it isn't, CloudFormation checks if the template is valid YAML. If both these checks fail, CloudFormation returns a template validation error.",
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('ValidateTemplate'), Version: v.literal('2010-05-15') })),
}
