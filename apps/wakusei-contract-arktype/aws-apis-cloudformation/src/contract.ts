import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .input(type({ Action: type("'ActivateOrganizationsAccess'"), Version: type("'2010-05-15'") })),
  postActionActivateOrganizationsAccess: oc
    .route({
      method: 'POST',
      path: '/#Action=ActivateOrganizationsAccess',
      description:
        'Activate trusted access with Organizations. With trusted access between StackSets and Organizations activated, the management account has permissions to create and manage StackSets for your organization.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'ActivateOrganizationsAccess'"), Version: type("'2010-05-15'") })),
  getActionActivateType: oc
    .route({
      method: 'GET',
      path: '/#Action=ActivateType',
      description:
        '<p>Activates a public third-party extension, making it available for use in stack templates. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-public.html">Using public extensions</a> in the <i>CloudFormation User Guide</i>.</p> <p>Once you have activated a public third-party extension in your account and Region, use <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_SetTypeConfiguration.html">SetTypeConfiguration</a> to specify configuration properties for the extension. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        'Type?': type("'RESOURCE' | 'MODULE' | 'HOOK'"),
        'PublicTypeArn?': type('string')
          .and(
            /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}::type\/.+\/[0-9a-zA-Z]{12,40}\/.+/,
          )
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'PublisherId?': type('string')
          .and(/[0-9a-zA-Z]{12,40}/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
        'TypeName?': type('string')
          .and(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
          .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
          .narrow((data, ctx) => [...data].length <= 204 || ctx.mustBe('at most 204 characters')),
        'TypeNameAlias?': type('string')
          .and(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
          .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
          .narrow((data, ctx) => [...data].length <= 204 || ctx.mustBe('at most 204 characters')),
        'AutoUpdate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'LoggingConfig?': type({
          LogRoleArn: type(RoleArnSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) of the role that CloudFormation should assume when sending log entries to CloudWatch Logs.',
            ),
          ),
          LogGroupName: type(LogGroupNameSchema).and(
            type('unknown').describe(
              "The Amazon CloudWatch Logs group to which CloudFormation sends error logging information when invoking the extension's handlers.",
            ),
          ),
        }).describe('Contains logging configuration information for an extension.'),
        'ExecutionRoleArn?': type('string')
          .and(/arn:.+:iam::[0-9]{12}:role\/.+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'VersionBump?': type("'MAJOR' | 'MINOR'"),
        'MajorVersion?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100000'),
        Action: type("'ActivateType'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'ActivateType'"), Version: type("'2010-05-15'") })),
  getActionBatchDescribeTypeConfigurations: oc
    .route({
      method: 'GET',
      path: '/#Action=BatchDescribeTypeConfigurations',
      description:
        '<p>Returns configuration data for the specified CloudFormation extensions, from the CloudFormation registry for the account and Region.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        TypeConfigurationIdentifiers: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TypeConfigurationIdentifierSchema).array()).and(type('unknown[] >= 1')),
        ),
        Action: type("'BatchDescribeTypeConfigurations'"),
        Version: type("'2010-05-15'"),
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
      type({ Action: type("'BatchDescribeTypeConfigurations'"), Version: type("'2010-05-15'") }),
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
      type({
        StackName: type('string'),
        'ClientRequestToken?': type('string')
          .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        Action: type("'CancelUpdateStack'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'CancelUpdateStack'"), Version: type("'2010-05-15'") })),
  getActionContinueUpdateRollback: oc
    .route({
      method: 'GET',
      path: '/#Action=ContinueUpdateRollback',
      description:
        "<p>For a specified stack that's in the <code>UPDATE_ROLLBACK_FAILED</code> state, continues rolling it back to the <code>UPDATE_ROLLBACK_COMPLETE</code> state. Depending on the cause of the failure, you can manually <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html#troubleshooting-errors-update-rollback-failed\"> fix the error</a> and continue the rollback. By continuing the rollback, you can return your stack to a working state (the <code>UPDATE_ROLLBACK_COMPLETE</code> state), and then try to update the stack again.</p> <p>A stack goes into the <code>UPDATE_ROLLBACK_FAILED</code> state when CloudFormation can't roll back all changes after a failed stack update. For example, you might have a stack that's rolling back to an old database instance that was deleted outside of CloudFormation. Because CloudFormation doesn't know the database was deleted, it assumes that the database instance still exists and attempts to roll back to it, causing the update rollback to fail.</p>",
      successDescription: 'Success',
    })
    .input(
      type({
        StackName: type('string')
          .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        'RoleARN?': type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'ResourcesToSkip?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ResourceToSkipSchema).array(),
        ),
        'ClientRequestToken?': type('string')
          .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        Action: type("'ContinueUpdateRollback'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'ContinueUpdateRollback'"), Version: type("'2010-05-15'") })),
  getActionCreateChangeSet: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateChangeSet',
      description:
        "<p>Creates a list of changes that will be applied to a stack so that you can review the changes before executing them. You can create a change set for a stack that doesn't exist or an existing stack. If you create a change set for a stack that doesn't exist, the change set shows all of the resources that CloudFormation will create. If you create a change set for an existing stack, CloudFormation compares the stack's information with the information that you submit in the change set and lists the differences. Use change sets to understand which resources CloudFormation will create or change, and how it will change resources in an existing stack, before you create or update a stack.</p> <p>To create a change set for a stack that doesn't exist, for the <code>ChangeSetType</code> parameter, specify <code>CREATE</code>. To create a change set for an existing stack, specify <code>UPDATE</code> for the <code>ChangeSetType</code> parameter. To create a change set for an import operation, specify <code>IMPORT</code> for the <code>ChangeSetType</code> parameter. After the <code>CreateChangeSet</code> call successfully completes, CloudFormation starts creating the change set. To check the status of the change set or to review it, use the <a>DescribeChangeSet</a> action.</p> <p>When you are satisfied with the changes the change set will make, execute the change set by using the <a>ExecuteChangeSet</a> action. CloudFormation doesn't make changes until you execute the change set.</p> <p>To create a change set for the entire stack hierarchy, set <code>IncludeNestedStacks</code> to <code>True</code>.</p>",
      successDescription: 'Success',
    })
    .input(
      type({
        StackName: type('string')
          .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        'TemplateBody?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'TemplateURL?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'UsePreviousTemplate?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'Parameters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ParameterSchema).array(),
        ),
        'Capabilities?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CapabilitySchema).array(),
        ),
        'ResourceTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ResourceTypeSchema).array(),
        ),
        'RoleARN?': type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'RollbackConfiguration?': type({
          'RollbackTriggers?': type(RollbackTriggersSchema).and(
            type('unknown').describe(
              "<p>The triggers to monitor during stack creation or update actions.</p> <p>By default, CloudFormation saves the rollback triggers specified for a stack and applies them to any subsequent update operations for the stack, unless you specify otherwise. If you do specify rollback triggers for this parameter, those triggers replace any list of triggers previously specified for the stack. This means:</p> <ul> <li> <p>To use the rollback triggers previously specified for this stack, if any, don't specify this parameter.</p> </li> <li> <p>To specify new or updated rollback triggers, you must specify <i>all</i> the triggers that you want used for this stack, even triggers you've specified before (for example, when creating the stack or during a previous stack update). Any triggers that you don't include in the updated list of triggers are no longer applied to the stack.</p> </li> <li> <p>To remove all currently specified triggers, specify an empty list for this parameter.</p> </li> </ul> <p>If a specified trigger is missing, the entire stack operation fails and is rolled back.</p>",
            ),
          ),
          'MonitoringTimeInMinutes?': type(MonitoringTimeInMinutesSchema).and(
            type('unknown').describe(
              '<p>The amount of time, in minutes, during which CloudFormation should monitor all the rollback triggers after the stack creation or update operation deploys all necessary resources.</p> <p>The default is 0 minutes.</p> <p>If you specify a monitoring period but don\'t specify any rollback triggers, CloudFormation still waits the specified period of time before cleaning up old resources after update operations. You can use this monitoring period to perform any manual stack validation desired, and manually cancel the stack creation or update (using <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CancelUpdateStack.html">CancelUpdateStack</a>, for example) as necessary.</p> <p>If you specify 0 for this parameter, CloudFormation still monitors the specified rollback triggers during stack creation and update operations. Then, for update operations, it begins disposing of old resources immediately once the operation completes.</p>',
            ),
          ),
        }).describe(
          '<p>Structure containing the rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.</p> <p>Rollback triggers enable you to have CloudFormation monitor the state of your application during stack creation and updating, and to roll back that operation if the application breaches the threshold of any of the alarms you\'ve specified. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-rollback-triggers.html">Monitor and Roll Back Stack Operations</a>.</p>',
        ),
        'NotificationARNs?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(NotificationARNSchema).array()).and(type('unknown[] <= 5')),
        ),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).array()).and(type('unknown[] <= 50')),
        ),
        ChangeSetName: type('string')
          .and(/[a-zA-Z][-a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'ClientToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'ChangeSetType?': type("'CREATE' | 'UPDATE' | 'IMPORT'"),
        'ResourcesToImport?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ResourceToImportSchema).array()).and(type('unknown[] <= 200')),
        ),
        'IncludeNestedStacks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'OnStackFailure?': type("'DO_NOTHING' | 'ROLLBACK' | 'DELETE'"),
        Action: type("'CreateChangeSet'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'CreateChangeSet'"), Version: type("'2010-05-15'") })),
  getActionCreateStack: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateStack',
      description:
        'Creates a stack as specified in the template. After the call completes successfully, the stack creation starts. You can check the status of the stack through the <a>DescribeStacks</a> operation.',
      successDescription: 'Success',
    })
    .input(
      type({
        StackName: type('string'),
        'TemplateBody?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'TemplateURL?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'Parameters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ParameterSchema).array(),
        ),
        'DisableRollback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'RollbackConfiguration?': type({
          'RollbackTriggers?': type(RollbackTriggersSchema).and(
            type('unknown').describe(
              "<p>The triggers to monitor during stack creation or update actions.</p> <p>By default, CloudFormation saves the rollback triggers specified for a stack and applies them to any subsequent update operations for the stack, unless you specify otherwise. If you do specify rollback triggers for this parameter, those triggers replace any list of triggers previously specified for the stack. This means:</p> <ul> <li> <p>To use the rollback triggers previously specified for this stack, if any, don't specify this parameter.</p> </li> <li> <p>To specify new or updated rollback triggers, you must specify <i>all</i> the triggers that you want used for this stack, even triggers you've specified before (for example, when creating the stack or during a previous stack update). Any triggers that you don't include in the updated list of triggers are no longer applied to the stack.</p> </li> <li> <p>To remove all currently specified triggers, specify an empty list for this parameter.</p> </li> </ul> <p>If a specified trigger is missing, the entire stack operation fails and is rolled back.</p>",
            ),
          ),
          'MonitoringTimeInMinutes?': type(MonitoringTimeInMinutesSchema).and(
            type('unknown').describe(
              '<p>The amount of time, in minutes, during which CloudFormation should monitor all the rollback triggers after the stack creation or update operation deploys all necessary resources.</p> <p>The default is 0 minutes.</p> <p>If you specify a monitoring period but don\'t specify any rollback triggers, CloudFormation still waits the specified period of time before cleaning up old resources after update operations. You can use this monitoring period to perform any manual stack validation desired, and manually cancel the stack creation or update (using <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CancelUpdateStack.html">CancelUpdateStack</a>, for example) as necessary.</p> <p>If you specify 0 for this parameter, CloudFormation still monitors the specified rollback triggers during stack creation and update operations. Then, for update operations, it begins disposing of old resources immediately once the operation completes.</p>',
            ),
          ),
        }).describe(
          '<p>Structure containing the rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.</p> <p>Rollback triggers enable you to have CloudFormation monitor the state of your application during stack creation and updating, and to roll back that operation if the application breaches the threshold of any of the alarms you\'ve specified. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-rollback-triggers.html">Monitor and Roll Back Stack Operations</a>.</p>',
        ),
        'TimeoutInMinutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'NotificationARNs?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(NotificationARNSchema).array()).and(type('unknown[] <= 5')),
        ),
        'Capabilities?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CapabilitySchema).array(),
        ),
        'ResourceTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ResourceTypeSchema).array(),
        ),
        'RoleARN?': type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'OnFailure?': type("'DO_NOTHING' | 'ROLLBACK' | 'DELETE'"),
        'StackPolicyBody?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          ),
        'StackPolicyURL?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1350 || ctx.mustBe('at most 1350 characters')),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).array()).and(type('unknown[] <= 50')),
        ),
        'ClientRequestToken?': type('string')
          .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'EnableTerminationProtection?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'RetainExceptOnCreate?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        Action: type("'CreateStack'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'CreateStack'"), Version: type("'2010-05-15'") })),
  getActionCreateStackInstances: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateStackInstances',
      description:
        'Creates stack instances for the specified accounts, within the specified Amazon Web Services Regions. A stack instance refers to a stack in a specific account and Region. You must specify at least one value for either <code>Accounts</code> or <code>DeploymentTargets</code>, and you must specify at least one value for <code>Regions</code>.',
      successDescription: 'Success',
    })
    .input(
      type({
        StackSetName: type('string'),
        'Accounts?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AccountSchema).array(),
        ),
        'DeploymentTargets?': type({
          'Accounts?': type(AccountListSchema).and(
            type('unknown').describe(
              'The names of one or more Amazon Web Services accounts for which you want to deploy stack set updates.',
            ),
          ),
          'AccountsUrl?': type(AccountsUrlSchema).and(
            type('unknown').describe('Returns the value of the <code>AccountsUrl</code> property.'),
          ),
          'OrganizationalUnitIds?': type(OrganizationalUnitIdListSchema).and(
            type('unknown').describe(
              'The organization root ID or organizational unit (OU) IDs to which StackSets deploys.',
            ),
          ),
          'AccountFilterType?': type(AccountFilterTypeSchema).and(
            type('unknown').describe(
              '<p>Limit deployment targets to individual accounts or include additional accounts with provided OUs.</p> <p>The following is a list of possible values for the <code>AccountFilterType</code> operation.</p> <ul> <li> <p> <code>INTERSECTION</code>: StackSets deploys to the accounts specified in <code>Accounts</code> parameter. </p> </li> <li> <p> <code>DIFFERENCE</code>: StackSets excludes the accounts specified in <code>Accounts</code> parameter. This enables user to avoid certain accounts within an OU such as suspended accounts.</p> </li> <li> <p> <code>UNION</code>: StackSets includes additional accounts deployment targets. </p> <p>This is the default value if <code>AccountFilterType</code> is not provided. This enables user to update an entire OU and individual accounts from a different OU in one request, which used to be two separate requests.</p> </li> <li> <p> <code>NONE</code>: Deploys to all the accounts in specified organizational units (OU).</p> </li> </ul>',
            ),
          ),
        }).describe(
          "<p>[Service-managed permissions] The Organizations accounts to which StackSets deploys. StackSets doesn't deploy stack instances to the organization management account, even if the organization management account is in your organization or in an OU in your organization.</p> <p>For update operations, you can specify either <code>Accounts</code> or <code>OrganizationalUnitIds</code>. For create and delete operations, specify <code>OrganizationalUnitIds</code>.</p>",
        ),
        Regions: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(RegionSchema).array(),
        ),
        'ParameterOverrides?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ParameterSchema).array(),
        ),
        'OperationPreferences?': type({
          'RegionConcurrencyType?': type(RegionConcurrencyTypeSchema).and(
            type('unknown').describe(
              'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
            ),
          ),
          'RegionOrder?': type(RegionListSchema).and(
            type('unknown').describe(
              'The order of the Regions where you want to perform the stack operation.',
            ),
          ),
          'FailureToleranceCount?': type(FailureToleranceCountSchema).and(
            type('unknown').describe(
              "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
            ),
          ),
          'FailureTolerancePercentage?': type(FailureTolerancePercentageSchema).and(
            type('unknown').describe(
              "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
            ),
          ),
          'MaxConcurrentCount?': type(MaxConcurrentCountSchema).and(
            type('unknown').describe(
              '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
            ),
          ),
          'MaxConcurrentPercentage?': type(MaxConcurrentPercentageSchema).and(
            type('unknown').describe(
              '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
            ),
          ),
        }).describe(
          '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
        ),
        'OperationId?': type('string')
          .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'CallAs?': type("'SELF' | 'DELEGATED_ADMIN'"),
        Action: type("'CreateStackInstances'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'CreateStackInstances'"), Version: type("'2010-05-15'") })),
  getActionCreateStackSet: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateStackSet',
      description: 'Creates a stack set.',
      successDescription: 'Success',
    })
    .input(
      type({
        StackSetName: type('string'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'TemplateBody?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'TemplateURL?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'StackId?': type('string'),
        'Parameters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ParameterSchema).array(),
        ),
        'Capabilities?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CapabilitySchema).array(),
        ),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).array()).and(type('unknown[] <= 50')),
        ),
        'AdministrationRoleARN?': type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'ExecutionRoleName?': type('string')
          .and(/[a-zA-Z_0-9+=,.@-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'PermissionModel?': type("'SERVICE_MANAGED' | 'SELF_MANAGED'"),
        'AutoDeployment?': type({
          'Enabled?': type(AutoDeploymentNullableSchema).and(
            type('unknown').describe(
              'If set to <code>true</code>, StackSets automatically deploys additional stack instances to Organizations accounts that are added to a target organization or organizational unit (OU) in the specified Regions. If an account is removed from a target organization or OU, StackSets deletes stack instances from the account in the specified Regions.',
            ),
          ),
          'RetainStacksOnAccountRemoval?': type(RetainStacksOnAccountRemovalNullableSchema).and(
            type('unknown').describe(
              'If set to <code>true</code>, stack resources are retained when an account is removed from a target organization or OU. If set to <code>false</code>, stack resources are deleted. Specify only if <code>Enabled</code> is set to <code>True</code>.',
            ),
          ),
        }).describe(
          '[Service-managed permissions] Describes whether StackSets automatically deploys to Organizations accounts that are added to a target organization or organizational unit (OU).',
        ),
        'CallAs?': type("'SELF' | 'DELEGATED_ADMIN'"),
        'ClientRequestToken?': type('string')
          .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'ManagedExecution?': type({
          'Active?': type(ManagedExecutionNullableSchema).and(
            type('unknown').describe(
              "<p>When <code>true</code>, StackSets performs non-conflicting operations concurrently and queues conflicting operations. After conflicting operations finish, StackSets starts queued operations in request order.</p> <note> <p>If there are already running or queued operations, StackSets queues all incoming operations even if they are non-conflicting.</p> <p>You can't modify your stack set's execution configuration while there are running or queued operations for that stack set.</p> </note> <p>When <code>false</code> (default), StackSets performs one operation at a time in request order.</p>",
            ),
          ),
        }).describe(
          'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
        ),
        Action: type("'CreateStackSet'"),
        Version: type("'2010-05-15'"),
      }),
    ),
  postActionCreateStackSet: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateStackSet',
      description: 'Creates a stack set.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'CreateStackSet'"), Version: type("'2010-05-15'") })),
  getActionDeactivateOrganizationsAccess: oc
    .route({
      method: 'GET',
      path: '/#Action=DeactivateOrganizationsAccess',
      description:
        'Deactivates trusted access with Organizations. If trusted access is deactivated, the management account does not have permissions to create and manage service-managed StackSets for your organization.',
      successDescription: 'Success',
    })
    .input(
      type({ Action: type("'DeactivateOrganizationsAccess'"), Version: type("'2010-05-15'") }),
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
      type({ Action: type("'DeactivateOrganizationsAccess'"), Version: type("'2010-05-15'") }),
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
      type({
        'TypeName?': type('string')
          .and(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
          .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
          .narrow((data, ctx) => [...data].length <= 204 || ctx.mustBe('at most 204 characters')),
        'Type?': type("'RESOURCE' | 'MODULE' | 'HOOK'"),
        'Arn?': type('string')
          .and(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\/.+/)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        Action: type("'DeactivateType'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'DeactivateType'"), Version: type("'2010-05-15'") })),
  getActionDeleteChangeSet: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteChangeSet',
      description:
        '<p>Deletes the specified change set. Deleting change sets ensures that no one executes the wrong change set.</p> <p>If the call successfully completes, CloudFormation successfully deleted the change set.</p> <p>If <code>IncludeNestedStacks</code> specifies <code>True</code> during the creation of the nested change set, then <code>DeleteChangeSet</code> will delete all change sets that belong to the stacks hierarchy and will also delete all change sets for nested stacks with the status of <code>REVIEW_IN_PROGRESS</code>.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        ChangeSetName: type('string')
          .and(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
        'StackName?': type('string')
          .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        Action: type("'DeleteChangeSet'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'DeleteChangeSet'"), Version: type("'2010-05-15'") })),
  getActionDeleteStack: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteStack',
      description:
        "Deletes a specified stack. Once the call completes successfully, stack deletion starts. Deleted stacks don't show up in the <a>DescribeStacks</a> operation if the deletion has been completed successfully.",
      successDescription: 'Success',
    })
    .input(
      type({
        StackName: type('string'),
        'RetainResources?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(LogicalResourceIdSchema).array(),
        ),
        'RoleARN?': type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'ClientRequestToken?': type('string')
          .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        Action: type("'DeleteStack'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'DeleteStack'"), Version: type("'2010-05-15'") })),
  getActionDeleteStackInstances: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteStackInstances',
      description:
        'Deletes stack instances for the specified accounts, in the specified Amazon Web Services Regions.',
      successDescription: 'Success',
    })
    .input(
      type({
        StackSetName: type('string'),
        'Accounts?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AccountSchema).array(),
        ),
        'DeploymentTargets?': type({
          'Accounts?': type(AccountListSchema).and(
            type('unknown').describe(
              'The names of one or more Amazon Web Services accounts for which you want to deploy stack set updates.',
            ),
          ),
          'AccountsUrl?': type(AccountsUrlSchema).and(
            type('unknown').describe('Returns the value of the <code>AccountsUrl</code> property.'),
          ),
          'OrganizationalUnitIds?': type(OrganizationalUnitIdListSchema).and(
            type('unknown').describe(
              'The organization root ID or organizational unit (OU) IDs to which StackSets deploys.',
            ),
          ),
          'AccountFilterType?': type(AccountFilterTypeSchema).and(
            type('unknown').describe(
              '<p>Limit deployment targets to individual accounts or include additional accounts with provided OUs.</p> <p>The following is a list of possible values for the <code>AccountFilterType</code> operation.</p> <ul> <li> <p> <code>INTERSECTION</code>: StackSets deploys to the accounts specified in <code>Accounts</code> parameter. </p> </li> <li> <p> <code>DIFFERENCE</code>: StackSets excludes the accounts specified in <code>Accounts</code> parameter. This enables user to avoid certain accounts within an OU such as suspended accounts.</p> </li> <li> <p> <code>UNION</code>: StackSets includes additional accounts deployment targets. </p> <p>This is the default value if <code>AccountFilterType</code> is not provided. This enables user to update an entire OU and individual accounts from a different OU in one request, which used to be two separate requests.</p> </li> <li> <p> <code>NONE</code>: Deploys to all the accounts in specified organizational units (OU).</p> </li> </ul>',
            ),
          ),
        }).describe(
          "<p>[Service-managed permissions] The Organizations accounts to which StackSets deploys. StackSets doesn't deploy stack instances to the organization management account, even if the organization management account is in your organization or in an OU in your organization.</p> <p>For update operations, you can specify either <code>Accounts</code> or <code>OrganizationalUnitIds</code>. For create and delete operations, specify <code>OrganizationalUnitIds</code>.</p>",
        ),
        Regions: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(RegionSchema).array(),
        ),
        'OperationPreferences?': type({
          'RegionConcurrencyType?': type(RegionConcurrencyTypeSchema).and(
            type('unknown').describe(
              'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
            ),
          ),
          'RegionOrder?': type(RegionListSchema).and(
            type('unknown').describe(
              'The order of the Regions where you want to perform the stack operation.',
            ),
          ),
          'FailureToleranceCount?': type(FailureToleranceCountSchema).and(
            type('unknown').describe(
              "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
            ),
          ),
          'FailureTolerancePercentage?': type(FailureTolerancePercentageSchema).and(
            type('unknown').describe(
              "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
            ),
          ),
          'MaxConcurrentCount?': type(MaxConcurrentCountSchema).and(
            type('unknown').describe(
              '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
            ),
          ),
          'MaxConcurrentPercentage?': type(MaxConcurrentPercentageSchema).and(
            type('unknown').describe(
              '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
            ),
          ),
        }).describe(
          '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
        ),
        RetainStacks: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'OperationId?': type('string')
          .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'CallAs?': type("'SELF' | 'DELEGATED_ADMIN'"),
        Action: type("'DeleteStackInstances'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'DeleteStackInstances'"), Version: type("'2010-05-15'") })),
  getActionDeleteStackSet: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteStackSet',
      description:
        'Deletes a stack set. Before you can delete a stack set, all its member stack instances must be deleted. For more information about how to complete this, see <a>DeleteStackInstances</a>.',
      successDescription: 'Success',
    })
    .input(
      type({
        StackSetName: type('string'),
        'CallAs?': type("'SELF' | 'DELEGATED_ADMIN'"),
        Action: type("'DeleteStackSet'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'DeleteStackSet'"), Version: type("'2010-05-15'") })),
  getActionDeregisterType: oc
    .route({
      method: 'GET',
      path: '/#Action=DeregisterType',
      description:
        '<p>Marks an extension or extension version as <code>DEPRECATED</code> in the CloudFormation registry, removing it from active use. Deprecated extensions or extension versions cannot be used in CloudFormation operations.</p> <p>To deregister an entire extension, you must individually deregister all active versions of that extension. If an extension has only a single active version, deregistering that version results in the extension itself being deregistered and marked as deprecated in the registry.</p> <p>You can\'t deregister the default version of an extension if there are other active version of that extension. If you do deregister the default version of an extension, the extension type itself is deregistered as well and marked as deprecated.</p> <p>To view the deprecation status of an extension or extension version, use <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DescribeType.html">DescribeType</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        'Arn?': type('string')
          .and(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\/.+/)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'Type?': type("'RESOURCE' | 'MODULE' | 'HOOK'"),
        'TypeName?': type('string')
          .and(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
          .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
          .narrow((data, ctx) => [...data].length <= 204 || ctx.mustBe('at most 204 characters')),
        'VersionId?': type('string')
          .and(/[A-Za-z0-9-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        Action: type("'DeregisterType'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'DeregisterType'"), Version: type("'2010-05-15'") })),
  getActionDescribeAccountLimits: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeAccountLimits',
      description:
        'Retrieves your account\'s CloudFormation limits, such as the maximum number of stacks that you can create in your account. For more information about account limits, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cloudformation-limits.html">CloudFormation Quotas</a> in the <i>CloudFormation User Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      type({
        'NextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        Action: type("'DescribeAccountLimits'"),
        Version: type("'2010-05-15'"),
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
      type({
        'NextToken?': type('string'),
        Action: type("'DescribeAccountLimits'"),
        Version: type("'2010-05-15'"),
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
      type({
        ChangeSetName: type('string')
          .and(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
        'StackName?': type('string')
          .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        'NextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        Action: type("'DescribeChangeSet'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'DescribeChangeSet'"), Version: type("'2010-05-15'") })),
  getActionDescribeChangeSetHooks: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeChangeSetHooks',
      description:
        'Returns hook-related information for the change set and a list of changes that CloudFormation makes when you run the change set.',
      successDescription: 'Success',
    })
    .input(
      type({
        ChangeSetName: type('string')
          .and(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
        'StackName?': type('string')
          .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        'NextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'LogicalResourceId?': type('string'),
        Action: type("'DescribeChangeSetHooks'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'DescribeChangeSetHooks'"), Version: type("'2010-05-15'") })),
  getActionDescribeOrganizationsAccess: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeOrganizationsAccess',
      description:
        "Retrieves information about the account's <code>OrganizationAccess</code> status. This API can be called either by the management account or the delegated administrator by using the <code>CallAs</code> parameter. This API can also be called without the <code>CallAs</code> parameter by the management account.",
      successDescription: 'Success',
    })
    .input(
      type({
        'CallAs?': type("'SELF' | 'DELEGATED_ADMIN'"),
        Action: type("'DescribeOrganizationsAccess'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'DescribeOrganizationsAccess'"), Version: type("'2010-05-15'") })),
  getActionDescribePublisher: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribePublisher',
      description:
        '<p>Returns information about a CloudFormation extension publisher.</p> <p>If you don\'t supply a <code>PublisherId</code>, and you have registered as an extension publisher, <code>DescribePublisher</code> returns information about your own publisher account.</p> <p>For more information about registering as a publisher, see:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterPublisher.html">RegisterPublisher</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html">Publishing extensions to make them available for public use</a> in the <i>CloudFormation CLI User Guide</i> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      type({
        'PublisherId?': type('string')
          .and(/[0-9a-zA-Z]{12,40}/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
        Action: type("'DescribePublisher'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'DescribePublisher'"), Version: type("'2010-05-15'") })),
  getActionDescribeStackDriftDetectionStatus: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeStackDriftDetectionStatus',
      description:
        '<p>Returns information about a stack drift detection operation. A stack drift detection operation detects whether a stack\'s actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. A stack is considered to have drifted if one or more of its resources have drifted. For more information about stack and resource drift, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.</p> <p>Use <a>DetectStackDrift</a> to initiate a stack drift detection operation. <code>DetectStackDrift</code> returns a <code>StackDriftDetectionId</code> you can use to monitor the progress of the operation using <code>DescribeStackDriftDetectionStatus</code>. Once the drift detection operation has completed, use <a>DescribeStackResourceDrifts</a> to return drift information about the stack and its resources.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        StackDriftDetectionId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        Action: type("'DescribeStackDriftDetectionStatus'"),
        Version: type("'2010-05-15'"),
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
      type({ Action: type("'DescribeStackDriftDetectionStatus'"), Version: type("'2010-05-15'") }),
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
      type({
        'StackName?': type('string'),
        'NextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        Action: type("'DescribeStackEvents'"),
        Version: type("'2010-05-15'"),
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
      type({
        'NextToken?': type('string'),
        Action: type("'DescribeStackEvents'"),
        Version: type("'2010-05-15'"),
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
      type({
        StackSetName: type('string'),
        StackInstanceAccount: type('string').and(/^[0-9]{12}$/),
        StackInstanceRegion: type('string').and(/^[a-zA-Z0-9-]{1,128}$/),
        'CallAs?': type("'SELF' | 'DELEGATED_ADMIN'"),
        Action: type("'DescribeStackInstance'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'DescribeStackInstance'"), Version: type("'2010-05-15'") })),
  getActionDescribeStackResource: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeStackResource',
      description:
        '<p>Returns a description of the specified resource in the specified stack.</p> <p>For deleted stacks, DescribeStackResource returns resource information for up to 90 days after the stack has been deleted.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        StackName: type('string'),
        LogicalResourceId: type('string'),
        Action: type("'DescribeStackResource'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'DescribeStackResource'"), Version: type("'2010-05-15'") })),
  getActionDescribeStackResourceDrifts: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeStackResourceDrifts',
      description:
        "<p>Returns drift information for the resources that have been checked for drift in the specified stack. This includes actual and expected configuration values for resources where CloudFormation detects configuration drift.</p> <p>For a given stack, there will be one <code>StackResourceDrift</code> for each stack resource that has been checked for drift. Resources that haven't yet been checked for drift aren't included. Resources that don't currently support drift detection aren't checked, and so not included. For a list of resources that support drift detection, see <a href=\"https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html\">Resources that Support Drift Detection</a>.</p> <p>Use <a>DetectStackResourceDrift</a> to detect drift on individual resources, or <a>DetectStackDrift</a> to detect drift on all supported resources for a given stack.</p>",
      successDescription: 'Success',
    })
    .input(
      type({
        StackName: type('string')
          .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        'StackResourceDriftStatusFilters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StackResourceDriftStatusSchema).array()).and(type('1 <= unknown[] <= 4')),
        ),
        'NextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'MaxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        Action: type("'DescribeStackResourceDrifts'"),
        Version: type("'2010-05-15'"),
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
      type({
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
        Action: type("'DescribeStackResourceDrifts'"),
        Version: type("'2010-05-15'"),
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
      type({
        'StackName?': type('string'),
        'LogicalResourceId?': type('string'),
        'PhysicalResourceId?': type('string'),
        Action: type("'DescribeStackResources'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'DescribeStackResources'"), Version: type("'2010-05-15'") })),
  getActionDescribeStackSet: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeStackSet',
      description: 'Returns the description of the specified StackSet.',
      successDescription: 'Success',
    })
    .input(
      type({
        StackSetName: type('string'),
        'CallAs?': type("'SELF' | 'DELEGATED_ADMIN'"),
        Action: type("'DescribeStackSet'"),
        Version: type("'2010-05-15'"),
      }),
    ),
  postActionDescribeStackSet: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeStackSet',
      description: 'Returns the description of the specified StackSet.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'DescribeStackSet'"), Version: type("'2010-05-15'") })),
  getActionDescribeStackSetOperation: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeStackSetOperation',
      description: 'Returns the description of the specified StackSet operation.',
      successDescription: 'Success',
    })
    .input(
      type({
        StackSetName: type('string'),
        OperationId: type('string')
          .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'CallAs?': type("'SELF' | 'DELEGATED_ADMIN'"),
        Action: type("'DescribeStackSetOperation'"),
        Version: type("'2010-05-15'"),
      }),
    ),
  postActionDescribeStackSetOperation: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeStackSetOperation',
      description: 'Returns the description of the specified StackSet operation.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'DescribeStackSetOperation'"), Version: type("'2010-05-15'") })),
  getActionDescribeStacks: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeStacks',
      description:
        "<p>Returns the description for the specified stack; if no stack name was specified, then it returns the description for all the stacks created.</p> <note> <p>If the stack doesn't exist, an <code>ValidationError</code> is returned.</p> </note>",
      successDescription: 'Success',
    })
    .input(
      type({
        'StackName?': type('string'),
        'NextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        Action: type("'DescribeStacks'"),
        Version: type("'2010-05-15'"),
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
      type({
        'NextToken?': type('string'),
        Action: type("'DescribeStacks'"),
        Version: type("'2010-05-15'"),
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
      type({
        'Type?': type("'RESOURCE' | 'MODULE' | 'HOOK'"),
        'TypeName?': type('string')
          .and(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
          .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
          .narrow((data, ctx) => [...data].length <= 204 || ctx.mustBe('at most 204 characters')),
        'Arn?': type('string')
          .and(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'VersionId?': type('string')
          .and(/[A-Za-z0-9-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'PublisherId?': type('string')
          .and(/[0-9a-zA-Z]{12,40}/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
        'PublicVersionNumber?': type('string')
          .and(/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(.*)$/)
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters')),
        Action: type("'DescribeType'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'DescribeType'"), Version: type("'2010-05-15'") })),
  getActionDescribeTypeRegistration: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeTypeRegistration',
      description:
        "<p>Returns information about an extension's registration, including its current status and type and version identifiers.</p> <p>When you initiate a registration request using <a>RegisterType</a>, you can then use <a>DescribeTypeRegistration</a> to monitor the progress of that registration request.</p> <p>Once the registration request has completed, use <a>DescribeType</a> to return detailed information about an extension.</p>",
      successDescription: 'Success',
    })
    .input(
      type({
        RegistrationToken: type('string')
          .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        Action: type("'DescribeTypeRegistration'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'DescribeTypeRegistration'"), Version: type("'2010-05-15'") })),
  getActionDetectStackDrift: oc
    .route({
      method: 'GET',
      path: '/#Action=DetectStackDrift',
      description:
        '<p>Detects whether a stack\'s actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. For each resource in the stack that supports drift detection, CloudFormation compares the actual configuration of the resource with its expected template configuration. Only resource properties explicitly defined in the stack template are checked for drift. A stack is considered to have drifted if one or more of its resources differ from their expected template configurations. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.</p> <p>Use <code>DetectStackDrift</code> to detect drift on all supported resources for a given stack, or <a>DetectStackResourceDrift</a> to detect drift on individual resources.</p> <p>For a list of stack resources that currently support drift detection, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html">Resources that Support Drift Detection</a>.</p> <p> <code>DetectStackDrift</code> can take up to several minutes, depending on the number of resources contained within the stack. Use <a>DescribeStackDriftDetectionStatus</a> to monitor the progress of a detect stack drift operation. Once the drift detection operation has completed, use <a>DescribeStackResourceDrifts</a> to return drift information about the stack and its resources.</p> <p>When detecting drift on a stack, CloudFormation doesn\'t detect drift on any nested stacks belonging to that stack. Perform <code>DetectStackDrift</code> directly on the nested stack itself.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        StackName: type('string')
          .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        'LogicalResourceIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(LogicalResourceIdSchema).array()).and(type('1 <= unknown[] <= 200')),
        ),
        Action: type("'DetectStackDrift'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'DetectStackDrift'"), Version: type("'2010-05-15'") })),
  getActionDetectStackResourceDrift: oc
    .route({
      method: 'GET',
      path: '/#Action=DetectStackResourceDrift',
      description:
        '<p>Returns information about whether a resource\'s actual configuration differs, or has <i>drifted</i>, from its expected configuration, as defined in the stack template and any values specified as template parameters. This information includes actual and expected property values for resources in which CloudFormation detects drift. Only resource properties explicitly defined in the stack template are checked for drift. For more information about stack and resource drift, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html">Detecting Unregulated Configuration Changes to Stacks and Resources</a>.</p> <p>Use <code>DetectStackResourceDrift</code> to detect drift on individual resources, or <a>DetectStackDrift</a> to detect drift on all resources in a given stack that support drift detection.</p> <p>Resources that don\'t currently support drift detection can\'t be checked. For a list of resources that support drift detection, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift-resource-list.html">Resources that Support Drift Detection</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        StackName: type('string')
          .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        LogicalResourceId: type('string'),
        Action: type("'DetectStackResourceDrift'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'DetectStackResourceDrift'"), Version: type("'2010-05-15'") })),
  getActionDetectStackSetDrift: oc
    .route({
      method: 'GET',
      path: '/#Action=DetectStackSetDrift',
      description:
        '<p>Detect drift on a stack set. When CloudFormation performs drift detection on a stack set, it performs drift detection on the stack associated with each stack instance in the stack set. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-drift.html">How CloudFormation performs drift detection on a stack set</a>.</p> <p> <code>DetectStackSetDrift</code> returns the <code>OperationId</code> of the stack set drift detection operation. Use this operation id with <a>DescribeStackSetOperation</a> to monitor the progress of the drift detection operation. The drift detection operation may take some time, depending on the number of stack instances included in the stack set, in addition to the number of resources included in each stack.</p> <p>Once the operation has completed, use the following actions to return drift information:</p> <ul> <li> <p>Use <a>DescribeStackSet</a> to return detailed information about the stack set, including detailed information about the last <i>completed</i> drift operation performed on the stack set. (Information about drift operations that are in progress isn\'t included.)</p> </li> <li> <p>Use <a>ListStackInstances</a> to return a list of stack instances belonging to the stack set, including the drift status and last drift time checked of each instance.</p> </li> <li> <p>Use <a>DescribeStackInstance</a> to return detailed information about a specific stack instance, including its drift status and last drift time checked.</p> </li> </ul> <p>For more information about performing a drift detection operation on a stack set, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-drift.html">Detecting unmanaged changes in stack sets</a>.</p> <p>You can only run a single drift detection operation on a given stack set at one time.</p> <p>To stop a drift detection stack set operation, use <a>StopStackSetOperation</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        StackSetName: type('string').and(
          /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
        ),
        'OperationPreferences?': type({
          'RegionConcurrencyType?': type(RegionConcurrencyTypeSchema).and(
            type('unknown').describe(
              'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
            ),
          ),
          'RegionOrder?': type(RegionListSchema).and(
            type('unknown').describe(
              'The order of the Regions where you want to perform the stack operation.',
            ),
          ),
          'FailureToleranceCount?': type(FailureToleranceCountSchema).and(
            type('unknown').describe(
              "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
            ),
          ),
          'FailureTolerancePercentage?': type(FailureTolerancePercentageSchema).and(
            type('unknown').describe(
              "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
            ),
          ),
          'MaxConcurrentCount?': type(MaxConcurrentCountSchema).and(
            type('unknown').describe(
              '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
            ),
          ),
          'MaxConcurrentPercentage?': type(MaxConcurrentPercentageSchema).and(
            type('unknown').describe(
              '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
            ),
          ),
        }).describe(
          '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
        ),
        'OperationId?': type('string')
          .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'CallAs?': type("'SELF' | 'DELEGATED_ADMIN'"),
        Action: type("'DetectStackSetDrift'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'DetectStackSetDrift'"), Version: type("'2010-05-15'") })),
  getActionEstimateTemplateCost: oc
    .route({
      method: 'GET',
      path: '/#Action=EstimateTemplateCost',
      description:
        'Returns the estimated monthly cost of a template. The return value is an Amazon Web Services Simple Monthly Calculator URL with a query string that describes the resources required to run the template.',
      successDescription: 'Success',
    })
    .input(
      type({
        'TemplateBody?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'TemplateURL?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'Parameters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ParameterSchema).array(),
        ),
        Action: type("'EstimateTemplateCost'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'EstimateTemplateCost'"), Version: type("'2010-05-15'") })),
  getActionExecuteChangeSet: oc
    .route({
      method: 'GET',
      path: '/#Action=ExecuteChangeSet',
      description:
        "<p>Updates a stack using the input information that was provided when the specified change set was created. After the call successfully completes, CloudFormation starts updating the stack. Use the <a>DescribeStacks</a> action to view the status of the update.</p> <p>When you execute a change set, CloudFormation deletes all other change sets associated with the stack because they aren't valid for the updated stack.</p> <p>If a stack policy is associated with the stack, CloudFormation enforces the policy during the update. You can't specify a temporary stack policy that overrides the current policy.</p> <p>To create a change set for the entire stack hierarchy, <code>IncludeNestedStacks</code> must have been set to <code>True</code>.</p>",
      successDescription: 'Success',
    })
    .input(
      type({
        ChangeSetName: type('string')
          .and(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
        'StackName?': type('string')
          .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        'ClientRequestToken?': type('string')
          .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'DisableRollback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'RetainExceptOnCreate?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        Action: type("'ExecuteChangeSet'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'ExecuteChangeSet'"), Version: type("'2010-05-15'") })),
  getActionGetStackPolicy: oc
    .route({
      method: 'GET',
      path: '/#Action=GetStackPolicy',
      description:
        "Returns the stack policy for a specified stack. If a stack doesn't have a policy, a null value is returned.",
      successDescription: 'Success',
    })
    .input(
      type({
        StackName: type('string'),
        Action: type("'GetStackPolicy'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'GetStackPolicy'"), Version: type("'2010-05-15'") })),
  getActionGetTemplate: oc
    .route({
      method: 'GET',
      path: '/#Action=GetTemplate',
      description:
        "<p>Returns the template body for a specified stack. You can get the template for running or deleted stacks.</p> <p>For deleted stacks, <code>GetTemplate</code> returns the template for up to 90 days after the stack has been deleted.</p> <note> <p>If the template doesn't exist, a <code>ValidationError</code> is returned.</p> </note>",
      successDescription: 'Success',
    })
    .input(
      type({
        'StackName?': type('string'),
        'ChangeSetName?': type('string')
          .and(/[a-zA-Z][-a-zA-Z0-9]*|arn:[-a-zA-Z0-9:\/]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
        'TemplateStage?': type("'Original' | 'Processed'"),
        Action: type("'GetTemplate'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'GetTemplate'"), Version: type("'2010-05-15'") })),
  getActionGetTemplateSummary: oc
    .route({
      method: 'GET',
      path: '/#Action=GetTemplateSummary',
      description:
        "<p>Returns information about a new or existing template. The <code>GetTemplateSummary</code> action is useful for viewing parameter information, such as default parameter values and parameter types, before you create or update a stack or stack set.</p> <p>You can use the <code>GetTemplateSummary</code> action when you submit a template, or you can get template information for a stack set, or a running or deleted stack.</p> <p>For deleted stacks, <code>GetTemplateSummary</code> returns the template information for up to 90 days after the stack has been deleted. If the template doesn't exist, a <code>ValidationError</code> is returned.</p>",
      successDescription: 'Success',
    })
    .input(
      type({
        'TemplateBody?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'TemplateURL?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'StackName?': type('string')
          .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        'StackSetName?': type('string').and(
          /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
        ),
        'CallAs?': type("'SELF' | 'DELEGATED_ADMIN'"),
        'TemplateSummaryConfig?': type({
          'TreatUnrecognizedResourceTypesAsWarnings?': type(
            TreatUnrecognizedResourceTypesAsWarningsSchema,
          ).and(
            type('unknown').describe(
              'If set to <code>True</code>, any unrecognized resource types generate warnings and not an error. Any unrecognized resource types are returned in the <code>Warnings</code> output parameter.',
            ),
          ),
        }).describe('Options for the <code>GetTemplateSummary</code> API action.'),
        Action: type("'GetTemplateSummary'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'GetTemplateSummary'"), Version: type("'2010-05-15'") })),
  getActionImportStacksToStackSet: oc
    .route({
      method: 'GET',
      path: '/#Action=ImportStacksToStackSet',
      description:
        'Import existing stacks into a new stack sets. Use the stack import operation to import up to 10 stacks into a new stack set in the same account as the source stack or in a different administrator account and Region, by specifying the stack ID of the stack you intend to import.',
      successDescription: 'Success',
    })
    .input(
      type({
        StackSetName: type('string').and(
          /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
        ),
        'StackIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StackIdSchema).array(),
        ),
        'StackIdsUrl?': type('string')
          .and(/(s3:\/\/|http(s?):\/\/).+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 5120 || ctx.mustBe('at most 5120 characters')),
        'OrganizationalUnitIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(OrganizationalUnitIdSchema).array(),
        ),
        'OperationPreferences?': type({
          'RegionConcurrencyType?': type(RegionConcurrencyTypeSchema).and(
            type('unknown').describe(
              'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
            ),
          ),
          'RegionOrder?': type(RegionListSchema).and(
            type('unknown').describe(
              'The order of the Regions where you want to perform the stack operation.',
            ),
          ),
          'FailureToleranceCount?': type(FailureToleranceCountSchema).and(
            type('unknown').describe(
              "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
            ),
          ),
          'FailureTolerancePercentage?': type(FailureTolerancePercentageSchema).and(
            type('unknown').describe(
              "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
            ),
          ),
          'MaxConcurrentCount?': type(MaxConcurrentCountSchema).and(
            type('unknown').describe(
              '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
            ),
          ),
          'MaxConcurrentPercentage?': type(MaxConcurrentPercentageSchema).and(
            type('unknown').describe(
              '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
            ),
          ),
        }).describe(
          '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
        ),
        'OperationId?': type('string')
          .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'CallAs?': type("'SELF' | 'DELEGATED_ADMIN'"),
        Action: type("'ImportStacksToStackSet'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'ImportStacksToStackSet'"), Version: type("'2010-05-15'") })),
  getActionListChangeSets: oc
    .route({
      method: 'GET',
      path: '/#Action=ListChangeSets',
      description:
        'Returns the ID and status of each active change set for a stack. For example, CloudFormation lists change sets that are in the <code>CREATE_IN_PROGRESS</code> or <code>CREATE_PENDING</code> state.',
      successDescription: 'Success',
    })
    .input(
      type({
        StackName: type('string')
          .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        'NextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        Action: type("'ListChangeSets'"),
        Version: type("'2010-05-15'"),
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
      type({
        'NextToken?': type('string'),
        Action: type("'ListChangeSets'"),
        Version: type("'2010-05-15'"),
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
      type({
        'NextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        Action: type("'ListExports'"),
        Version: type("'2010-05-15'"),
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
      type({
        'NextToken?': type('string'),
        Action: type("'ListExports'"),
        Version: type("'2010-05-15'"),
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
      type({
        ExportName: type('string'),
        'NextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        Action: type("'ListImports'"),
        Version: type("'2010-05-15'"),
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
      type({
        'NextToken?': type('string'),
        Action: type("'ListImports'"),
        Version: type("'2010-05-15'"),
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
      type({
        StackSetName: type('string').and(
          /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
        ),
        'NextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'MaxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'StackInstanceResourceDriftStatuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StackResourceDriftStatusSchema).array()).and(type('1 <= unknown[] <= 4')),
        ),
        StackInstanceAccount: type('string').and(/^[0-9]{12}$/),
        StackInstanceRegion: type('string').and(/^[a-zA-Z0-9-]{1,128}$/),
        OperationId: type('string')
          .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'CallAs?': type("'SELF' | 'DELEGATED_ADMIN'"),
        Action: type("'ListStackInstanceResourceDrifts'"),
        Version: type("'2010-05-15'"),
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
      type({ Action: type("'ListStackInstanceResourceDrifts'"), Version: type("'2010-05-15'") }),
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
      type({
        StackSetName: type('string'),
        'NextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'MaxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'Filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StackInstanceFilterSchema).array()).and(type('unknown[] <= 3')),
        ),
        'StackInstanceAccount?': type('string').and(/^[0-9]{12}$/),
        'StackInstanceRegion?': type('string').and(/^[a-zA-Z0-9-]{1,128}$/),
        'CallAs?': type("'SELF' | 'DELEGATED_ADMIN'"),
        Action: type("'ListStackInstances'"),
        Version: type("'2010-05-15'"),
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
      type({
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
        Action: type("'ListStackInstances'"),
        Version: type("'2010-05-15'"),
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
      type({
        StackName: type('string'),
        'NextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        Action: type("'ListStackResources'"),
        Version: type("'2010-05-15'"),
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
      type({
        'NextToken?': type('string'),
        Action: type("'ListStackResources'"),
        Version: type("'2010-05-15'"),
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
      type({
        StackSetName: type('string'),
        OperationId: type('string')
          .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'NextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'MaxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'CallAs?': type("'SELF' | 'DELEGATED_ADMIN'"),
        'Filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(OperationResultFilterSchema).array()).and(type('unknown[] <= 1')),
        ),
        Action: type("'ListStackSetOperationResults'"),
        Version: type("'2010-05-15'"),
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
      type({
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
        Action: type("'ListStackSetOperationResults'"),
        Version: type("'2010-05-15'"),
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
      type({
        StackSetName: type('string'),
        'NextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'MaxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'CallAs?': type("'SELF' | 'DELEGATED_ADMIN'"),
        Action: type("'ListStackSetOperations'"),
        Version: type("'2010-05-15'"),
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
      type({
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
        Action: type("'ListStackSetOperations'"),
        Version: type("'2010-05-15'"),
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
      type({
        'NextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'MaxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'Status?': type("'ACTIVE' | 'DELETED'"),
        'CallAs?': type("'SELF' | 'DELEGATED_ADMIN'"),
        Action: type("'ListStackSets'"),
        Version: type("'2010-05-15'"),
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
      type({
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
        Action: type("'ListStackSets'"),
        Version: type("'2010-05-15'"),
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
      type({
        'NextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'StackStatusFilter?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StackStatusSchema).array(),
        ),
        Action: type("'ListStacks'"),
        Version: type("'2010-05-15'"),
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
      type({
        'NextToken?': type('string'),
        Action: type("'ListStacks'"),
        Version: type("'2010-05-15'"),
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
      type({
        'Type?': type("'RESOURCE' | 'MODULE' | 'HOOK'"),
        'TypeName?': type('string')
          .and(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
          .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
          .narrow((data, ctx) => [...data].length <= 204 || ctx.mustBe('at most 204 characters')),
        'TypeArn?': type('string')
          .and(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'RegistrationStatusFilter?': type("'COMPLETE' | 'IN_PROGRESS' | 'FAILED'"),
        'MaxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'NextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        Action: type("'ListTypeRegistrations'"),
        Version: type("'2010-05-15'"),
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
      type({
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
        Action: type("'ListTypeRegistrations'"),
        Version: type("'2010-05-15'"),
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
      type({
        'Type?': type("'RESOURCE' | 'MODULE' | 'HOOK'"),
        'TypeName?': type('string')
          .and(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
          .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
          .narrow((data, ctx) => [...data].length <= 204 || ctx.mustBe('at most 204 characters')),
        'Arn?': type('string')
          .and(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'MaxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'NextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'DeprecatedStatus?': type("'LIVE' | 'DEPRECATED'"),
        'PublisherId?': type('string')
          .and(/[0-9a-zA-Z]{12,40}/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
        Action: type("'ListTypeVersions'"),
        Version: type("'2010-05-15'"),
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
      type({
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
        Action: type("'ListTypeVersions'"),
        Version: type("'2010-05-15'"),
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
      type({
        'Visibility?': type("'PUBLIC' | 'PRIVATE'"),
        'ProvisioningType?': type("'NON_PROVISIONABLE' | 'IMMUTABLE' | 'FULLY_MUTABLE'"),
        'DeprecatedStatus?': type("'LIVE' | 'DEPRECATED'"),
        'Type?': type("'RESOURCE' | 'MODULE' | 'HOOK'"),
        'Filters?': type({
          'Category?': type(CategorySchema).and(
            type('unknown').describe(
              '<p>The category of extensions to return.</p> <ul> <li> <p> <code>REGISTERED</code>: Private extensions that have been registered for this account and Region.</p> </li> <li> <p> <code>ACTIVATED</code>: Public extensions that have been activated for this account and Region.</p> </li> <li> <p> <code>THIRD_PARTY</code>: Extensions available for use from publishers other than Amazon. This includes:</p> <ul> <li> <p>Private extensions registered in the account.</p> </li> <li> <p>Public extensions from publishers other than Amazon, whether activated or not.</p> </li> </ul> </li> <li> <p> <code>AWS_TYPES</code>: Extensions available for use from Amazon.</p> </li> </ul>',
            ),
          ),
          'PublisherId?': type(PublisherIdSchema).and(
            type('unknown').describe(
              "<p>The id of the publisher of the extension.</p> <p>Extensions published by Amazon aren't assigned a publisher ID. Use the <code>AWS_TYPES</code> category to specify a list of types published by Amazon.</p>",
            ),
          ),
          'TypeNamePrefix?': type(TypeNamePrefixSchema).and(
            type('unknown').describe('A prefix to use as a filter for results.'),
          ),
        }).describe('Filter criteria to use in determining which extensions to return.'),
        'MaxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'NextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        Action: type("'ListTypes'"),
        Version: type("'2010-05-15'"),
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
      type({
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
        Action: type("'ListTypes'"),
        Version: type("'2010-05-15'"),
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
      type({
        'Type?': type("'RESOURCE' | 'MODULE' | 'HOOK'"),
        'Arn?': type('string')
          .and(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\/.+/)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'TypeName?': type('string')
          .and(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
          .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
          .narrow((data, ctx) => [...data].length <= 204 || ctx.mustBe('at most 204 characters')),
        'PublicVersionNumber?': type('string')
          .and(/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(.*)$/)
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters')),
        Action: type("'PublishType'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'PublishType'"), Version: type("'2010-05-15'") })),
  getActionRecordHandlerProgress: oc
    .route({
      method: 'GET',
      path: '/#Action=RecordHandlerProgress',
      description:
        '<p>Reports progress of a resource handler to CloudFormation.</p> <p>Reserved for use by the <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/what-is-cloudformation-cli.html">CloudFormation CLI</a>. Don\'t use this API in your code.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        BearerToken: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        OperationStatus: type("'PENDING' | 'IN_PROGRESS' | 'SUCCESS' | 'FAILED'"),
        'CurrentOperationStatus?': type("'PENDING' | 'IN_PROGRESS' | 'SUCCESS' | 'FAILED'"),
        'StatusMessage?': type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
        'ErrorCode?': type.enumerated(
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
        ),
        'ResourceModel?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          ),
        'ClientRequestToken?': type('string')
          .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        Action: type("'RecordHandlerProgress'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'RecordHandlerProgress'"), Version: type("'2010-05-15'") })),
  getActionRegisterPublisher: oc
    .route({
      method: 'GET',
      path: '/#Action=RegisterPublisher',
      description:
        '<p>Registers your account as a publisher of public extensions in the CloudFormation registry. Public extensions are available for use by all CloudFormation users. This publisher ID applies to your account in all Amazon Web Services Regions.</p> <p>For information about requirements for registering as a public extension publisher, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html#publish-extension-prereqs">Registering your account to publish CloudFormation extensions</a> in the <i>CloudFormation CLI User Guide</i>.</p> <p/>',
      successDescription: 'Success',
    })
    .input(
      type({
        'AcceptTermsAndConditions?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'ConnectionArn?': type('string')
          .and(/arn:aws(-[\w]+)*:.+:.+:[0-9]{12}:.+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        Action: type("'RegisterPublisher'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'RegisterPublisher'"), Version: type("'2010-05-15'") })),
  getActionRegisterType: oc
    .route({
      method: 'GET',
      path: '/#Action=RegisterType',
      description:
        '<p>Registers an extension with the CloudFormation service. Registering an extension makes it available for use in CloudFormation templates in your Amazon Web Services account, and includes:</p> <ul> <li> <p>Validating the extension schema.</p> </li> <li> <p>Determining which handlers, if any, have been specified for the extension.</p> </li> <li> <p>Making the extension available for use in your account.</p> </li> </ul> <p>For more information about how to develop extensions and ready them for registration, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-types.html">Creating Resource Providers</a> in the <i>CloudFormation CLI User Guide</i>.</p> <p>You can have a maximum of 50 resource extension versions registered at a time. This maximum is per account and per Region. Use <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DeregisterType.html">DeregisterType</a> to deregister specific extension versions if necessary.</p> <p>Once you have initiated a registration request using <a>RegisterType</a>, you can use <a>DescribeTypeRegistration</a> to monitor the progress of the registration request.</p> <p>Once you have registered a private extension in your account and Region, use <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_SetTypeConfiguration.html">SetTypeConfiguration</a> to specify configuration properties for the extension. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        'Type?': type("'RESOURCE' | 'MODULE' | 'HOOK'"),
        TypeName: type('string')
          .and(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
          .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
          .narrow((data, ctx) => [...data].length <= 204 || ctx.mustBe('at most 204 characters')),
        SchemaHandlerPackage: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
        'LoggingConfig?': type({
          LogRoleArn: type(RoleArnSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) of the role that CloudFormation should assume when sending log entries to CloudWatch Logs.',
            ),
          ),
          LogGroupName: type(LogGroupNameSchema).and(
            type('unknown').describe(
              "The Amazon CloudWatch Logs group to which CloudFormation sends error logging information when invoking the extension's handlers.",
            ),
          ),
        }).describe('Contains logging configuration information for an extension.'),
        'ExecutionRoleArn?': type('string')
          .and(/arn:.+:iam::[0-9]{12}:role\/.+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'ClientRequestToken?': type('string')
          .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        Action: type("'RegisterType'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'RegisterType'"), Version: type("'2010-05-15'") })),
  getActionRollbackStack: oc
    .route({
      method: 'GET',
      path: '/#Action=RollbackStack',
      description:
        "<p>When specifying <code>RollbackStack</code>, you preserve the state of previously provisioned resources when an operation fails. You can check the status of the stack through the <a>DescribeStacks</a> operation.</p> <p>Rolls back the specified stack to the last known stable state from <code>CREATE_FAILED</code> or <code>UPDATE_FAILED</code> stack statuses.</p> <p>This operation will delete a stack if it doesn't contain a last known stable state. A last known stable state includes any status in a <code>*_COMPLETE</code>. This includes the following stack statuses.</p> <ul> <li> <p> <code>CREATE_COMPLETE</code> </p> </li> <li> <p> <code>UPDATE_COMPLETE</code> </p> </li> <li> <p> <code>UPDATE_ROLLBACK_COMPLETE</code> </p> </li> <li> <p> <code>IMPORT_COMPLETE</code> </p> </li> <li> <p> <code>IMPORT_ROLLBACK_COMPLETE</code> </p> </li> </ul>",
      successDescription: 'Success',
    })
    .input(
      type({
        StackName: type('string')
          .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        'RoleARN?': type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'ClientRequestToken?': type('string')
          .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'RetainExceptOnCreate?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        Action: type("'RollbackStack'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'RollbackStack'"), Version: type("'2010-05-15'") })),
  getActionSetStackPolicy: oc
    .route({
      method: 'GET',
      path: '/#Action=SetStackPolicy',
      description: 'Sets a stack policy for a specified stack.',
      successDescription: 'Success',
    })
    .input(
      type({
        StackName: type('string'),
        'StackPolicyBody?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          ),
        'StackPolicyURL?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1350 || ctx.mustBe('at most 1350 characters')),
        Action: type("'SetStackPolicy'"),
        Version: type("'2010-05-15'"),
      }),
    ),
  postActionSetStackPolicy: oc
    .route({
      method: 'POST',
      path: '/#Action=SetStackPolicy',
      description: 'Sets a stack policy for a specified stack.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'SetStackPolicy'"), Version: type("'2010-05-15'") })),
  getActionSetTypeConfiguration: oc
    .route({
      method: 'GET',
      path: '/#Action=SetTypeConfiguration',
      description:
        '<p>Specifies the configuration data for a registered CloudFormation extension, in the given account and Region.</p> <p>To view the current configuration data for an extension, refer to the <code>ConfigurationSchema</code> element of <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DescribeType.html">DescribeType</a>. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p> <important> <p>It\'s strongly recommended that you use dynamic references to restrict sensitive configuration definitions, such as third-party credentials. For more details on dynamic references, see <a href="https://docs.aws.amazon.com/">Using dynamic references to specify template values</a> in the <i>CloudFormation User Guide</i>.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      type({
        'TypeArn?': type('string')
          .and(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        Configuration: type('string')
          .and(/[\s\S]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 204800 || ctx.mustBe('at most 204800 characters'),
          ),
        'ConfigurationAlias?': type('string')
          .and(/^[a-zA-Z0-9]{1,256}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'TypeName?': type('string')
          .and(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
          .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
          .narrow((data, ctx) => [...data].length <= 204 || ctx.mustBe('at most 204 characters')),
        'Type?': type("'RESOURCE' | 'MODULE' | 'HOOK'"),
        Action: type("'SetTypeConfiguration'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'SetTypeConfiguration'"), Version: type("'2010-05-15'") })),
  getActionSetTypeDefaultVersion: oc
    .route({
      method: 'GET',
      path: '/#Action=SetTypeDefaultVersion',
      description:
        'Specify the default version of an extension. The default version of an extension will be used in CloudFormation operations.',
      successDescription: 'Success',
    })
    .input(
      type({
        'Arn?': type('string')
          .and(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:[0-9]{12}:type\/.+/)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'Type?': type("'RESOURCE' | 'MODULE' | 'HOOK'"),
        'TypeName?': type('string')
          .and(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
          .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
          .narrow((data, ctx) => [...data].length <= 204 || ctx.mustBe('at most 204 characters')),
        'VersionId?': type('string')
          .and(/[A-Za-z0-9-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        Action: type("'SetTypeDefaultVersion'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'SetTypeDefaultVersion'"), Version: type("'2010-05-15'") })),
  getActionSignalResource: oc
    .route({
      method: 'GET',
      path: '/#Action=SignalResource',
      description:
        "Sends a signal to the specified resource with a success or failure status. You can use the <code>SignalResource</code> operation in conjunction with a creation policy or update policy. CloudFormation doesn't proceed with a stack creation or update until resources receive the required number of signals or the timeout period is exceeded. The <code>SignalResource</code> operation is useful in cases where you want to send signals from anywhere other than an Amazon EC2 instance.",
      successDescription: 'Success',
    })
    .input(
      type({
        StackName: type('string')
          .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        LogicalResourceId: type('string'),
        UniqueId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        Status: type("'SUCCESS' | 'FAILURE'"),
        Action: type("'SignalResource'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'SignalResource'"), Version: type("'2010-05-15'") })),
  getActionStopStackSetOperation: oc
    .route({
      method: 'GET',
      path: '/#Action=StopStackSetOperation',
      description:
        'Stops an in-progress operation on a stack set and its associated stack instances. StackSets will cancel all the unstarted stack instance deployments and wait for those are in-progress to complete.',
      successDescription: 'Success',
    })
    .input(
      type({
        StackSetName: type('string'),
        OperationId: type('string')
          .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'CallAs?': type("'SELF' | 'DELEGATED_ADMIN'"),
        Action: type("'StopStackSetOperation'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'StopStackSetOperation'"), Version: type("'2010-05-15'") })),
  getActionTestType: oc
    .route({
      method: 'GET',
      path: '/#Action=TestType',
      description:
        '<p>Tests a registered extension to make sure it meets all necessary requirements for being published in the CloudFormation registry.</p> <ul> <li> <p>For resource types, this includes passing all contracts tests defined for the type.</p> </li> <li> <p>For modules, this includes determining if the module\'s model meets all necessary requirements.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/publish-extension.html#publish-extension-testing">Testing your public extension prior to publishing</a> in the <i>CloudFormation CLI User Guide</i>.</p> <p>If you don\'t specify a version, CloudFormation uses the default version of the extension in your account and Region for testing.</p> <p>To perform testing, CloudFormation assumes the execution role specified when the type was registered. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_RegisterType.html">RegisterType</a>.</p> <p>Once you\'ve initiated testing on an extension using <code>TestType</code>, you can pass the returned <code>TypeVersionArn</code> into <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_DescribeType.html">DescribeType</a> to monitor the current test status and test status description for the extension.</p> <p>An extension must have a test status of <code>PASSED</code> before it can be published. For more information, see <a href="https://docs.aws.amazon.com/cloudformation-cli/latest/userguide/resource-type-publish.html">Publishing extensions to make them available for public use</a> in the <i>CloudFormation CLI User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        'Arn?': type('string')
          .and(/arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/)
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'Type?': type("'RESOURCE' | 'MODULE' | 'HOOK'"),
        'TypeName?': type('string')
          .and(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/)
          .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
          .narrow((data, ctx) => [...data].length <= 204 || ctx.mustBe('at most 204 characters')),
        'VersionId?': type('string')
          .and(/[A-Za-z0-9-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'LogDeliveryBucket?': type('string')
          .and(/[\s\S]+/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        Action: type("'TestType'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'TestType'"), Version: type("'2010-05-15'") })),
  getActionUpdateStack: oc
    .route({
      method: 'GET',
      path: '/#Action=UpdateStack',
      description:
        '<p>Updates a stack as specified in the template. After the call completes successfully, the stack update starts. You can check the status of the stack through the <a>DescribeStacks</a> action.</p> <p>To get a copy of the template for an existing stack, you can use the <a>GetTemplate</a> action.</p> <p>For more information about creating an update template, updating a stack, and monitoring the progress of the update, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks.html">Updating a Stack</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        StackName: type('string'),
        'TemplateBody?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'TemplateURL?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'UsePreviousTemplate?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'StackPolicyDuringUpdateBody?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          ),
        'StackPolicyDuringUpdateURL?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1350 || ctx.mustBe('at most 1350 characters')),
        'Parameters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ParameterSchema).array(),
        ),
        'Capabilities?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CapabilitySchema).array(),
        ),
        'ResourceTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ResourceTypeSchema).array(),
        ),
        'RoleARN?': type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'RollbackConfiguration?': type({
          'RollbackTriggers?': type(RollbackTriggersSchema).and(
            type('unknown').describe(
              "<p>The triggers to monitor during stack creation or update actions.</p> <p>By default, CloudFormation saves the rollback triggers specified for a stack and applies them to any subsequent update operations for the stack, unless you specify otherwise. If you do specify rollback triggers for this parameter, those triggers replace any list of triggers previously specified for the stack. This means:</p> <ul> <li> <p>To use the rollback triggers previously specified for this stack, if any, don't specify this parameter.</p> </li> <li> <p>To specify new or updated rollback triggers, you must specify <i>all</i> the triggers that you want used for this stack, even triggers you've specified before (for example, when creating the stack or during a previous stack update). Any triggers that you don't include in the updated list of triggers are no longer applied to the stack.</p> </li> <li> <p>To remove all currently specified triggers, specify an empty list for this parameter.</p> </li> </ul> <p>If a specified trigger is missing, the entire stack operation fails and is rolled back.</p>",
            ),
          ),
          'MonitoringTimeInMinutes?': type(MonitoringTimeInMinutesSchema).and(
            type('unknown').describe(
              '<p>The amount of time, in minutes, during which CloudFormation should monitor all the rollback triggers after the stack creation or update operation deploys all necessary resources.</p> <p>The default is 0 minutes.</p> <p>If you specify a monitoring period but don\'t specify any rollback triggers, CloudFormation still waits the specified period of time before cleaning up old resources after update operations. You can use this monitoring period to perform any manual stack validation desired, and manually cancel the stack creation or update (using <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CancelUpdateStack.html">CancelUpdateStack</a>, for example) as necessary.</p> <p>If you specify 0 for this parameter, CloudFormation still monitors the specified rollback triggers during stack creation and update operations. Then, for update operations, it begins disposing of old resources immediately once the operation completes.</p>',
            ),
          ),
        }).describe(
          '<p>Structure containing the rollback triggers for CloudFormation to monitor during stack creation and updating operations, and for the specified monitoring period afterwards.</p> <p>Rollback triggers enable you to have CloudFormation monitor the state of your application during stack creation and updating, and to roll back that operation if the application breaches the threshold of any of the alarms you\'ve specified. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-rollback-triggers.html">Monitor and Roll Back Stack Operations</a>.</p>',
        ),
        'StackPolicyBody?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          ),
        'StackPolicyURL?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1350 || ctx.mustBe('at most 1350 characters')),
        'NotificationARNs?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(NotificationARNSchema).array()).and(type('unknown[] <= 5')),
        ),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).array()).and(type('unknown[] <= 50')),
        ),
        'DisableRollback?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ClientRequestToken?': type('string')
          .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'RetainExceptOnCreate?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        Action: type("'UpdateStack'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'UpdateStack'"), Version: type("'2010-05-15'") })),
  getActionUpdateStackInstances: oc
    .route({
      method: 'GET',
      path: '/#Action=UpdateStackInstances',
      description:
        '<p>Updates the parameter values for stack instances for the specified accounts, within the specified Amazon Web Services Regions. A stack instance refers to a stack in a specific account and Region.</p> <p>You can only update stack instances in Amazon Web Services Regions and accounts where they already exist; to create additional stack instances, use <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_CreateStackInstances.html">CreateStackInstances</a>.</p> <p>During stack set updates, any parameters overridden for a stack instance aren\'t updated, but retain their overridden value.</p> <p>You can only update the parameter <i>values</i> that are specified in the stack set; to add or delete a parameter itself, use <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_UpdateStackSet.html">UpdateStackSet</a> to update the stack set template. If you add a parameter to a template, before you can override the parameter value specified in the stack set you must first use <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_UpdateStackSet.html">UpdateStackSet</a> to update all stack instances with the updated template and parameter value specified in the stack set. Once a stack instance has been updated with the new parameter, you can then override the parameter value using <code>UpdateStackInstances</code>.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        StackSetName: type('string').and(
          /[a-zA-Z][-a-zA-Z0-9]*(?::[a-zA-Z0-9]{8}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{4}-[a-zA-Z0-9]{12})?/,
        ),
        'Accounts?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AccountSchema).array(),
        ),
        'DeploymentTargets?': type({
          'Accounts?': type(AccountListSchema).and(
            type('unknown').describe(
              'The names of one or more Amazon Web Services accounts for which you want to deploy stack set updates.',
            ),
          ),
          'AccountsUrl?': type(AccountsUrlSchema).and(
            type('unknown').describe('Returns the value of the <code>AccountsUrl</code> property.'),
          ),
          'OrganizationalUnitIds?': type(OrganizationalUnitIdListSchema).and(
            type('unknown').describe(
              'The organization root ID or organizational unit (OU) IDs to which StackSets deploys.',
            ),
          ),
          'AccountFilterType?': type(AccountFilterTypeSchema).and(
            type('unknown').describe(
              '<p>Limit deployment targets to individual accounts or include additional accounts with provided OUs.</p> <p>The following is a list of possible values for the <code>AccountFilterType</code> operation.</p> <ul> <li> <p> <code>INTERSECTION</code>: StackSets deploys to the accounts specified in <code>Accounts</code> parameter. </p> </li> <li> <p> <code>DIFFERENCE</code>: StackSets excludes the accounts specified in <code>Accounts</code> parameter. This enables user to avoid certain accounts within an OU such as suspended accounts.</p> </li> <li> <p> <code>UNION</code>: StackSets includes additional accounts deployment targets. </p> <p>This is the default value if <code>AccountFilterType</code> is not provided. This enables user to update an entire OU and individual accounts from a different OU in one request, which used to be two separate requests.</p> </li> <li> <p> <code>NONE</code>: Deploys to all the accounts in specified organizational units (OU).</p> </li> </ul>',
            ),
          ),
        }).describe(
          "<p>[Service-managed permissions] The Organizations accounts to which StackSets deploys. StackSets doesn't deploy stack instances to the organization management account, even if the organization management account is in your organization or in an OU in your organization.</p> <p>For update operations, you can specify either <code>Accounts</code> or <code>OrganizationalUnitIds</code>. For create and delete operations, specify <code>OrganizationalUnitIds</code>.</p>",
        ),
        Regions: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(RegionSchema).array(),
        ),
        'ParameterOverrides?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ParameterSchema).array(),
        ),
        'OperationPreferences?': type({
          'RegionConcurrencyType?': type(RegionConcurrencyTypeSchema).and(
            type('unknown').describe(
              'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
            ),
          ),
          'RegionOrder?': type(RegionListSchema).and(
            type('unknown').describe(
              'The order of the Regions where you want to perform the stack operation.',
            ),
          ),
          'FailureToleranceCount?': type(FailureToleranceCountSchema).and(
            type('unknown').describe(
              "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
            ),
          ),
          'FailureTolerancePercentage?': type(FailureTolerancePercentageSchema).and(
            type('unknown').describe(
              "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
            ),
          ),
          'MaxConcurrentCount?': type(MaxConcurrentCountSchema).and(
            type('unknown').describe(
              '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
            ),
          ),
          'MaxConcurrentPercentage?': type(MaxConcurrentPercentageSchema).and(
            type('unknown').describe(
              '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
            ),
          ),
        }).describe(
          '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
        ),
        'OperationId?': type('string')
          .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'CallAs?': type("'SELF' | 'DELEGATED_ADMIN'"),
        Action: type("'UpdateStackInstances'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'UpdateStackInstances'"), Version: type("'2010-05-15'") })),
  getActionUpdateStackSet: oc
    .route({
      method: 'GET',
      path: '/#Action=UpdateStackSet',
      description:
        '<p>Updates the stack set, and associated stack instances in the specified accounts and Amazon Web Services Regions.</p> <p>Even if the stack set operation created by updating the stack set fails (completely or partially, below or above a specified failure tolerance), the stack set is updated with your changes. Subsequent <a>CreateStackInstances</a> calls on the specified stack set use the updated stack set.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        StackSetName: type('string'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'TemplateBody?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'TemplateURL?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'UsePreviousTemplate?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'Parameters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ParameterSchema).array(),
        ),
        'Capabilities?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CapabilitySchema).array(),
        ),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).array()).and(type('unknown[] <= 50')),
        ),
        'OperationPreferences?': type({
          'RegionConcurrencyType?': type(RegionConcurrencyTypeSchema).and(
            type('unknown').describe(
              'The concurrency type of deploying StackSets operations in Regions, could be in parallel or one Region at a time.',
            ),
          ),
          'RegionOrder?': type(RegionListSchema).and(
            type('unknown').describe(
              'The order of the Regions where you want to perform the stack operation.',
            ),
          ),
          'FailureToleranceCount?': type(FailureToleranceCountSchema).and(
            type('unknown').describe(
              "<p>The number of accounts, per Region, for which this operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code> (but not both).</p> <p>By default, <code>0</code> is specified.</p>",
            ),
          ),
          'FailureTolerancePercentage?': type(FailureTolerancePercentageSchema).and(
            type('unknown').describe(
              "<p>The percentage of accounts, per Region, for which this stack operation can fail before CloudFormation stops the operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't attempt the operation in any subsequent Regions.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds <i>down</i> to the next whole number.</p> <p>Conditional: You must specify either <code>FailureToleranceCount</code> or <code>FailureTolerancePercentage</code>, but not both.</p> <p>By default, <code>0</code> is specified.</p>",
            ),
          ),
          'MaxConcurrentCount?': type(MaxConcurrentCountSchema).and(
            type('unknown').describe(
              '<p>The maximum number of accounts in which to perform this operation at one time. This is dependent on the value of <code>FailureToleranceCount</code>.<code>MaxConcurrentCount</code> is at most one more than the <code>FailureToleranceCount</code>.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
            ),
          ),
          'MaxConcurrentPercentage?': type(MaxConcurrentPercentageSchema).and(
            type('unknown').describe(
              '<p>The maximum percentage of accounts in which to perform this operation at one time.</p> <p>When calculating the number of accounts based on the specified percentage, CloudFormation rounds down to the next whole number. This is true except in cases where rounding down would result is zero. In this case, CloudFormation sets the number as one instead.</p> <p>Note that this setting lets you specify the <i>maximum</i> for operations. For large deployments, under certain circumstances the actual number of accounts acted upon concurrently may be lower due to service throttling.</p> <p>Conditional: You must specify either <code>MaxConcurrentCount</code> or <code>MaxConcurrentPercentage</code>, but not both.</p> <p>By default, <code>1</code> is specified.</p>',
            ),
          ),
        }).describe(
          '<p>The user-specified preferences for how CloudFormation performs a stack set operation.</p> <p>For more information about maximum concurrent accounts and failure tolerance, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html#stackset-ops-options">Stack set operation options</a>.</p>',
        ),
        'AdministrationRoleARN?': type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'ExecutionRoleName?': type('string')
          .and(/[a-zA-Z_0-9+=,.@-]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'DeploymentTargets?': type({
          'Accounts?': type(AccountListSchema).and(
            type('unknown').describe(
              'The names of one or more Amazon Web Services accounts for which you want to deploy stack set updates.',
            ),
          ),
          'AccountsUrl?': type(AccountsUrlSchema).and(
            type('unknown').describe('Returns the value of the <code>AccountsUrl</code> property.'),
          ),
          'OrganizationalUnitIds?': type(OrganizationalUnitIdListSchema).and(
            type('unknown').describe(
              'The organization root ID or organizational unit (OU) IDs to which StackSets deploys.',
            ),
          ),
          'AccountFilterType?': type(AccountFilterTypeSchema).and(
            type('unknown').describe(
              '<p>Limit deployment targets to individual accounts or include additional accounts with provided OUs.</p> <p>The following is a list of possible values for the <code>AccountFilterType</code> operation.</p> <ul> <li> <p> <code>INTERSECTION</code>: StackSets deploys to the accounts specified in <code>Accounts</code> parameter. </p> </li> <li> <p> <code>DIFFERENCE</code>: StackSets excludes the accounts specified in <code>Accounts</code> parameter. This enables user to avoid certain accounts within an OU such as suspended accounts.</p> </li> <li> <p> <code>UNION</code>: StackSets includes additional accounts deployment targets. </p> <p>This is the default value if <code>AccountFilterType</code> is not provided. This enables user to update an entire OU and individual accounts from a different OU in one request, which used to be two separate requests.</p> </li> <li> <p> <code>NONE</code>: Deploys to all the accounts in specified organizational units (OU).</p> </li> </ul>',
            ),
          ),
        }).describe(
          "<p>[Service-managed permissions] The Organizations accounts to which StackSets deploys. StackSets doesn't deploy stack instances to the organization management account, even if the organization management account is in your organization or in an OU in your organization.</p> <p>For update operations, you can specify either <code>Accounts</code> or <code>OrganizationalUnitIds</code>. For create and delete operations, specify <code>OrganizationalUnitIds</code>.</p>",
        ),
        'PermissionModel?': type("'SERVICE_MANAGED' | 'SELF_MANAGED'"),
        'AutoDeployment?': type({
          'Enabled?': type(AutoDeploymentNullableSchema).and(
            type('unknown').describe(
              'If set to <code>true</code>, StackSets automatically deploys additional stack instances to Organizations accounts that are added to a target organization or organizational unit (OU) in the specified Regions. If an account is removed from a target organization or OU, StackSets deletes stack instances from the account in the specified Regions.',
            ),
          ),
          'RetainStacksOnAccountRemoval?': type(RetainStacksOnAccountRemovalNullableSchema).and(
            type('unknown').describe(
              'If set to <code>true</code>, stack resources are retained when an account is removed from a target organization or OU. If set to <code>false</code>, stack resources are deleted. Specify only if <code>Enabled</code> is set to <code>True</code>.',
            ),
          ),
        }).describe(
          '[Service-managed permissions] Describes whether StackSets automatically deploys to Organizations accounts that are added to a target organization or organizational unit (OU).',
        ),
        'OperationId?': type('string')
          .and(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'Accounts?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AccountSchema).array(),
        ),
        'Regions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(RegionSchema).array(),
        ),
        'CallAs?': type("'SELF' | 'DELEGATED_ADMIN'"),
        'ManagedExecution?': type({
          'Active?': type(ManagedExecutionNullableSchema).and(
            type('unknown').describe(
              "<p>When <code>true</code>, StackSets performs non-conflicting operations concurrently and queues conflicting operations. After conflicting operations finish, StackSets starts queued operations in request order.</p> <note> <p>If there are already running or queued operations, StackSets queues all incoming operations even if they are non-conflicting.</p> <p>You can't modify your stack set's execution configuration while there are running or queued operations for that stack set.</p> </note> <p>When <code>false</code> (default), StackSets performs one operation at a time in request order.</p>",
            ),
          ),
        }).describe(
          'Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.',
        ),
        Action: type("'UpdateStackSet'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'UpdateStackSet'"), Version: type("'2010-05-15'") })),
  getActionUpdateTerminationProtection: oc
    .route({
      method: 'GET',
      path: '/#Action=UpdateTerminationProtection',
      description:
        '<p>Updates termination protection for the specified stack. If a user attempts to delete a stack with termination protection enabled, the operation fails and the stack remains unchanged. For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-protect-stacks.html">Protecting a Stack From Being Deleted</a> in the <i>CloudFormation User Guide</i>.</p> <p>For <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-nested-stacks.html">nested stacks</a>, termination protection is set on the root stack and can\'t be changed directly on the nested stack.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        EnableTerminationProtection: type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        StackName: type('string')
          .and(/([a-zA-Z][-a-zA-Z0-9]*)|(arn:\b(aws|aws-us-gov|aws-cn)\b:[-a-zA-Z0-9:\/._+]*)/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        Action: type("'UpdateTerminationProtection'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'UpdateTerminationProtection'"), Version: type("'2010-05-15'") })),
  getActionValidateTemplate: oc
    .route({
      method: 'GET',
      path: '/#Action=ValidateTemplate',
      description:
        "Validates a specified template. CloudFormation first checks if the template is valid JSON. If it isn't, CloudFormation checks if the template is valid YAML. If both these checks fail, CloudFormation returns a template validation error.",
      successDescription: 'Success',
    })
    .input(
      type({
        'TemplateBody?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'TemplateURL?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        Action: type("'ValidateTemplate'"),
        Version: type("'2010-05-15'"),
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
    .input(type({ Action: type("'ValidateTemplate'"), Version: type("'2010-05-15'") })),
}
