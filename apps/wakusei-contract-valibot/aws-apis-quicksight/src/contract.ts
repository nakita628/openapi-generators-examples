import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AdHocFilteringOptionSchema,
  AmazonElasticsearchParametersSchema,
  AmazonOpenSearchParametersSchema,
  AnalysisDefaultsSchema,
  AnalysisSearchFilterSchema,
  AnalysisSourceTemplateSchema,
  AnonymousUserDashboardEmbeddingConfigurationSchema,
  AnonymousUserDashboardVisualEmbeddingConfigurationSchema,
  AnonymousUserQSearchBarEmbeddingConfigurationSchema,
  ArnSchema,
  AthenaParametersSchema,
  AuroraParametersSchema,
  AuroraPostgreSqlParametersSchema,
  AwsIotAnalyticsParametersSchema,
  BooleanSchema,
  CalculatedFieldsSchema,
  CancelIngestionResponseSchema,
  ColumnConfigurationListSchema,
  ColumnGroupSchema,
  ColumnLevelPermissionRuleSchema,
  CopySourceArnSchema,
  CreateAccountCustomizationResponseSchema,
  CreateAccountSubscriptionResponseSchema,
  CreateAnalysisResponseSchema,
  CreateDashboardResponseSchema,
  CreateDataSetResponseSchema,
  CreateDataSourceResponseSchema,
  CreateFolderMembershipResponseSchema,
  CreateFolderResponseSchema,
  CreateGroupMembershipResponseSchema,
  CreateGroupResponseSchema,
  CreateIAMPolicyAssignmentResponseSchema,
  CreateIngestionResponseSchema,
  CreateNamespaceResponseSchema,
  CreateRefreshScheduleResponseSchema,
  CreateTemplateAliasResponseSchema,
  CreateTemplateResponseSchema,
  CreateThemeAliasResponseSchema,
  CreateThemeResponseSchema,
  CredentialPairSchema,
  DashboardSearchFilterSchema,
  DashboardSourceTemplateSchema,
  DashboardVisualPublishOptionsSchema,
  DataColorPaletteSchema,
  DataPointDrillUpDownOptionSchema,
  DataPointMenuLabelOptionSchema,
  DataPointTooltipOptionSchema,
  DataSetConfigurationListSchema,
  DataSetIdentifierDeclarationListSchema,
  DataSetSearchFilterSchema,
  DataSourceSearchFilterSchema,
  DatabricksParametersSchema,
  DateTimeParameterListSchema,
  DecimalParameterListSchema,
  DeleteAccountCustomizationResponseSchema,
  DeleteAccountSubscriptionResponseSchema,
  DeleteAnalysisResponseSchema,
  DeleteDashboardResponseSchema,
  DeleteDataSetRefreshPropertiesResponseSchema,
  DeleteDataSetResponseSchema,
  DeleteDataSourceResponseSchema,
  DeleteFolderMembershipResponseSchema,
  DeleteFolderResponseSchema,
  DeleteGroupMembershipResponseSchema,
  DeleteGroupResponseSchema,
  DeleteIAMPolicyAssignmentResponseSchema,
  DeleteNamespaceResponseSchema,
  DeleteRefreshScheduleResponseSchema,
  DeleteTemplateAliasResponseSchema,
  DeleteTemplateResponseSchema,
  DeleteThemeAliasResponseSchema,
  DeleteThemeResponseSchema,
  DeleteUserByPrincipalIdResponseSchema,
  DeleteUserResponseSchema,
  DescribeAccountCustomizationResponseSchema,
  DescribeAccountSettingsResponseSchema,
  DescribeAccountSubscriptionResponseSchema,
  DescribeAnalysisDefinitionResponseSchema,
  DescribeAnalysisPermissionsResponseSchema,
  DescribeAnalysisResponseSchema,
  DescribeDashboardDefinitionResponseSchema,
  DescribeDashboardPermissionsResponseSchema,
  DescribeDashboardResponseSchema,
  DescribeDataSetPermissionsResponseSchema,
  DescribeDataSetRefreshPropertiesResponseSchema,
  DescribeDataSetResponseSchema,
  DescribeDataSourcePermissionsResponseSchema,
  DescribeDataSourceResponseSchema,
  DescribeFolderPermissionsResponseSchema,
  DescribeFolderResolvedPermissionsResponseSchema,
  DescribeFolderResponseSchema,
  DescribeGroupMembershipResponseSchema,
  DescribeGroupResponseSchema,
  DescribeIAMPolicyAssignmentResponseSchema,
  DescribeIngestionResponseSchema,
  DescribeIpRestrictionResponseSchema,
  DescribeNamespaceResponseSchema,
  DescribeRefreshScheduleResponseSchema,
  DescribeTemplateAliasResponseSchema,
  DescribeTemplateDefinitionResponseSchema,
  DescribeTemplatePermissionsResponseSchema,
  DescribeTemplateResponseSchema,
  DescribeThemeAliasResponseSchema,
  DescribeThemePermissionsResponseSchema,
  DescribeThemeResponseSchema,
  DescribeUserResponseSchema,
  ExasolParametersSchema,
  ExportToCSVOptionSchema,
  ExportWithHiddenFieldsOptionSchema,
  FieldFolderSchema,
  FilterGroupListSchema,
  FolderSearchFilterSchema,
  GenerateEmbedUrlForAnonymousUserResponseSchema,
  GenerateEmbedUrlForRegisteredUserResponseSchema,
  GetDashboardEmbedUrlResponseSchema,
  GetSessionEmbedUrlResponseSchema,
  GroupSearchFilterSchema,
  IdentityNameListSchema,
  IngestionTypeSchema,
  IntegerParameterListSchema,
  IpRestrictionRuleDescriptionSchema,
  JiraParametersSchema,
  ListAnalysesResponseSchema,
  ListDashboardVersionsResponseSchema,
  ListDashboardsResponseSchema,
  ListDataSetsResponseSchema,
  ListDataSourcesResponseSchema,
  ListFolderMembersResponseSchema,
  ListFoldersResponseSchema,
  ListGroupMembershipsResponseSchema,
  ListGroupsResponseSchema,
  ListIAMPolicyAssignmentsForUserResponseSchema,
  ListIAMPolicyAssignmentsResponseSchema,
  ListIngestionsResponseSchema,
  ListNamespacesResponseSchema,
  ListRefreshSchedulesResponseSchema,
  ListTagsForResourceResponseSchema,
  ListTemplateAliasesResponseSchema,
  ListTemplateVersionsResponseSchema,
  ListTemplatesResponseSchema,
  ListThemeAliasesResponseSchema,
  ListThemeVersionsResponseSchema,
  ListThemesResponseSchema,
  ListUserGroupsResponseSchema,
  ListUsersResponseSchema,
  LogicalTableSchema,
  MariaDbParametersSchema,
  MySqlParametersSchema,
  NamespaceSchema,
  OracleParametersSchema,
  ParameterDeclarationListSchema,
  PhysicalTableSchema,
  PostgreSqlParametersSchema,
  PrestoParametersSchema,
  PutDataSetRefreshPropertiesResponseSchema,
  RdsParametersSchema,
  RedshiftParametersSchema,
  RefreshConfigurationSchema,
  RefreshFrequencySchema,
  RegisterUserResponseSchema,
  RegisteredUserDashboardEmbeddingConfigurationSchema,
  RegisteredUserDashboardVisualEmbeddingConfigurationSchema,
  RegisteredUserQSearchBarEmbeddingConfigurationSchema,
  RegisteredUserQuickSightConsoleEmbeddingConfigurationSchema,
  ResourcePermissionSchema,
  RestoreAnalysisResponseSchema,
  RowLevelPermissionFormatVersionSchema,
  RowLevelPermissionPolicySchema,
  RowLevelPermissionTagRuleConfigurationListSchema,
  RowLevelPermissionTagRuleListSchema,
  S3ParametersSchema,
  SearchAnalysesResponseSchema,
  SearchDashboardsResponseSchema,
  SearchDataSetsResponseSchema,
  SearchDataSourcesResponseSchema,
  SearchFoldersResponseSchema,
  SearchGroupsResponseSchema,
  SecretArnSchema,
  ServiceNowParametersSchema,
  SessionTagSchema,
  SheetControlsOptionSchema,
  SheetDefinitionListSchema,
  SheetLayoutElementMaximizationOptionSchema,
  SheetStyleSchema,
  ShortRestrictiveResourceIdSchema,
  SnowflakeParametersSchema,
  SparkParametersSchema,
  SqlServerParametersSchema,
  StatusSchema,
  StringParameterListSchema,
  StringSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagSchema,
  TemplateSourceAnalysisSchema,
  TemplateSourceTemplateSchema,
  TeradataParametersSchema,
  TimestampSchema,
  TwitterParametersSchema,
  TypographySchema,
  UIColorPaletteSchema,
  UntagResourceResponseSchema,
  UpdateAccountCustomizationResponseSchema,
  UpdateAccountSettingsResponseSchema,
  UpdateAnalysisPermissionsResponseSchema,
  UpdateAnalysisResponseSchema,
  UpdateDashboardPermissionsResponseSchema,
  UpdateDashboardPublishedVersionResponseSchema,
  UpdateDashboardResponseSchema,
  UpdateDataSetPermissionsResponseSchema,
  UpdateDataSetResponseSchema,
  UpdateDataSourcePermissionsResponseSchema,
  UpdateDataSourceResponseSchema,
  UpdateFolderPermissionsResponseSchema,
  UpdateFolderResponseSchema,
  UpdateGroupResponseSchema,
  UpdateIAMPolicyAssignmentResponseSchema,
  UpdateIpRestrictionResponseSchema,
  UpdatePublicSharingSettingsResponseSchema,
  UpdateRefreshScheduleResponseSchema,
  UpdateTemplateAliasResponseSchema,
  UpdateTemplatePermissionsResponseSchema,
  UpdateTemplateResponseSchema,
  UpdateThemeAliasResponseSchema,
  UpdateThemePermissionsResponseSchema,
  UpdateThemeResponseSchema,
  UpdateUserResponseSchema,
  VisualAxisSortOptionSchema,
  VisualMenuOptionSchema,
} from './components'

export const contract = {
  getAccountsAwsAccountIdDataSetsDataSetIdIngestionsIngestionId: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/data-sets/{DataSetId}/ingestions/{IngestionId}',
      description: 'Describes a SPICE ingestion.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSetId: v.string(),
        IngestionId: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9-_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DescribeIngestionResponseSchema),
  putAccountsAwsAccountIdDataSetsDataSetIdIngestionsIngestionId: oc
    .route({
      method: 'PUT',
      path: '/accounts/{AwsAccountId}/data-sets/{DataSetId}/ingestions/{IngestionId}',
      description:
        '<p>Creates and starts a new SPICE ingestion for a dataset. You can manually refresh datasets in an Enterprise edition account 32 times in a 24-hour period. You can manually refresh datasets in a Standard edition account 8 times in a 24-hour period. Each 24-hour period is measured starting 24 hours before the current date and time.</p> <p>Any ingestions operating on tagged datasets inherit the same tags automatically for use in access control. For an example, see <a href="http://aws.amazon.com/premiumsupport/knowledge-center/iam-ec2-resource-tags/">How do I create an IAM policy to control access to Amazon EC2 resources using tags?</a> in the Amazon Web Services Knowledge Center. Tags are visible on the tagged dataset, but not on the ingestion resource.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DataSetId: v.string(),
        IngestionId: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9-_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        IngestionType: v.optional(
          v.pipe(
            v.picklist(['INCREMENTAL_REFRESH', 'FULL_REFRESH']),
            v.description(
              'This defines the type of ingestion user wants to trigger. This is part of create ingestion request.',
            ),
          ),
        ),
      }),
    )
    .output(CreateIngestionResponseSchema),
  deleteAccountsAwsAccountIdDataSetsDataSetIdIngestionsIngestionId: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{AwsAccountId}/data-sets/{DataSetId}/ingestions/{IngestionId}',
      description: 'Cancels an ongoing ingestion of data into SPICE.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSetId: v.string(),
        IngestionId: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9-_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(CancelIngestionResponseSchema),
  getAccountsAwsAccountIdCustomizations: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/customizations',
      description:
        '<p>Describes the customizations associated with the provided Amazon Web Services account and Amazon Amazon QuickSight namespace in an Amazon Web Services Region. The Amazon QuickSight console evaluates which customizations to apply by running this API operation with the <code>Resolved</code> flag included. </p> <p>To determine what customizations display when you run this command, it can help to visualize the relationship of the entities involved. </p> <ul> <li> <p> <code>Amazon Web Services account</code> - The Amazon Web Services account exists at the top of the hierarchy. It has the potential to use all of the Amazon Web Services Regions and Amazon Web Services Services. When you subscribe to Amazon QuickSight, you choose one Amazon Web Services Region to use as your home Region. That\'s where your free SPICE capacity is located. You can use Amazon QuickSight in any supported Amazon Web Services Region. </p> </li> <li> <p> <code>Amazon Web Services Region</code> - In each Amazon Web Services Region where you sign in to Amazon QuickSight at least once, Amazon QuickSight acts as a separate instance of the same service. If you have a user directory, it resides in us-east-1, which is the US East (N. Virginia). Generally speaking, these users have access to Amazon QuickSight in any Amazon Web Services Region, unless they are constrained to a namespace. </p> <p>To run the command in a different Amazon Web Services Region, you change your Region settings. If you\'re using the CLI, you can use one of the following options:</p> <ul> <li> <p>Use <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-options.html">command line options</a>. </p> </li> <li> <p>Use <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-profiles.html">named profiles</a>. </p> </li> <li> <p>Run <code>aws configure</code> to change your default Amazon Web Services Region. Use Enter to key the same settings for your keys. For more information, see <a href="https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-configure.html">Configuring the CLI</a>.</p> </li> </ul> </li> <li> <p> <code>Namespace</code> - A QuickSight namespace is a partition that contains users and assets (data sources, datasets, dashboards, and so on). To access assets that are in a specific namespace, users and groups must also be part of the same namespace. People who share a namespace are completely isolated from users and assets in other namespaces, even if they are in the same Amazon Web Services account and Amazon Web Services Region.</p> </li> <li> <p> <code>Applied customizations</code> - Within an Amazon Web Services Region, a set of Amazon QuickSight customizations can apply to an Amazon Web Services account or to a namespace. Settings that you apply to a namespace override settings that you apply to an Amazon Web Services account. All settings are isolated to a single Amazon Web Services Region. To apply them in other Amazon Web Services Regions, run the <code>CreateAccountCustomization</code> command in each Amazon Web Services Region where you want to apply the same customizations. </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        namespace: v.optional(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
        ),
        resolved: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(DescribeAccountCustomizationResponseSchema),
  postAccountsAwsAccountIdCustomizations: oc
    .route({
      method: 'POST',
      path: '/accounts/{AwsAccountId}/customizations',
      description:
        '<p>Creates Amazon QuickSight customizations for the current Amazon Web Services Region. Currently, you can add a custom default theme by using the <code>CreateAccountCustomization</code> or <code>UpdateAccountCustomization</code> API operation. To further customize Amazon QuickSight by removing Amazon QuickSight sample assets and videos for all new users, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/customizing-quicksight.html">Customizing Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide.</i> </p> <p>You can create customizations for your Amazon Web Services account or, if you specify a namespace, for a QuickSight namespace instead. Customizations that apply to a namespace always override customizations that apply to an Amazon Web Services account. To find out which customizations apply, use the <code>DescribeAccountCustomization</code> API operation.</p> <p>Before you use the <code>CreateAccountCustomization</code> API operation to add a theme as the namespace default, make sure that you first share the theme with the namespace. If you don\'t share it with the namespace, the theme isn\'t visible to your users even if you make it the default theme. To check if the theme is shared, view the current permissions by using the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_DescribeThemePermissions.html">DescribeThemePermissions</a> </code> API operation. To share the theme, grant permissions by using the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_UpdateThemePermissions.html">UpdateThemePermissions</a> </code> API operation. </p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        namespace: v.optional(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
        ),
        AccountCustomization: v.pipe(
          v.partial(
            v.object({
              DefaultTheme: v.intersect([
                ArnSchema,
                v.pipe(
                  v.any(),
                  v.description('The default theme for this Amazon QuickSight subscription.'),
                ),
              ]),
              DefaultEmailCustomizationTemplate: v.intersect([
                ArnSchema,
                v.pipe(v.any(), v.description('The default email customization template.')),
              ]),
            }),
          ),
          v.description(
            'The Amazon QuickSight customizations associated with your Amazon Web Services account or a QuickSight namespace in a specific Amazon Web Services Region.',
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(200)),
            v.description('A list of the tags that you want to attach to this resource.'),
          ),
        ),
      }),
    )
    .output(CreateAccountCustomizationResponseSchema),
  putAccountsAwsAccountIdCustomizations: oc
    .route({
      method: 'PUT',
      path: '/accounts/{AwsAccountId}/customizations',
      description:
        '<p>Updates Amazon QuickSight customizations for the current Amazon Web Services Region. Currently, the only customization that you can use is a theme.</p> <p>You can use customizations for your Amazon Web Services account or, if you specify a namespace, for a Amazon QuickSight namespace instead. Customizations that apply to a namespace override customizations that apply to an Amazon Web Services account. To find out which customizations apply, use the <code>DescribeAccountCustomization</code> API operation. </p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        namespace: v.optional(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
        ),
        AccountCustomization: v.pipe(
          v.partial(
            v.object({
              DefaultTheme: v.intersect([
                ArnSchema,
                v.pipe(
                  v.any(),
                  v.description('The default theme for this Amazon QuickSight subscription.'),
                ),
              ]),
              DefaultEmailCustomizationTemplate: v.intersect([
                ArnSchema,
                v.pipe(v.any(), v.description('The default email customization template.')),
              ]),
            }),
          ),
          v.description(
            'The Amazon QuickSight customizations associated with your Amazon Web Services account or a QuickSight namespace in a specific Amazon Web Services Region.',
          ),
        ),
      }),
    )
    .output(UpdateAccountCustomizationResponseSchema),
  deleteAccountsAwsAccountIdCustomizations: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{AwsAccountId}/customizations',
      description:
        'Deletes all Amazon QuickSight customizations in this Amazon Web Services Region for the specified Amazon Web Services account and Amazon QuickSight namespace.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        namespace: v.optional(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
        ),
      }),
    )
    .output(DeleteAccountCustomizationResponseSchema),
  getAccountAwsAccountId: oc
    .route({
      method: 'GET',
      path: '/account/{AwsAccountId}',
      description:
        "Use the DescribeAccountSubscription operation to receive a description of an Amazon QuickSight account's subscription. A successful API call returns an <code>AccountInfo</code> object that includes an account's name, subscription status, authentication type, edition, and notification email address.",
      successDescription: 'Success',
    })
    .input(v.object({ AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)) }))
    .output(DescribeAccountSubscriptionResponseSchema),
  postAccountAwsAccountId: oc
    .route({
      method: 'POST',
      path: '/account/{AwsAccountId}',
      description:
        '<p>Creates an Amazon QuickSight account, or subscribes to Amazon QuickSight Q.</p> <p>The Amazon Web Services Region for the account is derived from what is configured in the CLI or SDK. This operation isn\'t supported in the US East (Ohio) Region, South America (Sao Paulo) Region, or Asia Pacific (Singapore) Region. </p> <p>Before you use this operation, make sure that you can connect to an existing Amazon Web Services account. If you don\'t have an Amazon Web Services account, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/setting-up-aws-sign-up.html">Sign up for Amazon Web Services</a> in the <i>Amazon QuickSight User Guide</i>. The person who signs up for Amazon QuickSight needs to have the correct Identity and Access Management (IAM) permissions. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/iam-policy-examples.html">IAM Policy Examples for Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>If your IAM policy includes both the <code>Subscribe</code> and <code>CreateAccountSubscription</code> actions, make sure that both actions are set to <code>Allow</code>. If either action is set to <code>Deny</code>, the <code>Deny</code> action prevails and your API call fails.</p> <p>You can\'t pass an existing IAM role to access other Amazon Web Services services using this API operation. To pass your existing IAM role to Amazon QuickSight, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/security_iam_service-with-iam.html#security-create-iam-role">Passing IAM roles to Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>You can\'t set default resource access on the new account from the Amazon QuickSight API. Instead, add default resource access from the Amazon QuickSight console. For more information about setting default resource access to Amazon Web Services services, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/scoping-policies-defaults.html">Setting default resource access to Amazon Web Services services</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Edition: v.pipe(
          v.picklist(['STANDARD', 'ENTERPRISE', 'ENTERPRISE_AND_Q']),
          v.description(
            '<p>The edition of Amazon QuickSight that you want your account to have. Currently, you can choose from <code>ENTERPRISE</code> or <code>ENTERPRISE_AND_Q</code>.</p> <p>If you choose <code>ENTERPRISE_AND_Q</code>, the following parameters are required:</p> <ul> <li> <p> <code>FirstName</code> </p> </li> <li> <p> <code>LastName</code> </p> </li> <li> <p> <code>EmailAddress</code> </p> </li> <li> <p> <code>ContactNumber</code> </p> </li> </ul>',
          ),
        ),
        AuthenticationMethod: v.pipe(
          v.picklist(['IAM_AND_QUICKSIGHT', 'IAM_ONLY', 'ACTIVE_DIRECTORY']),
          v.description(
            '<p>The method that you want to use to authenticate your Amazon QuickSight account. Currently, the valid values for this parameter are <code>IAM_AND_QUICKSIGHT</code>, <code>IAM_ONLY</code>, and <code>ACTIVE_DIRECTORY</code>.</p> <p>If you choose <code>ACTIVE_DIRECTORY</code>, provide an <code>ActiveDirectoryName</code> and an <code>AdminGroup</code> associated with your Active Directory.</p>',
          ),
        ),
        AccountName: v.pipe(
          v.string(),
          v.description(
            "The name of your Amazon QuickSight account. This name is unique over all of Amazon Web Services, and it appears only when users sign in. You can't change <code>AccountName</code> value after the Amazon QuickSight account is created.",
          ),
        ),
        NotificationEmail: v.pipe(
          v.string(),
          v.description(
            'The email address that you want Amazon QuickSight to send notifications to regarding your Amazon QuickSight account or Amazon QuickSight subscription.',
          ),
        ),
        ActiveDirectoryName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of your Active Directory. This field is required if <code>ACTIVE_DIRECTORY</code> is the selected authentication method of the new Amazon QuickSight account.',
            ),
          ),
        ),
        Realm: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The realm of the Active Directory that is associated with your Amazon QuickSight account. This field is required if <code>ACTIVE_DIRECTORY</code> is the selected authentication method of the new Amazon QuickSight account.',
            ),
          ),
        ),
        DirectoryId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the Active Directory that is associated with your Amazon QuickSight account.',
            ),
          ),
        ),
        AdminGroup: v.optional(
          v.pipe(
            v.array(StringSchema),
            v.description(
              'The admin group associated with your Active Directory. This field is required if <code>ACTIVE_DIRECTORY</code> is the selected authentication method of the new Amazon QuickSight account. For more information about using Active Directory in Amazon QuickSight, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/aws-directory-service.html">Using Active Directory with Amazon QuickSight Enterprise Edition</a> in the Amazon QuickSight User Guide.',
            ),
          ),
        ),
        AuthorGroup: v.optional(
          v.pipe(
            v.array(StringSchema),
            v.description(
              'The author group associated with your Active Directory. For more information about using Active Directory in Amazon QuickSight, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/aws-directory-service.html">Using Active Directory with Amazon QuickSight Enterprise Edition</a> in the Amazon QuickSight User Guide.',
            ),
          ),
        ),
        ReaderGroup: v.optional(
          v.pipe(
            v.array(StringSchema),
            v.description(
              'The reader group associated with your Active Direcrtory. For more information about using Active Directory in Amazon QuickSight, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/aws-directory-service.html">Using Active Directory with Amazon QuickSight Enterprise Edition</a> in the <i>Amazon QuickSight User Guide</i>.',
            ),
          ),
        ),
        FirstName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The first name of the author of the Amazon QuickSight account to use for future communications. This field is required if <code>ENTERPPRISE_AND_Q</code> is the selected edition of the new Amazon QuickSight account.',
            ),
          ),
        ),
        LastName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The last name of the author of the Amazon QuickSight account to use for future communications. This field is required if <code>ENTERPPRISE_AND_Q</code> is the selected edition of the new Amazon QuickSight account.',
            ),
          ),
        ),
        EmailAddress: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The email address of the author of the Amazon QuickSight account to use for future communications. This field is required if <code>ENTERPPRISE_AND_Q</code> is the selected edition of the new Amazon QuickSight account.',
            ),
          ),
        ),
        ContactNumber: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A 10-digit phone number for the author of the Amazon QuickSight account to use for future communications. This field is required if <code>ENTERPPRISE_AND_Q</code> is the selected edition of the new Amazon QuickSight account.',
            ),
          ),
        ),
      }),
    )
    .output(CreateAccountSubscriptionResponseSchema),
  deleteAccountAwsAccountId: oc
    .route({
      method: 'DELETE',
      path: '/account/{AwsAccountId}',
      description:
        'Use the <code>DeleteAccountSubscription</code> operation to delete an Amazon QuickSight account. This operation will result in an error message if you have configured your account termination protection settings to <code>True</code>. To change this setting and delete your account, call the <code>UpdateAccountSettings</code> API and set the value of the <code>TerminationProtectionEnabled</code> parameter to <code>False</code>, then make another call to the <code>DeleteAccountSubscription</code> API.',
      successDescription: 'Success',
    })
    .input(v.object({ AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)) }))
    .output(DeleteAccountSubscriptionResponseSchema),
  getAccountsAwsAccountIdAnalysesAnalysisId: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/analyses/{AnalysisId}',
      description: 'Provides a summary of the metadata for an analysis.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        AnalysisId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      }),
    )
    .output(DescribeAnalysisResponseSchema),
  postAccountsAwsAccountIdAnalysesAnalysisId: oc
    .route({
      method: 'POST',
      path: '/accounts/{AwsAccountId}/analyses/{AnalysisId}',
      description:
        'Creates an analysis in Amazon QuickSight. Analyses can be created either from a template or from an <code>AnalysisDefinition</code>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        AnalysisId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description(
            "A descriptive name for the analysis that you're creating. This name displays for the analysis in the Amazon QuickSight console. ",
          ),
        ),
        Parameters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                StringParameters: v.intersect([
                  StringParameterListSchema,
                  v.pipe(v.any(), v.description('The parameters that have a data type of string.')),
                ]),
                IntegerParameters: v.intersect([
                  IntegerParameterListSchema,
                  v.pipe(
                    v.any(),
                    v.description('The parameters that have a data type of integer.'),
                  ),
                ]),
                DecimalParameters: v.intersect([
                  DecimalParameterListSchema,
                  v.pipe(
                    v.any(),
                    v.description('The parameters that have a data type of decimal.'),
                  ),
                ]),
                DateTimeParameters: v.intersect([
                  DateTimeParameterListSchema,
                  v.pipe(
                    v.any(),
                    v.description('The parameters that have a data type of date-time.'),
                  ),
                ]),
              }),
            ),
            v.description("A list of Amazon QuickSight parameters and the list's override values."),
          ),
        ),
        Permissions: v.optional(
          v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.minLength(1), v.maxLength(64)),
            v.description(
              '<p>A structure that describes the principals and the resource-level permissions on an analysis. You can use the <code>Permissions</code> structure to grant permissions by providing a list of Identity and Access Management (IAM) action information for each principal listed by Amazon Resource Name (ARN). </p> <p>To specify no permissions, omit <code>Permissions</code>.</p>',
            ),
          ),
        ),
        SourceEntity: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SourceTemplate: v.intersect([
                  AnalysisSourceTemplateSchema,
                  v.pipe(
                    v.any(),
                    v.description('The source template for the source entity of the analysis.'),
                  ),
                ]),
              }),
            ),
            v.description('The source entity of an analysis.'),
          ),
        ),
        ThemeArn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The ARN for the theme to apply to the analysis that you're creating. To see the theme in the Amazon QuickSight console, make sure that you have access to it.",
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(200)),
            v.description(
              'Contains a map of the key-value pairs for the resource tag or tags assigned to the analysis.',
            ),
          ),
        ),
        Definition: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DataSetIdentifierDeclarations: v.intersect([
                  DataSetIdentifierDeclarationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An array of dataset identifier declarations. This mapping allows the usage of dataset identifiers instead of dataset ARNs throughout analysis sub-structures.',
                    ),
                  ),
                ]),
                Sheets: v.intersect([
                  SheetDefinitionListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An array of sheet definitions for an analysis. Each <code>SheetDefinition</code> provides detailed information about a sheet within this analysis.',
                    ),
                  ),
                ]),
                CalculatedFields: v.intersect([
                  CalculatedFieldsSchema,
                  v.pipe(
                    v.any(),
                    v.description('An array of calculated field definitions for the analysis.'),
                  ),
                ]),
                ParameterDeclarations: v.intersect([
                  ParameterDeclarationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>An array of parameter declarations for an analysis.</p> <p>Parameters are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                    ),
                  ),
                ]),
                FilterGroups: v.intersect([
                  FilterGroupListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Filter definitions for an analysis.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/adding-a-filter.html">Filtering Data in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                    ),
                  ),
                ]),
                ColumnConfigurations: v.intersect([
                  ColumnConfigurationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      ' An array of analysis-level column configurations. Column configurations can be used to set default formatting for a column to be used throughout an analysis. ',
                    ),
                  ),
                ]),
                AnalysisDefaults: AnalysisDefaultsSchema,
              }),
            ),
            v.description('The definition of an analysis.'),
          ),
        ),
      }),
    )
    .output(CreateAnalysisResponseSchema),
  putAccountsAwsAccountIdAnalysesAnalysisId: oc
    .route({
      method: 'PUT',
      path: '/accounts/{AwsAccountId}/analyses/{AnalysisId}',
      description: 'Updates an analysis in Amazon QuickSight',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        AnalysisId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description(
            "A descriptive name for the analysis that you're updating. This name displays for the analysis in the Amazon QuickSight console.",
          ),
        ),
        Parameters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                StringParameters: v.intersect([
                  StringParameterListSchema,
                  v.pipe(v.any(), v.description('The parameters that have a data type of string.')),
                ]),
                IntegerParameters: v.intersect([
                  IntegerParameterListSchema,
                  v.pipe(
                    v.any(),
                    v.description('The parameters that have a data type of integer.'),
                  ),
                ]),
                DecimalParameters: v.intersect([
                  DecimalParameterListSchema,
                  v.pipe(
                    v.any(),
                    v.description('The parameters that have a data type of decimal.'),
                  ),
                ]),
                DateTimeParameters: v.intersect([
                  DateTimeParameterListSchema,
                  v.pipe(
                    v.any(),
                    v.description('The parameters that have a data type of date-time.'),
                  ),
                ]),
              }),
            ),
            v.description("A list of Amazon QuickSight parameters and the list's override values."),
          ),
        ),
        SourceEntity: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SourceTemplate: v.intersect([
                  AnalysisSourceTemplateSchema,
                  v.pipe(
                    v.any(),
                    v.description('The source template for the source entity of the analysis.'),
                  ),
                ]),
              }),
            ),
            v.description('The source entity of an analysis.'),
          ),
        ),
        ThemeArn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The Amazon Resource Name (ARN) for the theme to apply to the analysis that you're creating. To see the theme in the Amazon QuickSight console, make sure that you have access to it.",
            ),
          ),
        ),
        Definition: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DataSetIdentifierDeclarations: v.intersect([
                  DataSetIdentifierDeclarationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An array of dataset identifier declarations. This mapping allows the usage of dataset identifiers instead of dataset ARNs throughout analysis sub-structures.',
                    ),
                  ),
                ]),
                Sheets: v.intersect([
                  SheetDefinitionListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An array of sheet definitions for an analysis. Each <code>SheetDefinition</code> provides detailed information about a sheet within this analysis.',
                    ),
                  ),
                ]),
                CalculatedFields: v.intersect([
                  CalculatedFieldsSchema,
                  v.pipe(
                    v.any(),
                    v.description('An array of calculated field definitions for the analysis.'),
                  ),
                ]),
                ParameterDeclarations: v.intersect([
                  ParameterDeclarationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>An array of parameter declarations for an analysis.</p> <p>Parameters are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                    ),
                  ),
                ]),
                FilterGroups: v.intersect([
                  FilterGroupListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Filter definitions for an analysis.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/adding-a-filter.html">Filtering Data in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                    ),
                  ),
                ]),
                ColumnConfigurations: v.intersect([
                  ColumnConfigurationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      ' An array of analysis-level column configurations. Column configurations can be used to set default formatting for a column to be used throughout an analysis. ',
                    ),
                  ),
                ]),
                AnalysisDefaults: AnalysisDefaultsSchema,
              }),
            ),
            v.description('The definition of an analysis.'),
          ),
        ),
      }),
    )
    .output(UpdateAnalysisResponseSchema),
  deleteAccountsAwsAccountIdAnalysesAnalysisId: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{AwsAccountId}/analyses/{AnalysisId}',
      description:
        "<p>Deletes an analysis from Amazon QuickSight. You can optionally include a recovery window during which you can restore the analysis. If you don't specify a recovery window value, the operation defaults to 30 days. Amazon QuickSight attaches a <code>DeletionTime</code> stamp to the response that specifies the end of the recovery window. At the end of the recovery window, Amazon QuickSight deletes the analysis permanently.</p> <p>At any time before recovery window ends, you can use the <code>RestoreAnalysis</code> API operation to remove the <code>DeletionTime</code> stamp and cancel the deletion of the analysis. The analysis remains visible in the API until it's deleted, so you can describe it but you can't make a template from it.</p> <p>An analysis that's scheduled for deletion isn't accessible in the Amazon QuickSight console. To access it in the console, restore it. Deleting an analysis doesn't delete the dashboards that you publish from it.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        AnalysisId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
        'recovery-window-in-days': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 7, maximum: 30 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(7),
            v.maxValue(30),
          ),
        ),
        'force-delete-without-recovery': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(DeleteAnalysisResponseSchema),
  getAccountsAwsAccountIdDashboardsDashboardId: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/dashboards/{DashboardId}',
      description: 'Provides a summary for a dashboard.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DashboardId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
        'version-number': v.optional(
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
        'alias-name': v.optional(
          v.pipe(
            v.string(),
            v.regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
        ),
      }),
    )
    .output(DescribeDashboardResponseSchema),
  postAccountsAwsAccountIdDashboardsDashboardId: oc
    .route({
      method: 'POST',
      path: '/accounts/{AwsAccountId}/dashboards/{DashboardId}',
      description:
        '<p>Creates a dashboard from either a template or directly with a <code>DashboardDefinition</code>. To first create a template, see the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_CreateTemplate.html">CreateTemplate</a> </code> API operation.</p> <p>A dashboard is an entity in Amazon QuickSight that identifies Amazon QuickSight reports, created from analyses. You can share Amazon QuickSight dashboards. With the right permissions, you can create scheduled email reports from them. If you have the correct permissions, you can create a dashboard from a template that exists in a different Amazon Web Services account.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DashboardId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description('The display name of the dashboard.'),
        ),
        Parameters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                StringParameters: v.intersect([
                  StringParameterListSchema,
                  v.pipe(v.any(), v.description('The parameters that have a data type of string.')),
                ]),
                IntegerParameters: v.intersect([
                  IntegerParameterListSchema,
                  v.pipe(
                    v.any(),
                    v.description('The parameters that have a data type of integer.'),
                  ),
                ]),
                DecimalParameters: v.intersect([
                  DecimalParameterListSchema,
                  v.pipe(
                    v.any(),
                    v.description('The parameters that have a data type of decimal.'),
                  ),
                ]),
                DateTimeParameters: v.intersect([
                  DateTimeParameterListSchema,
                  v.pipe(
                    v.any(),
                    v.description('The parameters that have a data type of date-time.'),
                  ),
                ]),
              }),
            ),
            v.description("A list of Amazon QuickSight parameters and the list's override values."),
          ),
        ),
        Permissions: v.optional(
          v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.minLength(1), v.maxLength(64)),
            v.description(
              '<p>A structure that contains the permissions of the dashboard. You can use this structure for granting permissions by providing a list of IAM action information for each principal ARN. </p> <p>To specify no permissions, omit the permissions list.</p>',
            ),
          ),
        ),
        SourceEntity: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SourceTemplate: v.intersect([
                  DashboardSourceTemplateSchema,
                  v.pipe(v.any(), v.description('Source template.')),
                ]),
              }),
            ),
            v.description('Dashboard source entity.'),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(200)),
            v.description(
              'Contains a map of the key-value pairs for the resource tag or tags assigned to the dashboard.',
            ),
          ),
        ),
        VersionDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
            v.description('A description for the first version of the dashboard being created.'),
          ),
        ),
        DashboardPublishOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AdHocFilteringOption: v.intersect([
                  AdHocFilteringOptionSchema,
                  v.pipe(v.any(), v.description('Ad hoc (one-time) filtering option.')),
                ]),
                ExportToCSVOption: v.intersect([
                  ExportToCSVOptionSchema,
                  v.pipe(v.any(), v.description('Export to .csv option.')),
                ]),
                SheetControlsOption: v.intersect([
                  SheetControlsOptionSchema,
                  v.pipe(v.any(), v.description('Sheet controls option.')),
                ]),
                VisualPublishOptions: v.intersect([
                  DashboardVisualPublishOptionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The visual publish options of a visual in a dashboard.VisualPublishOptions property will reach its end of standard support in a future release. To perform this action, use ExportWithHiddenFields.',
                    ),
                    v.metadata({ deprecated: true }),
                  ),
                ]),
                SheetLayoutElementMaximizationOption: v.intersect([
                  SheetLayoutElementMaximizationOptionSchema,
                  v.pipe(
                    v.any(),
                    v.description('The sheet layout maximization options of a dashbaord.'),
                  ),
                ]),
                VisualMenuOption: v.intersect([
                  VisualMenuOptionSchema,
                  v.pipe(v.any(), v.description('The menu options of a visual in a dashboard.')),
                ]),
                VisualAxisSortOption: v.intersect([
                  VisualAxisSortOptionSchema,
                  v.pipe(v.any(), v.description('The axis sort options of a dashboard.')),
                ]),
                ExportWithHiddenFieldsOption: v.intersect([
                  ExportWithHiddenFieldsOptionSchema,
                  v.pipe(
                    v.any(),
                    v.description('Determines if hidden fields are exported with a dashboard.'),
                  ),
                ]),
                DataPointDrillUpDownOption: v.intersect([
                  DataPointDrillUpDownOptionSchema,
                  v.pipe(
                    v.any(),
                    v.description('The drill-down options of data points in a dashboard.'),
                  ),
                ]),
                DataPointMenuLabelOption: v.intersect([
                  DataPointMenuLabelOptionSchema,
                  v.pipe(
                    v.any(),
                    v.description('The data point menu label options of a dashboard.'),
                  ),
                ]),
                DataPointTooltipOption: v.intersect([
                  DataPointTooltipOptionSchema,
                  v.pipe(v.any(), v.description('The data point tool tip options of a dashboard.')),
                ]),
              }),
            ),
            v.description('Dashboard publish options.'),
          ),
        ),
        ThemeArn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Amazon Resource Name (ARN) of the theme that is being used for this dashboard. If you add a value for this field, it overrides the value that is used in the source entity. The theme ARN must exist in the same Amazon Web Services account where you create the dashboard.',
            ),
          ),
        ),
        Definition: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DataSetIdentifierDeclarations: v.intersect([
                  DataSetIdentifierDeclarationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "An array of dataset identifier declarations. With this mapping,you can use dataset identifiers instead of dataset Amazon Resource Names (ARNs) throughout the dashboard's sub-structures.",
                    ),
                  ),
                ]),
                Sheets: v.intersect([
                  SheetDefinitionListSchema,
                  v.pipe(v.any(), v.description('An array of sheet definitions for a dashboard.')),
                ]),
                CalculatedFields: v.intersect([
                  CalculatedFieldsSchema,
                  v.pipe(
                    v.any(),
                    v.description('An array of calculated field definitions for the dashboard.'),
                  ),
                ]),
                ParameterDeclarations: v.intersect([
                  ParameterDeclarationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The parameter declarations for a dashboard. Parameters are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                    ),
                  ),
                ]),
                FilterGroups: v.intersect([
                  FilterGroupListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The filter definitions for a dashboard.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/adding-a-filter.html">Filtering Data in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                    ),
                  ),
                ]),
                ColumnConfigurations: v.intersect([
                  ColumnConfigurationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An array of dashboard-level column configurations. Column configurations are used to set the default formatting for a column that is used throughout a dashboard. ',
                    ),
                  ),
                ]),
                AnalysisDefaults: AnalysisDefaultsSchema,
              }),
            ),
            v.description('The contents of a dashboard.'),
          ),
        ),
      }),
    )
    .output(CreateDashboardResponseSchema),
  putAccountsAwsAccountIdDashboardsDashboardId: oc
    .route({
      method: 'PUT',
      path: '/accounts/{AwsAccountId}/dashboards/{DashboardId}',
      description:
        '<p>Updates a dashboard in an Amazon Web Services account.</p> <note> <p>Updating a Dashboard creates a new dashboard version but does not immediately publish the new version. You can update the published version of a dashboard by using the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_UpdateDashboardPublishedVersion.html">UpdateDashboardPublishedVersion</a> </code> API operation.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DashboardId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description('The display name of the dashboard.'),
        ),
        SourceEntity: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SourceTemplate: v.intersect([
                  DashboardSourceTemplateSchema,
                  v.pipe(v.any(), v.description('Source template.')),
                ]),
              }),
            ),
            v.description('Dashboard source entity.'),
          ),
        ),
        Parameters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                StringParameters: v.intersect([
                  StringParameterListSchema,
                  v.pipe(v.any(), v.description('The parameters that have a data type of string.')),
                ]),
                IntegerParameters: v.intersect([
                  IntegerParameterListSchema,
                  v.pipe(
                    v.any(),
                    v.description('The parameters that have a data type of integer.'),
                  ),
                ]),
                DecimalParameters: v.intersect([
                  DecimalParameterListSchema,
                  v.pipe(
                    v.any(),
                    v.description('The parameters that have a data type of decimal.'),
                  ),
                ]),
                DateTimeParameters: v.intersect([
                  DateTimeParameterListSchema,
                  v.pipe(
                    v.any(),
                    v.description('The parameters that have a data type of date-time.'),
                  ),
                ]),
              }),
            ),
            v.description("A list of Amazon QuickSight parameters and the list's override values."),
          ),
        ),
        VersionDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
            v.description('A description for the first version of the dashboard being created.'),
          ),
        ),
        DashboardPublishOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AdHocFilteringOption: v.intersect([
                  AdHocFilteringOptionSchema,
                  v.pipe(v.any(), v.description('Ad hoc (one-time) filtering option.')),
                ]),
                ExportToCSVOption: v.intersect([
                  ExportToCSVOptionSchema,
                  v.pipe(v.any(), v.description('Export to .csv option.')),
                ]),
                SheetControlsOption: v.intersect([
                  SheetControlsOptionSchema,
                  v.pipe(v.any(), v.description('Sheet controls option.')),
                ]),
                VisualPublishOptions: v.intersect([
                  DashboardVisualPublishOptionsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The visual publish options of a visual in a dashboard.VisualPublishOptions property will reach its end of standard support in a future release. To perform this action, use ExportWithHiddenFields.',
                    ),
                    v.metadata({ deprecated: true }),
                  ),
                ]),
                SheetLayoutElementMaximizationOption: v.intersect([
                  SheetLayoutElementMaximizationOptionSchema,
                  v.pipe(
                    v.any(),
                    v.description('The sheet layout maximization options of a dashbaord.'),
                  ),
                ]),
                VisualMenuOption: v.intersect([
                  VisualMenuOptionSchema,
                  v.pipe(v.any(), v.description('The menu options of a visual in a dashboard.')),
                ]),
                VisualAxisSortOption: v.intersect([
                  VisualAxisSortOptionSchema,
                  v.pipe(v.any(), v.description('The axis sort options of a dashboard.')),
                ]),
                ExportWithHiddenFieldsOption: v.intersect([
                  ExportWithHiddenFieldsOptionSchema,
                  v.pipe(
                    v.any(),
                    v.description('Determines if hidden fields are exported with a dashboard.'),
                  ),
                ]),
                DataPointDrillUpDownOption: v.intersect([
                  DataPointDrillUpDownOptionSchema,
                  v.pipe(
                    v.any(),
                    v.description('The drill-down options of data points in a dashboard.'),
                  ),
                ]),
                DataPointMenuLabelOption: v.intersect([
                  DataPointMenuLabelOptionSchema,
                  v.pipe(
                    v.any(),
                    v.description('The data point menu label options of a dashboard.'),
                  ),
                ]),
                DataPointTooltipOption: v.intersect([
                  DataPointTooltipOptionSchema,
                  v.pipe(v.any(), v.description('The data point tool tip options of a dashboard.')),
                ]),
              }),
            ),
            v.description('Dashboard publish options.'),
          ),
        ),
        ThemeArn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Amazon Resource Name (ARN) of the theme that is being used for this dashboard. If you add a value for this field, it overrides the value that was originally associated with the entity. The theme ARN must exist in the same Amazon Web Services account where you create the dashboard.',
            ),
          ),
        ),
        Definition: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DataSetIdentifierDeclarations: v.intersect([
                  DataSetIdentifierDeclarationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "An array of dataset identifier declarations. With this mapping,you can use dataset identifiers instead of dataset Amazon Resource Names (ARNs) throughout the dashboard's sub-structures.",
                    ),
                  ),
                ]),
                Sheets: v.intersect([
                  SheetDefinitionListSchema,
                  v.pipe(v.any(), v.description('An array of sheet definitions for a dashboard.')),
                ]),
                CalculatedFields: v.intersect([
                  CalculatedFieldsSchema,
                  v.pipe(
                    v.any(),
                    v.description('An array of calculated field definitions for the dashboard.'),
                  ),
                ]),
                ParameterDeclarations: v.intersect([
                  ParameterDeclarationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The parameter declarations for a dashboard. Parameters are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                    ),
                  ),
                ]),
                FilterGroups: v.intersect([
                  FilterGroupListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The filter definitions for a dashboard.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/adding-a-filter.html">Filtering Data in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                    ),
                  ),
                ]),
                ColumnConfigurations: v.intersect([
                  ColumnConfigurationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An array of dashboard-level column configurations. Column configurations are used to set the default formatting for a column that is used throughout a dashboard. ',
                    ),
                  ),
                ]),
                AnalysisDefaults: AnalysisDefaultsSchema,
              }),
            ),
            v.description('The contents of a dashboard.'),
          ),
        ),
      }),
    )
    .output(UpdateDashboardResponseSchema),
  deleteAccountsAwsAccountIdDashboardsDashboardId: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{AwsAccountId}/dashboards/{DashboardId}',
      description: 'Deletes a dashboard.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DashboardId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
        'version-number': v.optional(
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
      }),
    )
    .output(DeleteDashboardResponseSchema),
  getAccountsAwsAccountIdDataSets: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/data-sets',
      description:
        '<p>Lists all of the datasets belonging to the current Amazon Web Services account in an Amazon Web Services Region.</p> <p>The permissions resource is <code>arn:aws:quicksight:region:aws-account-id:dataset/*</code>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        'next-token': v.optional(v.string()),
        'max-results': v.optional(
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
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListDataSetsResponseSchema),
  postAccountsAwsAccountIdDataSets: oc
    .route({
      method: 'POST',
      path: '/accounts/{AwsAccountId}/data-sets',
      description:
        "Creates a dataset. This operation doesn't support datasets that include uploaded files as a source.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSetId: v.pipe(
          v.string(),
          v.description(
            'An ID for the dataset that you want to create. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
          ),
        ),
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The display name for the dataset.'),
        ),
        PhysicalTableMap: v.pipe(
          v.record(v.string(), PhysicalTableSchema),
          v.description(
            'Declares the physical tables that are available in the underlying data sources.',
          ),
        ),
        LogicalTableMap: v.optional(
          v.pipe(
            v.record(v.string(), LogicalTableSchema),
            v.description(
              'Configures the combination and transformation of the data from the physical tables.',
            ),
          ),
        ),
        ImportMode: v.pipe(
          v.picklist(['SPICE', 'DIRECT_QUERY']),
          v.description('Indicates whether you want to import the data into SPICE.'),
        ),
        ColumnGroups: v.optional(
          v.pipe(
            v.pipe(v.array(ColumnGroupSchema), v.minLength(1), v.maxLength(8)),
            v.description(
              'Groupings of columns that work together in certain Amazon QuickSight features. Currently, only geospatial hierarchy is supported.',
            ),
          ),
        ),
        FieldFolders: v.optional(
          v.pipe(
            v.record(v.string(), FieldFolderSchema),
            v.description(
              'The folder that contains fields and nested subfolders for your dataset.',
            ),
          ),
        ),
        Permissions: v.optional(
          v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.minLength(1), v.maxLength(64)),
            v.description('A list of resource permissions on the dataset.'),
          ),
        ),
        RowLevelPermissionDataSet: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Namespace: v.intersect([
                  NamespaceSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The namespace associated with the dataset that contains permissions for RLS.',
                    ),
                  ),
                ]),
                Arn: v.intersect([
                  ArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name (ARN) of the dataset that contains permissions for RLS.',
                    ),
                  ),
                ]),
                PermissionPolicy: v.intersect([
                  RowLevelPermissionPolicySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The type of permissions to use when interpreting the permissions for RLS. <code>DENY_ACCESS</code> is included for backward compatibility only.',
                    ),
                  ),
                ]),
                FormatVersion: v.intersect([
                  RowLevelPermissionFormatVersionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The user or group rules associated with the dataset that contains permissions for RLS.</p> <p>By default, <code>FormatVersion</code> is <code>VERSION_1</code>. When <code>FormatVersion</code> is <code>VERSION_1</code>, <code>UserName</code> and <code>GroupName</code> are required. When <code>FormatVersion</code> is <code>VERSION_2</code>, <code>UserARN</code> and <code>GroupARN</code> are required, and <code>Namespace</code> must not exist.</p>',
                    ),
                  ),
                ]),
                Status: v.intersect([
                  StatusSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The status of the row-level security permission dataset. If enabled, the status is <code>ENABLED</code>. If disabled, the status is <code>DISABLED</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>Information about a dataset that contains permissions for row-level security (RLS). The permissions dataset maps fields to users or groups. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/restrict-access-to-a-data-set-using-row-level-security.html">Using Row-Level Security (RLS) to Restrict Access to a Dataset</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>The option to deny permissions by setting <code>PermissionPolicy</code> to <code>DENY_ACCESS</code> is not supported for new RLS datasets.</p>',
            ),
          ),
        ),
        RowLevelPermissionTagConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Status: v.intersect([
                  StatusSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The status of row-level security tags. If enabled, the status is <code>ENABLED</code>. If disabled, the status is <code>DISABLED</code>.',
                    ),
                  ),
                ]),
                TagRules: v.intersect([
                  RowLevelPermissionTagRuleListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A set of rules associated with row-level security, such as the tag names and columns that they are assigned to.',
                    ),
                  ),
                ]),
                TagRuleConfigurations: v.intersect([
                  RowLevelPermissionTagRuleConfigurationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A list of tag configuration rules to apply to a dataset. All tag configurations have the OR condition. Tags within each tile will be joined (AND). At least one rule in this structure must have all tag values assigned to it to apply Row-level security (RLS) to the dataset.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The configuration of tags on a dataset to set row-level security. '),
          ),
        ),
        ColumnLevelPermissionRules: v.optional(
          v.pipe(
            v.pipe(v.array(ColumnLevelPermissionRuleSchema), v.minLength(1)),
            v.description(
              'A set of one or more definitions of a <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_ColumnLevelPermissionRule.html">ColumnLevelPermissionRule</a> </code>.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(200)),
            v.description(
              'Contains a map of the key-value pairs for the resource tag or tags assigned to the dataset.',
            ),
          ),
        ),
        DataSetUsageConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DisableUseAsDirectQuerySource: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An option that controls whether a child dataset of a direct query can use this dataset as a source.',
                    ),
                  ),
                ]),
                DisableUseAsImportedSource: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "An option that controls whether a child dataset that's stored in QuickSight can use this dataset as a source.",
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The usage configuration to apply to child datasets that reference this dataset as a source.',
            ),
          ),
        ),
      }),
    )
    .output(CreateDataSetResponseSchema),
  getAccountsAwsAccountIdDataSources: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/data-sources',
      description:
        'Lists data sources in current Amazon Web Services Region that belong to this Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        'next-token': v.optional(v.string()),
        'max-results': v.optional(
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
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListDataSourcesResponseSchema),
  postAccountsAwsAccountIdDataSources: oc
    .route({
      method: 'POST',
      path: '/accounts/{AwsAccountId}/data-sources',
      description: 'Creates a data source.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSourceId: v.pipe(
          v.string(),
          v.description(
            'An ID for the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account. ',
          ),
        ),
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('A display name for the data source.'),
        ),
        Type: v.pipe(
          v.picklist([
            'ADOBE_ANALYTICS',
            'AMAZON_ELASTICSEARCH',
            'ATHENA',
            'AURORA',
            'AURORA_POSTGRESQL',
            'AWS_IOT_ANALYTICS',
            'GITHUB',
            'JIRA',
            'MARIADB',
            'MYSQL',
            'ORACLE',
            'POSTGRESQL',
            'PRESTO',
            'REDSHIFT',
            'S3',
            'SALESFORCE',
            'SERVICENOW',
            'SNOWFLAKE',
            'SPARK',
            'SQLSERVER',
            'TERADATA',
            'TWITTER',
            'TIMESTREAM',
            'AMAZON_OPENSEARCH',
            'EXASOL',
            'DATABRICKS',
          ]),
          v.description(
            '<p>The type of the data source. To return a list of all data sources, use <code>ListDataSources</code>.</p> <p>Use <code>AMAZON_ELASTICSEARCH</code> for Amazon OpenSearch Service.</p>',
          ),
        ),
        DataSourceParameters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AmazonElasticsearchParameters: v.intersect([
                  AmazonElasticsearchParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for OpenSearch.')),
                ]),
                AthenaParameters: v.intersect([
                  AthenaParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Amazon Athena.')),
                ]),
                AuroraParameters: v.intersect([
                  AuroraParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Amazon Aurora MySQL.')),
                ]),
                AuroraPostgreSqlParameters: v.intersect([
                  AuroraPostgreSqlParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Amazon Aurora.')),
                ]),
                AwsIotAnalyticsParameters: v.intersect([
                  AwsIotAnalyticsParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for IoT Analytics.')),
                ]),
                JiraParameters: v.intersect([
                  JiraParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Jira.')),
                ]),
                MariaDbParameters: v.intersect([
                  MariaDbParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for MariaDB.')),
                ]),
                MySqlParameters: v.intersect([
                  MySqlParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for MySQL.')),
                ]),
                OracleParameters: v.intersect([
                  OracleParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Oracle.')),
                ]),
                PostgreSqlParameters: v.intersect([
                  PostgreSqlParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for PostgreSQL.')),
                ]),
                PrestoParameters: v.intersect([
                  PrestoParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Presto.')),
                ]),
                RdsParameters: v.intersect([
                  RdsParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Amazon RDS.')),
                ]),
                RedshiftParameters: v.intersect([
                  RedshiftParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Amazon Redshift.')),
                ]),
                S3Parameters: v.intersect([
                  S3ParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for S3.')),
                ]),
                ServiceNowParameters: v.intersect([
                  ServiceNowParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for ServiceNow.')),
                ]),
                SnowflakeParameters: v.intersect([
                  SnowflakeParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Snowflake.')),
                ]),
                SparkParameters: v.intersect([
                  SparkParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Spark.')),
                ]),
                SqlServerParameters: v.intersect([
                  SqlServerParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for SQL Server.')),
                ]),
                TeradataParameters: v.intersect([
                  TeradataParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Teradata.')),
                ]),
                TwitterParameters: v.intersect([
                  TwitterParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Twitter.')),
                ]),
                AmazonOpenSearchParameters: v.intersect([
                  AmazonOpenSearchParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for OpenSearch.')),
                ]),
                ExasolParameters: v.intersect([
                  ExasolParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Exasol.')),
                ]),
                DatabricksParameters: v.intersect([
                  DatabricksParametersSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The required parameters that are needed to connect to a Databricks data source.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The parameters that Amazon QuickSight uses to connect to your underlying data source. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
            ),
          ),
        ),
        Credentials: v.optional(
          v.pipe(
            v.partial(
              v.object({
                CredentialPair: v.intersect([
                  CredentialPairSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Credential pair. For more information, see <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_CredentialPair.html">CredentialPair</a> </code>.',
                    ),
                  ),
                ]),
                CopySourceArn: v.intersect([
                  CopySourceArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name (ARN) of a data source that has the credential pair that you want to use. When <code>CopySourceArn</code> is not null, the credential pair from the data source in the ARN is used as the credentials for the <code>DataSourceCredentials</code> structure.',
                    ),
                  ),
                ]),
                SecretArn: v.intersect([
                  SecretArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name (ARN) of the secret associated with the data source in Amazon Secrets Manager.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Data source credentials. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
            ),
          ),
        ),
        Permissions: v.optional(
          v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.minLength(1), v.maxLength(64)),
            v.description('A list of resource permissions on the data source.'),
          ),
        ),
        VpcConnectionProperties: v.optional(
          v.pipe(
            v.partial(
              v.object({
                VpcConnectionArn: v.intersect([
                  ArnSchema,
                  v.pipe(
                    v.any(),
                    v.description('The Amazon Resource Name (ARN) for the VPC connection.'),
                  ),
                ]),
              }),
            ),
            v.description('VPC connection properties.'),
          ),
        ),
        SslProperties: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DisableSsl: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description('A Boolean option to control whether SSL should be disabled.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your underlying data source.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(200)),
            v.description(
              'Contains a map of the key-value pairs for the resource tag or tags assigned to the data source.',
            ),
          ),
        ),
      }),
    )
    .output(CreateDataSourceResponseSchema),
  getAccountsAwsAccountIdFoldersFolderId: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/folders/{FolderId}',
      description: 'Describes a folder.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        FolderId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(2048)),
      }),
    )
    .output(DescribeFolderResponseSchema),
  postAccountsAwsAccountIdFoldersFolderId: oc
    .route({
      method: 'POST',
      path: '/accounts/{AwsAccountId}/folders/{FolderId}',
      description: 'Creates an empty shared folder.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        FolderId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(2048)),
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description('The name of the folder.'),
          ),
        ),
        FolderType: v.optional(
          v.pipe(
            v.literal('SHARED'),
            v.description(
              'The type of folder. By default, <code>folderType</code> is <code>SHARED</code>.',
            ),
          ),
        ),
        ParentFolderArn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>The Amazon Resource Name (ARN) for the parent folder.</p> <p> <code>ParentFolderArn</code> can be null. An empty <code>parentFolderArn</code> creates a root-level folder.</p>',
            ),
          ),
        ),
        Permissions: v.optional(
          v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.minLength(1), v.maxLength(64)),
            v.description(
              '<p>A structure that describes the principals and the resource-level permissions of a folder.</p> <p>To specify no permissions, omit <code>Permissions</code>.</p>',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(200)),
            v.description('Tags for the folder.'),
          ),
        ),
      }),
    )
    .output(CreateFolderResponseSchema),
  putAccountsAwsAccountIdFoldersFolderId: oc
    .route({
      method: 'PUT',
      path: '/accounts/{AwsAccountId}/folders/{FolderId}',
      description: 'Updates the name of a folder.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        FolderId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(2048)),
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
          v.description('The name of the folder.'),
        ),
      }),
    )
    .output(UpdateFolderResponseSchema),
  deleteAccountsAwsAccountIdFoldersFolderId: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{AwsAccountId}/folders/{FolderId}',
      description: 'Deletes an empty folder.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        FolderId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(2048)),
      }),
    )
    .output(DeleteFolderResponseSchema),
  putAccountsAwsAccountIdFoldersFolderIdMembersMemberTypeMemberId: oc
    .route({
      method: 'PUT',
      path: '/accounts/{AwsAccountId}/folders/{FolderId}/members/{MemberType}/{MemberId}',
      description: 'Adds an asset, such as a dashboard, analysis, or dataset into a folder.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        FolderId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(2048)),
        MemberId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(2048)),
        MemberType: v.picklist(['DASHBOARD', 'ANALYSIS', 'DATASET']),
      }),
    )
    .output(CreateFolderMembershipResponseSchema),
  deleteAccountsAwsAccountIdFoldersFolderIdMembersMemberTypeMemberId: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{AwsAccountId}/folders/{FolderId}/members/{MemberType}/{MemberId}',
      description: 'Removes an asset, such as a dashboard, analysis, or dataset, from a folder.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        FolderId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(2048)),
        MemberId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(2048)),
        MemberType: v.picklist(['DASHBOARD', 'ANALYSIS', 'DATASET']),
      }),
    )
    .output(DeleteFolderMembershipResponseSchema),
  getAccountsAwsAccountIdNamespacesNamespaceGroups: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/namespaces/{Namespace}/groups',
      description: 'Lists all user groups in Amazon QuickSight. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
        'next-token': v.optional(v.string()),
        'max-results': v.optional(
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
      }),
    )
    .output(ListGroupsResponseSchema),
  postAccountsAwsAccountIdNamespacesNamespaceGroups: oc
    .route({
      method: 'POST',
      path: '/accounts/{AwsAccountId}/namespaces/{Namespace}/groups',
      description:
        '<p>Use the <code>CreateGroup</code> operation to create a group in Amazon QuickSight. You can create up to 10,000 groups in a namespace. If you want to create more than 10,000 groups in a namespace, contact AWS Support.</p> <p>The permissions resource is <code>arn:aws:quicksight:&lt;your-region&gt;:<i>&lt;relevant-aws-account-id&gt;</i>:group/default/<i>&lt;group-name&gt;</i> </code>.</p> <p>The response is a group object.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
        GroupName: v.pipe(
          v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1)),
          v.description('A name for the group that you want to create.'),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
            v.description('A description for the group that you want to create.'),
          ),
        ),
      }),
    )
    .output(CreateGroupResponseSchema),
  getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersMemberName: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/namespaces/{Namespace}/groups/{GroupName}/members/{MemberName}',
      description:
        'Use the <code>DescribeGroupMembership</code> operation to determine if a user is a member of the specified group. If the user exists and is a member of the specified group, an associated <code>GroupMember</code> object is returned.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MemberName: v.pipe(
          v.string(),
          v.regex(/[\u0020-\u00FF]+/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        GroupName: v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1)),
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    )
    .output(DescribeGroupMembershipResponseSchema),
  putAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersMemberName: oc
    .route({
      method: 'PUT',
      path: '/accounts/{AwsAccountId}/namespaces/{Namespace}/groups/{GroupName}/members/{MemberName}',
      description: 'Adds an Amazon QuickSight user to an Amazon QuickSight group. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MemberName: v.pipe(
          v.string(),
          v.regex(/[\u0020-\u00FF]+/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        GroupName: v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1)),
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    )
    .output(CreateGroupMembershipResponseSchema),
  deleteAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembersMemberName: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{AwsAccountId}/namespaces/{Namespace}/groups/{GroupName}/members/{MemberName}',
      description:
        'Removes a user from a group so that the user is no longer a member of the group.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MemberName: v.pipe(
          v.string(),
          v.regex(/[\u0020-\u00FF]+/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        GroupName: v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1)),
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    )
    .output(DeleteGroupMembershipResponseSchema),
  postAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignments: oc
    .route({
      method: 'POST',
      path: '/accounts/{AwsAccountId}/namespaces/{Namespace}/iam-policy-assignments/',
      description:
        'Creates an assignment with one specified IAM policy, identified by its Amazon Resource Name (ARN). This policy assignment is attached to the specified groups or users of Amazon QuickSight. Assignment names are unique per Amazon Web Services account. To avoid overwriting rules in other namespaces, use assignment names that are unique.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
        AssignmentName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/(?=^.{2,256}$)(?!.*\s)[0-9a-zA-Z-_.:=+@]*$/),
            v.minCodePoints(1),
          ),
          v.description(
            'The name of the assignment, also called a rule. It must be unique within an Amazon Web Services account.',
          ),
        ),
        AssignmentStatus: v.pipe(
          v.picklist(['ENABLED', 'DRAFT', 'DISABLED']),
          v.description(
            "<p>The status of the assignment. Possible values are as follows:</p> <ul> <li> <p> <code>ENABLED</code> - Anything specified in this assignment is used when creating the data source.</p> </li> <li> <p> <code>DISABLED</code> - This assignment isn't used when creating the data source.</p> </li> <li> <p> <code>DRAFT</code> - This assignment is an unfinished draft and isn't used when creating the data source.</p> </li> </ul>",
          ),
        ),
        PolicyArn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ARN for the IAM policy to apply to the Amazon QuickSight users and groups specified in this assignment.',
            ),
          ),
        ),
        Identities: v.optional(
          v.pipe(
            v.record(v.string(), IdentityNameListSchema),
            v.description(
              'The Amazon QuickSight users, groups, or both that you want to assign the policy to.',
            ),
          ),
        ),
      }),
    )
    .output(CreateIAMPolicyAssignmentResponseSchema),
  postAccountsAwsAccountId: oc
    .route({
      method: 'POST',
      path: '/accounts/{AwsAccountId}',
      description:
        "<p>(Enterprise edition only) Creates a new namespace for you to use with Amazon QuickSight.</p> <p>A namespace allows you to isolate the Amazon QuickSight users and groups that are registered for that namespace. Users that access the namespace can share assets only with other users or groups in the same namespace. They can't see users and groups in other namespaces. You can create a namespace after your Amazon Web Services account is subscribed to Amazon QuickSight. The namespace must be unique within the Amazon Web Services account. By default, there is a limit of 100 namespaces per Amazon Web Services account. To increase your limit, create a ticket with Amazon Web Services Support. </p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
          v.description('The name that you want to use to describe the new namespace.'),
        ),
        IdentityStore: v.pipe(
          v.literal('QUICKSIGHT'),
          v.description(
            'Specifies the type of your user identity directory. Currently, this supports users with an identity type of <code>QUICKSIGHT</code>.',
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(200)),
            v.description(
              "The tags that you want to associate with the namespace that you're creating.",
            ),
          ),
        ),
      }),
    )
    .output(CreateNamespaceResponseSchema),
  getAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedules: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/data-sets/{DataSetId}/refresh-schedules',
      description:
        'Lists the refresh schedules of a dataset. Each dataset can have up to 5 schedules. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSetId: v.string(),
      }),
    )
    .output(ListRefreshSchedulesResponseSchema),
  postAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedules: oc
    .route({
      method: 'POST',
      path: '/accounts/{AwsAccountId}/data-sets/{DataSetId}/refresh-schedules',
      description:
        'Creates a refresh schedule for a dataset. You can create up to 5 different schedules for a single dataset.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DataSetId: v.string(),
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Schedule: v.pipe(
          v.partial(
            v.object({
              ScheduleId: v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('An identifier for the refresh schedule.')),
              ]),
              ScheduleFrequency: v.intersect([
                RefreshFrequencySchema,
                v.pipe(v.any(), v.description('The frequency for the refresh schedule.')),
              ]),
              StartAfterDateTime: v.intersect([
                TimestampSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Time after which the refresh schedule can be started, expressed in <code>YYYY-MM-DDTHH:MM:SS</code> format.',
                  ),
                ),
              ]),
              RefreshType: v.intersect([
                IngestionTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The type of refresh that a datset undergoes. Valid values are as follows:</p> <ul> <li> <p> <code>FULL_REFRESH</code>: A complete refresh of a dataset.</p> </li> <li> <p> <code>INCREMENTAL_REFRESH</code>: A partial refresh of some rows of a dataset, based on the time window specified.</p> </li> </ul> <p>For more information on full and incremental refreshes, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/refreshing-imported-data.html">Refreshing SPICE data</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                  ),
                ),
              ]),
              Arn: v.intersect([
                ArnSchema,
                v.pipe(
                  v.any(),
                  v.description('The Amazon Resource Name (ARN) for the refresh schedule.'),
                ),
              ]),
            }),
          ),
          v.description('The refresh schedule of a dataset.'),
        ),
      }),
    )
    .output(CreateRefreshScheduleResponseSchema),
  putAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedules: oc
    .route({
      method: 'PUT',
      path: '/accounts/{AwsAccountId}/data-sets/{DataSetId}/refresh-schedules',
      description: 'Updates a refresh schedule for a dataset.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DataSetId: v.string(),
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Schedule: v.pipe(
          v.partial(
            v.object({
              ScheduleId: v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('An identifier for the refresh schedule.')),
              ]),
              ScheduleFrequency: v.intersect([
                RefreshFrequencySchema,
                v.pipe(v.any(), v.description('The frequency for the refresh schedule.')),
              ]),
              StartAfterDateTime: v.intersect([
                TimestampSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Time after which the refresh schedule can be started, expressed in <code>YYYY-MM-DDTHH:MM:SS</code> format.',
                  ),
                ),
              ]),
              RefreshType: v.intersect([
                IngestionTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The type of refresh that a datset undergoes. Valid values are as follows:</p> <ul> <li> <p> <code>FULL_REFRESH</code>: A complete refresh of a dataset.</p> </li> <li> <p> <code>INCREMENTAL_REFRESH</code>: A partial refresh of some rows of a dataset, based on the time window specified.</p> </li> </ul> <p>For more information on full and incremental refreshes, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/refreshing-imported-data.html">Refreshing SPICE data</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                  ),
                ),
              ]),
              Arn: v.intersect([
                ArnSchema,
                v.pipe(
                  v.any(),
                  v.description('The Amazon Resource Name (ARN) for the refresh schedule.'),
                ),
              ]),
            }),
          ),
          v.description('The refresh schedule of a dataset.'),
        ),
      }),
    )
    .output(UpdateRefreshScheduleResponseSchema),
  getAccountsAwsAccountIdTemplatesTemplateId: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/templates/{TemplateId}',
      description: "Describes a template's metadata.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        TemplateId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
        'version-number': v.optional(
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
        'alias-name': v.optional(
          v.pipe(
            v.string(),
            v.regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
        ),
      }),
    )
    .output(DescribeTemplateResponseSchema),
  postAccountsAwsAccountIdTemplatesTemplateId: oc
    .route({
      method: 'POST',
      path: '/accounts/{AwsAccountId}/templates/{TemplateId}',
      description:
        '<p>Creates a template either from a <code>TemplateDefinition</code> or from an existing Amazon QuickSight analysis or template. You can use the resulting template to create additional dashboards, templates, or analyses.</p> <p>A <i>template</i> is an entity in Amazon QuickSight that encapsulates the metadata required to create an analysis and that you can use to create s dashboard. A template adds a layer of abstraction by using placeholders to replace the dataset associated with the analysis. You can use templates to create dashboards by replacing dataset placeholders with datasets that follow the same schema that was used to create the source analysis and template.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        TemplateId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
            v.description('A display name for the template.'),
          ),
        ),
        Permissions: v.optional(
          v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.minLength(1), v.maxLength(64)),
            v.description('A list of resource permissions to be set on the template. '),
          ),
        ),
        SourceEntity: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SourceAnalysis: v.intersect([
                  TemplateSourceAnalysisSchema,
                  v.pipe(
                    v.any(),
                    v.description('The source analysis, if it is based on an analysis.'),
                  ),
                ]),
                SourceTemplate: v.intersect([
                  TemplateSourceTemplateSchema,
                  v.pipe(
                    v.any(),
                    v.description('The source template, if it is based on an template.'),
                  ),
                ]),
              }),
            ),
            v.description('The source entity of the template.'),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(200)),
            v.description(
              'Contains a map of the key-value pairs for the resource tag or tags assigned to the resource.',
            ),
          ),
        ),
        VersionDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
            v.description(
              'A description of the current template version being created. This API operation creates the first version of the template. Every time <code>UpdateTemplate</code> is called, a new version is created. Each version of the template maintains a description of the version in the <code>VersionDescription</code> field.',
            ),
          ),
        ),
        Definition: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DataSetConfigurations: v.intersect([
                  DataSetConfigurationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An array of dataset configurations. These configurations define the required columns for each dataset used within a template.',
                    ),
                  ),
                ]),
                Sheets: v.intersect([
                  SheetDefinitionListSchema,
                  v.pipe(v.any(), v.description('An array of sheet definitions for a template.')),
                ]),
                CalculatedFields: v.intersect([
                  CalculatedFieldsSchema,
                  v.pipe(
                    v.any(),
                    v.description('An array of calculated field definitions for the template.'),
                  ),
                ]),
                ParameterDeclarations: v.intersect([
                  ParameterDeclarationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>An array of parameter declarations for a template.</p> <p> <i>Parameters</i> are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>. </p>',
                    ),
                  ),
                ]),
                FilterGroups: v.intersect([
                  FilterGroupListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Filter definitions for a template.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/filtering-visual-data.html">Filtering Data</a> in the <i>Amazon QuickSight User Guide</i>. </p>',
                    ),
                  ),
                ]),
                ColumnConfigurations: v.intersect([
                  ColumnConfigurationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      " An array of template-level column configurations. Column configurations are used to set default formatting for a column that's used throughout a template. ",
                    ),
                  ),
                ]),
                AnalysisDefaults: AnalysisDefaultsSchema,
              }),
            ),
            v.description('The detailed definition of a template.'),
          ),
        ),
      }),
    )
    .output(CreateTemplateResponseSchema),
  putAccountsAwsAccountIdTemplatesTemplateId: oc
    .route({
      method: 'PUT',
      path: '/accounts/{AwsAccountId}/templates/{TemplateId}',
      description:
        'Updates a template from an existing Amazon QuickSight analysis or another template.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        TemplateId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
        SourceEntity: v.optional(
          v.pipe(
            v.partial(
              v.object({
                SourceAnalysis: v.intersect([
                  TemplateSourceAnalysisSchema,
                  v.pipe(
                    v.any(),
                    v.description('The source analysis, if it is based on an analysis.'),
                  ),
                ]),
                SourceTemplate: v.intersect([
                  TemplateSourceTemplateSchema,
                  v.pipe(
                    v.any(),
                    v.description('The source template, if it is based on an template.'),
                  ),
                ]),
              }),
            ),
            v.description('The source entity of the template.'),
          ),
        ),
        VersionDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
            v.description(
              'A description of the current template version that is being updated. Every time you call <code>UpdateTemplate</code>, you create a new version of the template. Each version of the template maintains a description of the version in the <code>VersionDescription</code> field.',
            ),
          ),
        ),
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
            v.description('The name for the template.'),
          ),
        ),
        Definition: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DataSetConfigurations: v.intersect([
                  DataSetConfigurationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An array of dataset configurations. These configurations define the required columns for each dataset used within a template.',
                    ),
                  ),
                ]),
                Sheets: v.intersect([
                  SheetDefinitionListSchema,
                  v.pipe(v.any(), v.description('An array of sheet definitions for a template.')),
                ]),
                CalculatedFields: v.intersect([
                  CalculatedFieldsSchema,
                  v.pipe(
                    v.any(),
                    v.description('An array of calculated field definitions for the template.'),
                  ),
                ]),
                ParameterDeclarations: v.intersect([
                  ParameterDeclarationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>An array of parameter declarations for a template.</p> <p> <i>Parameters</i> are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>. </p>',
                    ),
                  ),
                ]),
                FilterGroups: v.intersect([
                  FilterGroupListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Filter definitions for a template.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/filtering-visual-data.html">Filtering Data</a> in the <i>Amazon QuickSight User Guide</i>. </p>',
                    ),
                  ),
                ]),
                ColumnConfigurations: v.intersect([
                  ColumnConfigurationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      " An array of template-level column configurations. Column configurations are used to set default formatting for a column that's used throughout a template. ",
                    ),
                  ),
                ]),
                AnalysisDefaults: AnalysisDefaultsSchema,
              }),
            ),
            v.description('The detailed definition of a template.'),
          ),
        ),
      }),
    )
    .output(UpdateTemplateResponseSchema),
  deleteAccountsAwsAccountIdTemplatesTemplateId: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{AwsAccountId}/templates/{TemplateId}',
      description: 'Deletes a template.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        TemplateId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
        'version-number': v.optional(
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
      }),
    )
    .output(DeleteTemplateResponseSchema),
  getAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasName: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/templates/{TemplateId}/aliases/{AliasName}',
      description: 'Describes the template alias for a template.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        TemplateId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
        AliasName: v.pipe(
          v.string(),
          v.regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
      }),
    )
    .output(DescribeTemplateAliasResponseSchema),
  postAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasName: oc
    .route({
      method: 'POST',
      path: '/accounts/{AwsAccountId}/templates/{TemplateId}/aliases/{AliasName}',
      description: 'Creates a template alias for a template.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        TemplateId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
        AliasName: v.pipe(
          v.string(),
          v.regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        TemplateVersionNumber: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('The version number of the template.'),
        ),
      }),
    )
    .output(CreateTemplateAliasResponseSchema),
  putAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasName: oc
    .route({
      method: 'PUT',
      path: '/accounts/{AwsAccountId}/templates/{TemplateId}/aliases/{AliasName}',
      description: 'Updates the template alias of a template.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        TemplateId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
        AliasName: v.pipe(
          v.string(),
          v.regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        TemplateVersionNumber: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('The version number of the template.'),
        ),
      }),
    )
    .output(UpdateTemplateAliasResponseSchema),
  deleteAccountsAwsAccountIdTemplatesTemplateIdAliasesAliasName: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{AwsAccountId}/templates/{TemplateId}/aliases/{AliasName}',
      description:
        'Deletes the item that the specified template alias points to. If you provide a specific alias, you delete the version of the template that the alias points to.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        TemplateId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
        AliasName: v.pipe(
          v.string(),
          v.regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
      }),
    )
    .output(DeleteTemplateAliasResponseSchema),
  getAccountsAwsAccountIdThemesThemeId: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/themes/{ThemeId}',
      description: 'Describes a theme.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^(aws|[0-9]{12})$/)),
        ThemeId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(512)),
        'version-number': v.optional(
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
        'alias-name': v.optional(
          v.pipe(
            v.string(),
            v.regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
        ),
      }),
    )
    .output(DescribeThemeResponseSchema),
  postAccountsAwsAccountIdThemesThemeId: oc
    .route({
      method: 'POST',
      path: '/accounts/{AwsAccountId}/themes/{ThemeId}',
      description:
        '<p>Creates a theme.</p> <p>A <i>theme</i> is set of configuration options for color and layout. Themes apply to analyses and dashboards. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/themes-in-quicksight.html">Using Themes in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        ThemeId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(512)),
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description('A display name for the theme.'),
        ),
        BaseThemeId: v.pipe(
          v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(512)),
          v.description(
            'The ID of the theme that a custom theme will inherit from. All themes inherit from one of the starting themes defined by Amazon QuickSight. For a list of the starting themes, use <code>ListThemes</code> or choose <b>Themes</b> from within an analysis. ',
          ),
        ),
        VersionDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
            v.description(
              "A description of the first version of the theme that you're creating. Every time <code>UpdateTheme</code> is called, a new version is created. Each version of the theme has a description of the version in the <code>VersionDescription</code> field.",
            ),
          ),
        ),
        Configuration: v.pipe(
          v.partial(
            v.object({
              DataColorPalette: v.intersect([
                DataColorPaletteSchema,
                v.pipe(v.any(), v.description('Color properties that apply to chart data colors.')),
              ]),
              UIColorPalette: v.intersect([
                UIColorPaletteSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Color properties that apply to the UI and to charts, excluding the colors that apply to data. ',
                  ),
                ),
              ]),
              Sheet: v.intersect([
                SheetStyleSchema,
                v.pipe(v.any(), v.description('Display options related to sheets.')),
              ]),
              Typography: TypographySchema,
            }),
          ),
          v.description(
            'The theme configuration. This configuration contains all of the display properties for a theme.',
          ),
        ),
        Permissions: v.optional(
          v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.minLength(1), v.maxLength(64)),
            v.description('A valid grouping of resource permissions to apply to the new theme. '),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(200)),
            v.description(
              'A map of the key-value pairs for the resource tag or tags that you want to add to the resource.',
            ),
          ),
        ),
      }),
    )
    .output(CreateThemeResponseSchema),
  putAccountsAwsAccountIdThemesThemeId: oc
    .route({
      method: 'PUT',
      path: '/accounts/{AwsAccountId}/themes/{ThemeId}',
      description: 'Updates a theme.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        ThemeId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(512)),
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
            v.description('The name for the theme.'),
          ),
        ),
        BaseThemeId: v.pipe(
          v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(512)),
          v.description(
            'The theme ID, defined by Amazon QuickSight, that a custom theme inherits from. All themes initially inherit from a default Amazon QuickSight theme.',
          ),
        ),
        VersionDescription: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
            v.description(
              "A description of the theme version that you're updating Every time that you call <code>UpdateTheme</code>, you create a new version of the theme. Each version of the theme maintains a description of the version in <code>VersionDescription</code>.",
            ),
          ),
        ),
        Configuration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DataColorPalette: v.intersect([
                  DataColorPaletteSchema,
                  v.pipe(
                    v.any(),
                    v.description('Color properties that apply to chart data colors.'),
                  ),
                ]),
                UIColorPalette: v.intersect([
                  UIColorPaletteSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Color properties that apply to the UI and to charts, excluding the colors that apply to data. ',
                    ),
                  ),
                ]),
                Sheet: v.intersect([
                  SheetStyleSchema,
                  v.pipe(v.any(), v.description('Display options related to sheets.')),
                ]),
                Typography: TypographySchema,
              }),
            ),
            v.description(
              'The theme configuration. This configuration contains all of the display properties for a theme.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateThemeResponseSchema),
  deleteAccountsAwsAccountIdThemesThemeId: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{AwsAccountId}/themes/{ThemeId}',
      description: 'Deletes a theme.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        ThemeId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(512)),
        'version-number': v.optional(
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
      }),
    )
    .output(DeleteThemeResponseSchema),
  getAccountsAwsAccountIdThemesThemeIdAliasesAliasName: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/themes/{ThemeId}/aliases/{AliasName}',
      description: 'Describes the alias for a theme.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        ThemeId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(512)),
        AliasName: v.pipe(
          v.string(),
          v.regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
      }),
    )
    .output(DescribeThemeAliasResponseSchema),
  postAccountsAwsAccountIdThemesThemeIdAliasesAliasName: oc
    .route({
      method: 'POST',
      path: '/accounts/{AwsAccountId}/themes/{ThemeId}/aliases/{AliasName}',
      description: 'Creates a theme alias for a theme.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        ThemeId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(512)),
        AliasName: v.pipe(
          v.string(),
          v.regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        ThemeVersionNumber: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('The version number of the theme.'),
        ),
      }),
    )
    .output(CreateThemeAliasResponseSchema),
  putAccountsAwsAccountIdThemesThemeIdAliasesAliasName: oc
    .route({
      method: 'PUT',
      path: '/accounts/{AwsAccountId}/themes/{ThemeId}/aliases/{AliasName}',
      description: 'Updates an alias of a theme.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        ThemeId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(512)),
        AliasName: v.pipe(
          v.string(),
          v.regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        ThemeVersionNumber: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('The version number of the theme that the alias should reference.'),
        ),
      }),
    )
    .output(UpdateThemeAliasResponseSchema),
  deleteAccountsAwsAccountIdThemesThemeIdAliasesAliasName: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{AwsAccountId}/themes/{ThemeId}/aliases/{AliasName}',
      description:
        'Deletes the version of the theme that the specified theme alias points to. If you provide a specific alias, you delete the version of the theme that the alias points to.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        ThemeId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(512)),
        AliasName: v.pipe(
          v.string(),
          v.regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
      }),
    )
    .output(DeleteThemeAliasResponseSchema),
  getAccountsAwsAccountIdDataSetsDataSetId: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/data-sets/{DataSetId}',
      description:
        "Describes a dataset. This operation doesn't support datasets that include uploaded files as a source.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSetId: v.string(),
      }),
    )
    .output(DescribeDataSetResponseSchema),
  putAccountsAwsAccountIdDataSetsDataSetId: oc
    .route({
      method: 'PUT',
      path: '/accounts/{AwsAccountId}/data-sets/{DataSetId}',
      description:
        "Updates a dataset. This operation doesn't support datasets that include uploaded files as a source. Partial updates are not supported by this operation.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSetId: v.string(),
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('The display name for the dataset.'),
        ),
        PhysicalTableMap: v.pipe(
          v.record(v.string(), PhysicalTableSchema),
          v.description(
            'Declares the physical tables that are available in the underlying data sources.',
          ),
        ),
        LogicalTableMap: v.optional(
          v.pipe(
            v.record(v.string(), LogicalTableSchema),
            v.description(
              'Configures the combination and transformation of the data from the physical tables.',
            ),
          ),
        ),
        ImportMode: v.pipe(
          v.picklist(['SPICE', 'DIRECT_QUERY']),
          v.description('Indicates whether you want to import the data into SPICE.'),
        ),
        ColumnGroups: v.optional(
          v.pipe(
            v.pipe(v.array(ColumnGroupSchema), v.minLength(1), v.maxLength(8)),
            v.description(
              'Groupings of columns that work together in certain Amazon QuickSight features. Currently, only geospatial hierarchy is supported.',
            ),
          ),
        ),
        FieldFolders: v.optional(
          v.pipe(
            v.record(v.string(), FieldFolderSchema),
            v.description(
              'The folder that contains fields and nested subfolders for your dataset.',
            ),
          ),
        ),
        RowLevelPermissionDataSet: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Namespace: v.intersect([
                  NamespaceSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The namespace associated with the dataset that contains permissions for RLS.',
                    ),
                  ),
                ]),
                Arn: v.intersect([
                  ArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name (ARN) of the dataset that contains permissions for RLS.',
                    ),
                  ),
                ]),
                PermissionPolicy: v.intersect([
                  RowLevelPermissionPolicySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The type of permissions to use when interpreting the permissions for RLS. <code>DENY_ACCESS</code> is included for backward compatibility only.',
                    ),
                  ),
                ]),
                FormatVersion: v.intersect([
                  RowLevelPermissionFormatVersionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The user or group rules associated with the dataset that contains permissions for RLS.</p> <p>By default, <code>FormatVersion</code> is <code>VERSION_1</code>. When <code>FormatVersion</code> is <code>VERSION_1</code>, <code>UserName</code> and <code>GroupName</code> are required. When <code>FormatVersion</code> is <code>VERSION_2</code>, <code>UserARN</code> and <code>GroupARN</code> are required, and <code>Namespace</code> must not exist.</p>',
                    ),
                  ),
                ]),
                Status: v.intersect([
                  StatusSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The status of the row-level security permission dataset. If enabled, the status is <code>ENABLED</code>. If disabled, the status is <code>DISABLED</code>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>Information about a dataset that contains permissions for row-level security (RLS). The permissions dataset maps fields to users or groups. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/restrict-access-to-a-data-set-using-row-level-security.html">Using Row-Level Security (RLS) to Restrict Access to a Dataset</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>The option to deny permissions by setting <code>PermissionPolicy</code> to <code>DENY_ACCESS</code> is not supported for new RLS datasets.</p>',
            ),
          ),
        ),
        RowLevelPermissionTagConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Status: v.intersect([
                  StatusSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The status of row-level security tags. If enabled, the status is <code>ENABLED</code>. If disabled, the status is <code>DISABLED</code>.',
                    ),
                  ),
                ]),
                TagRules: v.intersect([
                  RowLevelPermissionTagRuleListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A set of rules associated with row-level security, such as the tag names and columns that they are assigned to.',
                    ),
                  ),
                ]),
                TagRuleConfigurations: v.intersect([
                  RowLevelPermissionTagRuleConfigurationListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A list of tag configuration rules to apply to a dataset. All tag configurations have the OR condition. Tags within each tile will be joined (AND). At least one rule in this structure must have all tag values assigned to it to apply Row-level security (RLS) to the dataset.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The configuration of tags on a dataset to set row-level security. '),
          ),
        ),
        ColumnLevelPermissionRules: v.optional(
          v.pipe(
            v.pipe(v.array(ColumnLevelPermissionRuleSchema), v.minLength(1)),
            v.description(
              'A set of one or more definitions of a <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_ColumnLevelPermissionRule.html">ColumnLevelPermissionRule</a> </code>.',
            ),
          ),
        ),
        DataSetUsageConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DisableUseAsDirectQuerySource: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An option that controls whether a child dataset of a direct query can use this dataset as a source.',
                    ),
                  ),
                ]),
                DisableUseAsImportedSource: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "An option that controls whether a child dataset that's stored in QuickSight can use this dataset as a source.",
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The usage configuration to apply to child datasets that reference this dataset as a source.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateDataSetResponseSchema),
  deleteAccountsAwsAccountIdDataSetsDataSetId: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{AwsAccountId}/data-sets/{DataSetId}',
      description: 'Deletes a dataset.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSetId: v.string(),
      }),
    )
    .output(DeleteDataSetResponseSchema),
  getAccountsAwsAccountIdDataSetsDataSetIdRefreshProperties: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/data-sets/{DataSetId}/refresh-properties',
      description: 'Describes the refresh properties of a dataset.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSetId: v.string(),
      }),
    )
    .output(DescribeDataSetRefreshPropertiesResponseSchema),
  putAccountsAwsAccountIdDataSetsDataSetIdRefreshProperties: oc
    .route({
      method: 'PUT',
      path: '/accounts/{AwsAccountId}/data-sets/{DataSetId}/refresh-properties',
      description: 'Creates or updates the dataset refresh properties for the dataset.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSetId: v.string(),
        DataSetRefreshProperties: v.pipe(
          v.partial(
            v.object({
              RefreshConfiguration: v.intersect([
                RefreshConfigurationSchema,
                v.pipe(v.any(), v.description('The refresh configuration for a dataset.')),
              ]),
            }),
          ),
          v.description('The refresh properties of a dataset.'),
        ),
      }),
    )
    .output(PutDataSetRefreshPropertiesResponseSchema),
  deleteAccountsAwsAccountIdDataSetsDataSetIdRefreshProperties: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{AwsAccountId}/data-sets/{DataSetId}/refresh-properties',
      description: 'Deletes the dataset refresh properties of the dataset.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSetId: v.string(),
      }),
    )
    .output(DeleteDataSetRefreshPropertiesResponseSchema),
  getAccountsAwsAccountIdDataSourcesDataSourceId: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/data-sources/{DataSourceId}',
      description: 'Describes a data source.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSourceId: v.string(),
      }),
    )
    .output(DescribeDataSourceResponseSchema),
  putAccountsAwsAccountIdDataSourcesDataSourceId: oc
    .route({
      method: 'PUT',
      path: '/accounts/{AwsAccountId}/data-sources/{DataSourceId}',
      description: 'Updates a data source.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSourceId: v.string(),
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('A display name for the data source.'),
        ),
        DataSourceParameters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AmazonElasticsearchParameters: v.intersect([
                  AmazonElasticsearchParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for OpenSearch.')),
                ]),
                AthenaParameters: v.intersect([
                  AthenaParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Amazon Athena.')),
                ]),
                AuroraParameters: v.intersect([
                  AuroraParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Amazon Aurora MySQL.')),
                ]),
                AuroraPostgreSqlParameters: v.intersect([
                  AuroraPostgreSqlParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Amazon Aurora.')),
                ]),
                AwsIotAnalyticsParameters: v.intersect([
                  AwsIotAnalyticsParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for IoT Analytics.')),
                ]),
                JiraParameters: v.intersect([
                  JiraParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Jira.')),
                ]),
                MariaDbParameters: v.intersect([
                  MariaDbParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for MariaDB.')),
                ]),
                MySqlParameters: v.intersect([
                  MySqlParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for MySQL.')),
                ]),
                OracleParameters: v.intersect([
                  OracleParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Oracle.')),
                ]),
                PostgreSqlParameters: v.intersect([
                  PostgreSqlParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for PostgreSQL.')),
                ]),
                PrestoParameters: v.intersect([
                  PrestoParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Presto.')),
                ]),
                RdsParameters: v.intersect([
                  RdsParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Amazon RDS.')),
                ]),
                RedshiftParameters: v.intersect([
                  RedshiftParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Amazon Redshift.')),
                ]),
                S3Parameters: v.intersect([
                  S3ParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for S3.')),
                ]),
                ServiceNowParameters: v.intersect([
                  ServiceNowParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for ServiceNow.')),
                ]),
                SnowflakeParameters: v.intersect([
                  SnowflakeParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Snowflake.')),
                ]),
                SparkParameters: v.intersect([
                  SparkParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Spark.')),
                ]),
                SqlServerParameters: v.intersect([
                  SqlServerParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for SQL Server.')),
                ]),
                TeradataParameters: v.intersect([
                  TeradataParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Teradata.')),
                ]),
                TwitterParameters: v.intersect([
                  TwitterParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Twitter.')),
                ]),
                AmazonOpenSearchParameters: v.intersect([
                  AmazonOpenSearchParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for OpenSearch.')),
                ]),
                ExasolParameters: v.intersect([
                  ExasolParametersSchema,
                  v.pipe(v.any(), v.description('The parameters for Exasol.')),
                ]),
                DatabricksParameters: v.intersect([
                  DatabricksParametersSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The required parameters that are needed to connect to a Databricks data source.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The parameters that Amazon QuickSight uses to connect to your underlying data source. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
            ),
          ),
        ),
        Credentials: v.optional(
          v.pipe(
            v.partial(
              v.object({
                CredentialPair: v.intersect([
                  CredentialPairSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Credential pair. For more information, see <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_CredentialPair.html">CredentialPair</a> </code>.',
                    ),
                  ),
                ]),
                CopySourceArn: v.intersect([
                  CopySourceArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name (ARN) of a data source that has the credential pair that you want to use. When <code>CopySourceArn</code> is not null, the credential pair from the data source in the ARN is used as the credentials for the <code>DataSourceCredentials</code> structure.',
                    ),
                  ),
                ]),
                SecretArn: v.intersect([
                  SecretArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name (ARN) of the secret associated with the data source in Amazon Secrets Manager.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Data source credentials. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
            ),
          ),
        ),
        VpcConnectionProperties: v.optional(
          v.pipe(
            v.partial(
              v.object({
                VpcConnectionArn: v.intersect([
                  ArnSchema,
                  v.pipe(
                    v.any(),
                    v.description('The Amazon Resource Name (ARN) for the VPC connection.'),
                  ),
                ]),
              }),
            ),
            v.description('VPC connection properties.'),
          ),
        ),
        SslProperties: v.optional(
          v.pipe(
            v.partial(
              v.object({
                DisableSsl: v.intersect([
                  BooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description('A Boolean option to control whether SSL should be disabled.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your underlying data source.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateDataSourceResponseSchema),
  deleteAccountsAwsAccountIdDataSourcesDataSourceId: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{AwsAccountId}/data-sources/{DataSourceId}',
      description:
        'Deletes the data source permanently. This operation breaks all the datasets that reference the deleted data source.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSourceId: v.string(),
      }),
    )
    .output(DeleteDataSourceResponseSchema),
  getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupName: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/namespaces/{Namespace}/groups/{GroupName}',
      description:
        "Returns an Amazon QuickSight group's description and Amazon Resource Name (ARN). ",
      successDescription: 'Success',
    })
    .input(
      v.object({
        GroupName: v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1)),
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    )
    .output(DescribeGroupResponseSchema),
  putAccountsAwsAccountIdNamespacesNamespaceGroupsGroupName: oc
    .route({
      method: 'PUT',
      path: '/accounts/{AwsAccountId}/namespaces/{Namespace}/groups/{GroupName}',
      description: 'Changes a group description. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        GroupName: v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1)),
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
            v.description('The description for the group that you want to update.'),
          ),
        ),
      }),
    )
    .output(UpdateGroupResponseSchema),
  deleteAccountsAwsAccountIdNamespacesNamespaceGroupsGroupName: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{AwsAccountId}/namespaces/{Namespace}/groups/{GroupName}',
      description: 'Removes a user group from Amazon QuickSight. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        GroupName: v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1)),
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    )
    .output(DeleteGroupResponseSchema),
  deleteAccountsAwsAccountIdNamespaceNamespaceIamPolicyAssignmentsAssignmentName: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{AwsAccountId}/namespace/{Namespace}/iam-policy-assignments/{AssignmentName}',
      description: 'Deletes an existing IAM policy assignment.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        AssignmentName: v.pipe(
          v.string(),
          v.regex(/(?=^.{2,256}$)(?!.*\s)[0-9a-zA-Z-_.:=+@]*$/),
          v.minCodePoints(1),
        ),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    )
    .output(DeleteIAMPolicyAssignmentResponseSchema),
  getAccountsAwsAccountIdNamespacesNamespace: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/namespaces/{Namespace}',
      description: 'Describes the current namespace.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    )
    .output(DescribeNamespaceResponseSchema),
  deleteAccountsAwsAccountIdNamespacesNamespace: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{AwsAccountId}/namespaces/{Namespace}',
      description:
        'Deletes a namespace and the users and groups that are associated with the namespace. This is an asynchronous process. Assets including dashboards, analyses, datasets and data sources are not deleted. To delete these assets, you use the API operations for the relevant asset. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    )
    .output(DeleteNamespaceResponseSchema),
  getAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesScheduleId: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/data-sets/{DataSetId}/refresh-schedules/{ScheduleId}',
      description: 'Provides a summary of a refresh schedule.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSetId: v.string(),
        ScheduleId: v.string(),
      }),
    )
    .output(DescribeRefreshScheduleResponseSchema),
  deleteAccountsAwsAccountIdDataSetsDataSetIdRefreshSchedulesScheduleId: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{AwsAccountId}/data-sets/{DataSetId}/refresh-schedules/{ScheduleId}',
      description: 'Deletes a refresh schedule from a dataset.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DataSetId: v.string(),
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        ScheduleId: v.string(),
      }),
    )
    .output(DeleteRefreshScheduleResponseSchema),
  getAccountsAwsAccountIdNamespacesNamespaceUsersUserName: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/namespaces/{Namespace}/users/{UserName}',
      description: 'Returns information about a user, given the user name. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        UserName: v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1)),
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    )
    .output(DescribeUserResponseSchema),
  putAccountsAwsAccountIdNamespacesNamespaceUsersUserName: oc
    .route({
      method: 'PUT',
      path: '/accounts/{AwsAccountId}/namespaces/{Namespace}/users/{UserName}',
      description: 'Updates an Amazon QuickSight user.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        UserName: v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1)),
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
        Email: v.pipe(
          v.string(),
          v.description('The email address of the user that you want to update.'),
        ),
        Role: v.pipe(
          v.picklist(['ADMIN', 'AUTHOR', 'READER', 'RESTRICTED_AUTHOR', 'RESTRICTED_READER']),
          v.description(
            '<p>The Amazon QuickSight role of the user. The role can be one of the following default security cohorts:</p> <ul> <li> <p> <code>READER</code>: A user who has read-only access to dashboards.</p> </li> <li> <p> <code>AUTHOR</code>: A user who can create data sources, datasets, analyses, and dashboards.</p> </li> <li> <p> <code>ADMIN</code>: A user who is an author, who can also manage Amazon QuickSight settings.</p> </li> </ul> <p>The name of the Amazon QuickSight role is invisible to the user except for the console screens dealing with permissions.</p>',
          ),
        ),
        CustomPermissionsName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9+=,.@_-]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              "<p>(Enterprise edition only) The name of the custom permissions profile that you want to assign to this user. Customized permissions allows you to control a user's access by restricting access the following operations:</p> <ul> <li> <p>Create and update data sources</p> </li> <li> <p>Create and update datasets</p> </li> <li> <p>Create and update email reports</p> </li> <li> <p>Subscribe to email reports</p> </li> </ul> <p>A set of custom permissions includes any combination of these restrictions. Currently, you need to create the profile names for custom permission sets by using the Amazon QuickSight console. Then, you use the <code>RegisterUser</code> API operation to assign the named set of permissions to a Amazon QuickSight user. </p> <p>Amazon QuickSight custom permissions are applied through IAM policies. Therefore, they override the permissions typically granted by assigning Amazon QuickSight users to one of the default security cohorts in Amazon QuickSight (admin, author, reader).</p> <p>This feature is available only to Amazon QuickSight Enterprise edition subscriptions.</p>",
            ),
          ),
        ),
        UnapplyCustomPermissions: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "A flag that you use to indicate that you want to remove all custom permissions from this user. Using this parameter resets the user to the state it was in before a custom permissions profile was applied. This parameter defaults to NULL and it doesn't accept any other value.",
            ),
          ),
        ),
        ExternalLoginFederationProviderType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>The type of supported external login provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. The type of supported external login provider can be one of the following.</p> <ul> <li> <p> <code>COGNITO</code>: Amazon Cognito. The provider URL is cognito-identity.amazonaws.com. When choosing the <code>COGNITO</code> provider type, don’t use the "CustomFederationProviderUrl" parameter which is only needed when the external provider is custom.</p> </li> <li> <p> <code>CUSTOM_OIDC</code>: Custom OpenID Connect (OIDC) provider. When choosing <code>CUSTOM_OIDC</code> type, use the <code>CustomFederationProviderUrl</code> parameter to provide the custom OIDC provider URL.</p> </li> <li> <p> <code>NONE</code>: This clears all the previously saved external login information for a user. Use the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_DescribeUser.html">DescribeUser</a> </code> API operation to check the external login information.</p> </li> </ul>',
            ),
          ),
        ),
        CustomFederationProviderUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL of the custom OpenID Connect (OIDC) provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. This parameter should only be used when <code>ExternalLoginFederationProviderType</code> parameter is set to <code>CUSTOM_OIDC</code>.',
            ),
          ),
        ),
        ExternalLoginId: v.optional(
          v.pipe(
            v.string(),
            v.description('The identity ID for a user in the external login provider.'),
          ),
        ),
      }),
    )
    .output(UpdateUserResponseSchema),
  deleteAccountsAwsAccountIdNamespacesNamespaceUsersUserName: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{AwsAccountId}/namespaces/{Namespace}/users/{UserName}',
      description:
        "Deletes the Amazon QuickSight user that is associated with the identity of the IAM user or role that's making the call. The IAM user isn't deleted as a result of this call. ",
      successDescription: 'Success',
    })
    .input(
      v.object({
        UserName: v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1)),
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    )
    .output(DeleteUserResponseSchema),
  deleteAccountsAwsAccountIdNamespacesNamespaceUserPrincipalsPrincipalId: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{AwsAccountId}/namespaces/{Namespace}/user-principals/{PrincipalId}',
      description: 'Deletes a user identified by its principal ID. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        PrincipalId: v.string(),
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    )
    .output(DeleteUserByPrincipalIdResponseSchema),
  getAccountsAwsAccountIdSettings: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/settings',
      description:
        'Describes the settings that were used when your Amazon QuickSight subscription was first created in this Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(v.object({ AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)) }))
    .output(DescribeAccountSettingsResponseSchema),
  putAccountsAwsAccountIdSettings: oc
    .route({
      method: 'PUT',
      path: '/accounts/{AwsAccountId}/settings',
      description: 'Updates the Amazon QuickSight settings in your Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DefaultNamespace: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
          v.description(
            'The default namespace for this Amazon Web Services account. Currently, the default is <code>default</code>. IAM users that register for the first time with Amazon QuickSight provide an email address that becomes associated with the default namespace. ',
          ),
        ),
        NotificationEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The email address that you want Amazon QuickSight to send notifications to regarding your Amazon Web Services account or Amazon QuickSight subscription.',
            ),
          ),
        ),
        TerminationProtectionEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "A boolean value that determines whether or not an Amazon QuickSight account can be deleted. A <code>True</code> value doesn't allow the account to be deleted and results in an error message if a user tries to make a <code>DeleteAccountSubscription</code> request. A <code>False</code> value will allow the account to be deleted.",
            ),
          ),
        ),
      }),
    )
    .output(UpdateAccountSettingsResponseSchema),
  getAccountsAwsAccountIdAnalysesAnalysisIdDefinition: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/analyses/{AnalysisId}/definition',
      description:
        '<p>Provides a detailed description of the definition of an analysis.</p> <note> <p>If you do not need to know details about the content of an Analysis, for instance if you are trying to check the status of a recently created or updated Analysis, use the <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_DescribeAnalysis.html"> <code>DescribeAnalysis</code> </a> instead. </p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        AnalysisId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      }),
    )
    .output(DescribeAnalysisDefinitionResponseSchema),
  getAccountsAwsAccountIdAnalysesAnalysisIdPermissions: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/analyses/{AnalysisId}/permissions',
      description: 'Provides the read and write permissions for an analysis.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        AnalysisId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      }),
    )
    .output(DescribeAnalysisPermissionsResponseSchema),
  putAccountsAwsAccountIdAnalysesAnalysisIdPermissions: oc
    .route({
      method: 'PUT',
      path: '/accounts/{AwsAccountId}/analyses/{AnalysisId}/permissions',
      description: 'Updates the read and write permissions for an analysis.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        AnalysisId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
        GrantPermissions: v.optional(
          v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.maxLength(100)),
            v.description(
              'A structure that describes the permissions to add and the principal to add them to.',
            ),
          ),
        ),
        RevokePermissions: v.optional(
          v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.maxLength(100)),
            v.description(
              'A structure that describes the permissions to remove and the principal to remove them from.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateAnalysisPermissionsResponseSchema),
  getAccountsAwsAccountIdDashboardsDashboardIdDefinition: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/dashboards/{DashboardId}/definition',
      description:
        '<p>Provides a detailed description of the definition of a dashboard.</p> <note> <p>If you do not need to know details about the content of a dashboard, for instance if you are trying to check the status of a recently created or updated dashboard, use the <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_DescribeDashboard.html"> <code>DescribeDashboard</code> </a> instead. </p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DashboardId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
        'version-number': v.optional(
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
        'alias-name': v.optional(
          v.pipe(
            v.string(),
            v.regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
        ),
      }),
    )
    .output(DescribeDashboardDefinitionResponseSchema),
  getAccountsAwsAccountIdDashboardsDashboardIdPermissions: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/dashboards/{DashboardId}/permissions',
      description: 'Describes read and write permissions for a dashboard.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DashboardId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      }),
    )
    .output(DescribeDashboardPermissionsResponseSchema),
  putAccountsAwsAccountIdDashboardsDashboardIdPermissions: oc
    .route({
      method: 'PUT',
      path: '/accounts/{AwsAccountId}/dashboards/{DashboardId}/permissions',
      description: 'Updates read and write permissions on a dashboard.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DashboardId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
        GrantPermissions: v.optional(
          v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.maxLength(100)),
            v.description('The permissions that you want to grant on this resource.'),
          ),
        ),
        RevokePermissions: v.optional(
          v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.maxLength(100)),
            v.description('The permissions that you want to revoke from this resource.'),
          ),
        ),
        GrantLinkPermissions: v.optional(
          v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.maxLength(2)),
            v.description('Grants link permissions to all users in a defined namespace.'),
          ),
        ),
        RevokeLinkPermissions: v.optional(
          v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.maxLength(2)),
            v.description('Revokes link permissions from all users in a defined namespace.'),
          ),
        ),
      }),
    )
    .output(UpdateDashboardPermissionsResponseSchema),
  getAccountsAwsAccountIdDataSetsDataSetIdPermissions: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/data-sets/{DataSetId}/permissions',
      description:
        '<p>Describes the permissions on a dataset.</p> <p>The permissions resource is <code>arn:aws:quicksight:region:aws-account-id:dataset/data-set-id</code>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSetId: v.string(),
      }),
    )
    .output(DescribeDataSetPermissionsResponseSchema),
  postAccountsAwsAccountIdDataSetsDataSetIdPermissions: oc
    .route({
      method: 'POST',
      path: '/accounts/{AwsAccountId}/data-sets/{DataSetId}/permissions',
      description:
        '<p>Updates the permissions on a dataset.</p> <p>The permissions resource is <code>arn:aws:quicksight:region:aws-account-id:dataset/data-set-id</code>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSetId: v.string(),
        GrantPermissions: v.optional(
          v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.minLength(1), v.maxLength(64)),
            v.description('The resource permissions that you want to grant to the dataset.'),
          ),
        ),
        RevokePermissions: v.optional(
          v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.minLength(1), v.maxLength(64)),
            v.description('The resource permissions that you want to revoke from the dataset.'),
          ),
        ),
      }),
    )
    .output(UpdateDataSetPermissionsResponseSchema),
  getAccountsAwsAccountIdDataSourcesDataSourceIdPermissions: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/data-sources/{DataSourceId}/permissions',
      description: 'Describes the resource permissions for a data source.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSourceId: v.string(),
      }),
    )
    .output(DescribeDataSourcePermissionsResponseSchema),
  postAccountsAwsAccountIdDataSourcesDataSourceIdPermissions: oc
    .route({
      method: 'POST',
      path: '/accounts/{AwsAccountId}/data-sources/{DataSourceId}/permissions',
      description: 'Updates the permissions to a data source.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DataSourceId: v.string(),
        GrantPermissions: v.optional(
          v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.minLength(1), v.maxLength(64)),
            v.description(
              'A list of resource permissions that you want to grant on the data source.',
            ),
          ),
        ),
        RevokePermissions: v.optional(
          v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.minLength(1), v.maxLength(64)),
            v.description(
              'A list of resource permissions that you want to revoke on the data source.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateDataSourcePermissionsResponseSchema),
  getAccountsAwsAccountIdFoldersFolderIdPermissions: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/folders/{FolderId}/permissions',
      description: 'Describes permissions for a folder.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        FolderId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(2048)),
      }),
    )
    .output(DescribeFolderPermissionsResponseSchema),
  putAccountsAwsAccountIdFoldersFolderIdPermissions: oc
    .route({
      method: 'PUT',
      path: '/accounts/{AwsAccountId}/folders/{FolderId}/permissions',
      description: 'Updates permissions of a folder.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        FolderId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(2048)),
        GrantPermissions: v.optional(
          v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.minLength(1), v.maxLength(64)),
            v.description('The permissions that you want to grant on a resource.'),
          ),
        ),
        RevokePermissions: v.optional(
          v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.minLength(1), v.maxLength(64)),
            v.description('The permissions that you want to revoke from a resource.'),
          ),
        ),
      }),
    )
    .output(UpdateFolderPermissionsResponseSchema),
  getAccountsAwsAccountIdFoldersFolderIdResolvedPermissions: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/folders/{FolderId}/resolved-permissions',
      description:
        'Describes the folder resolved permissions. Permissions consists of both folder direct permissions and the inherited permissions from the ancestor folders.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        FolderId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(2048)),
      }),
    )
    .output(DescribeFolderResolvedPermissionsResponseSchema),
  getAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsAssignmentName: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/namespaces/{Namespace}/iam-policy-assignments/{AssignmentName}',
      description:
        'Describes an existing IAM policy assignment, as specified by the assignment name.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        AssignmentName: v.pipe(
          v.string(),
          v.regex(/(?=^.{2,256}$)(?!.*\s)[0-9a-zA-Z-_.:=+@]*$/),
          v.minCodePoints(1),
        ),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
      }),
    )
    .output(DescribeIAMPolicyAssignmentResponseSchema),
  putAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignmentsAssignmentName: oc
    .route({
      method: 'PUT',
      path: '/accounts/{AwsAccountId}/namespaces/{Namespace}/iam-policy-assignments/{AssignmentName}',
      description:
        'Updates an existing IAM policy assignment. This operation updates only the optional parameter or parameters that are specified in the request. This overwrites all of the users included in <code>Identities</code>. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        AssignmentName: v.pipe(
          v.string(),
          v.regex(/(?=^.{2,256}$)(?!.*\s)[0-9a-zA-Z-_.:=+@]*$/),
          v.minCodePoints(1),
        ),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
        AssignmentStatus: v.optional(
          v.pipe(
            v.picklist(['ENABLED', 'DRAFT', 'DISABLED']),
            v.description(
              "<p>The status of the assignment. Possible values are as follows:</p> <ul> <li> <p> <code>ENABLED</code> - Anything specified in this assignment is used when creating the data source.</p> </li> <li> <p> <code>DISABLED</code> - This assignment isn't used when creating the data source.</p> </li> <li> <p> <code>DRAFT</code> - This assignment is an unfinished draft and isn't used when creating the data source.</p> </li> </ul>",
            ),
          ),
        ),
        PolicyArn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ARN for the IAM policy to apply to the Amazon QuickSight users and groups specified in this assignment.',
            ),
          ),
        ),
        Identities: v.optional(
          v.pipe(
            v.record(v.string(), IdentityNameListSchema),
            v.description(
              'The Amazon QuickSight users, groups, or both that you want to assign the policy to.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateIAMPolicyAssignmentResponseSchema),
  getAccountsAwsAccountIdIpRestriction: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/ip-restriction',
      description: 'Provides a summary and status of IP rules.',
      successDescription: 'Success',
    })
    .input(v.object({ AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)) }))
    .output(DescribeIpRestrictionResponseSchema),
  postAccountsAwsAccountIdIpRestriction: oc
    .route({
      method: 'POST',
      path: '/accounts/{AwsAccountId}/ip-restriction',
      description:
        'Updates the content and status of IP rules. To use this operation, you need to provide the entire map of rules. You can use the <code>DescribeIpRestriction</code> operation to get the current rule map.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        IpRestrictionRuleMap: v.optional(
          v.pipe(
            v.record(v.string(), IpRestrictionRuleDescriptionSchema),
            v.description(
              'A map that describes the updated IP rules with CIDR ranges and descriptions.',
            ),
          ),
        ),
        Enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('A value that specifies whether IP rules are turned on.'),
          ),
        ),
      }),
    )
    .output(UpdateIpRestrictionResponseSchema),
  getAccountsAwsAccountIdTemplatesTemplateIdDefinition: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/templates/{TemplateId}/definition',
      description:
        '<p>Provides a detailed description of the definition of a template.</p> <note> <p>If you do not need to know details about the content of a template, for instance if you are trying to check the status of a recently created or updated template, use the <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_DescribeTemplate.html"> <code>DescribeTemplate</code> </a> instead. </p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        TemplateId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
        'version-number': v.optional(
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
        'alias-name': v.optional(
          v.pipe(
            v.string(),
            v.regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
        ),
      }),
    )
    .output(DescribeTemplateDefinitionResponseSchema),
  getAccountsAwsAccountIdTemplatesTemplateIdPermissions: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/templates/{TemplateId}/permissions',
      description: 'Describes read and write permissions on a template.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        TemplateId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      }),
    )
    .output(DescribeTemplatePermissionsResponseSchema),
  putAccountsAwsAccountIdTemplatesTemplateIdPermissions: oc
    .route({
      method: 'PUT',
      path: '/accounts/{AwsAccountId}/templates/{TemplateId}/permissions',
      description: 'Updates the resource permissions for a template.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        TemplateId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
        GrantPermissions: v.optional(
          v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.maxLength(100)),
            v.description('A list of resource permissions to be granted on the template. '),
          ),
        ),
        RevokePermissions: v.optional(
          v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.maxLength(100)),
            v.description('A list of resource permissions to be revoked from the template. '),
          ),
        ),
      }),
    )
    .output(UpdateTemplatePermissionsResponseSchema),
  getAccountsAwsAccountIdThemesThemeIdPermissions: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/themes/{ThemeId}/permissions',
      description: 'Describes the read and write permissions for a theme.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        ThemeId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(512)),
      }),
    )
    .output(DescribeThemePermissionsResponseSchema),
  putAccountsAwsAccountIdThemesThemeIdPermissions: oc
    .route({
      method: 'PUT',
      path: '/accounts/{AwsAccountId}/themes/{ThemeId}/permissions',
      description:
        '<p>Updates the resource permissions for a theme. Permissions apply to the action to grant or revoke permissions on, for example <code>"quicksight:DescribeTheme"</code>.</p> <p>Theme permissions apply in groupings. Valid groupings include the following for the three levels of permissions, which are user, owner, or no permissions: </p> <ul> <li> <p>User</p> <ul> <li> <p> <code>"quicksight:DescribeTheme"</code> </p> </li> <li> <p> <code>"quicksight:DescribeThemeAlias"</code> </p> </li> <li> <p> <code>"quicksight:ListThemeAliases"</code> </p> </li> <li> <p> <code>"quicksight:ListThemeVersions"</code> </p> </li> </ul> </li> <li> <p>Owner</p> <ul> <li> <p> <code>"quicksight:DescribeTheme"</code> </p> </li> <li> <p> <code>"quicksight:DescribeThemeAlias"</code> </p> </li> <li> <p> <code>"quicksight:ListThemeAliases"</code> </p> </li> <li> <p> <code>"quicksight:ListThemeVersions"</code> </p> </li> <li> <p> <code>"quicksight:DeleteTheme"</code> </p> </li> <li> <p> <code>"quicksight:UpdateTheme"</code> </p> </li> <li> <p> <code>"quicksight:CreateThemeAlias"</code> </p> </li> <li> <p> <code>"quicksight:DeleteThemeAlias"</code> </p> </li> <li> <p> <code>"quicksight:UpdateThemeAlias"</code> </p> </li> <li> <p> <code>"quicksight:UpdateThemePermissions"</code> </p> </li> <li> <p> <code>"quicksight:DescribeThemePermissions"</code> </p> </li> </ul> </li> <li> <p>To specify no permissions, omit the permissions list.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        ThemeId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(512)),
        GrantPermissions: v.optional(
          v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.maxLength(100)),
            v.description('A list of resource permissions to be granted for the theme.'),
          ),
        ),
        RevokePermissions: v.optional(
          v.pipe(
            v.pipe(v.array(ResourcePermissionSchema), v.maxLength(100)),
            v.description('A list of resource permissions to be revoked from the theme.'),
          ),
        ),
      }),
    )
    .output(UpdateThemePermissionsResponseSchema),
  postAccountsAwsAccountIdEmbedUrlAnonymousUser: oc
    .route({
      method: 'POST',
      path: '/accounts/{AwsAccountId}/embed-url/anonymous-user',
      description:
        '<p>Generates an embed URL that you can use to embed an Amazon QuickSight dashboard or visual in your website, without having to register any reader users. Before you use this action, make sure that you have configured the dashboards and permissions.</p> <p>The following rules apply to the generated URL:</p> <ul> <li> <p>It contains a temporary bearer token. It is valid for 5 minutes after it is generated. Once redeemed within this period, it cannot be re-used again.</p> </li> <li> <p>The URL validity period should not be confused with the actual session lifetime that can be customized using the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_GenerateEmbedUrlForAnonymousUser.html#QS-GenerateEmbedUrlForAnonymousUser-request-SessionLifetimeInMinutes">SessionLifetimeInMinutes</a> </code> parameter. The resulting user session is valid for 15 minutes (minimum) to 10 hours (maximum). The default session duration is 10 hours.</p> </li> <li> <p>You are charged only when the URL is used or there is interaction with Amazon QuickSight.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/embedded-analytics.html">Embedded Analytics</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>For more information about the high-level steps for embedding and for an interactive demo of the ways you can customize embedding, visit the <a href="https://docs.aws.amazon.com/quicksight/latest/user/quicksight-dev-portal.html">Amazon QuickSight Developer Portal</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        SessionLifetimeInMinutes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(15), v.maxValue(600)),
            v.description(
              'How many minutes the session is valid. The session lifetime must be in [15-600] minutes range.',
            ),
          ),
        ),
        Namespace: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
          v.description(
            'The Amazon QuickSight namespace that the anonymous user virtually belongs to. If you are not using an Amazon QuickSight custom namespace, set this to <code>default</code>.',
          ),
        ),
        SessionTags: v.optional(
          v.pipe(
            v.pipe(v.array(SessionTagSchema), v.minLength(1), v.maxLength(50)),
            v.description(
              '<p>The session tags used for row-level security. Before you use this parameter, make sure that you have configured the relevant datasets using the <code>DataSet$RowLevelPermissionTagConfiguration</code> parameter so that session tags can be used to provide row-level security.</p> <p>These are not the tags used for the Amazon Web Services resource tagging feature. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/quicksight-dev-rls-tags.html">Using Row-Level Security (RLS) with Tags</a>in the <i>Amazon QuickSight User Guide</i>.</p>',
            ),
          ),
        ),
        AuthorizedResourceArns: v.pipe(
          v.array(ArnSchema),
          v.description(
            'The Amazon Resource Names (ARNs) for the Amazon QuickSight resources that the user is authorized to access during the lifetime of the session. If you choose <code>Dashboard</code> embedding experience, pass the list of dashboard ARNs in the account that you want the user to be able to view. Currently, you can pass up to 25 dashboard ARNs in each API call.',
          ),
        ),
        ExperienceConfiguration: v.pipe(
          v.partial(
            v.object({
              Dashboard: v.intersect([
                AnonymousUserDashboardEmbeddingConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The type of embedding experience. In this case, Amazon QuickSight dashboards.',
                  ),
                ),
              ]),
              DashboardVisual: v.intersect([
                AnonymousUserDashboardVisualEmbeddingConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The type of embedding experience. In this case, Amazon QuickSight visuals.',
                  ),
                ),
              ]),
              QSearchBar: v.intersect([
                AnonymousUserQSearchBarEmbeddingConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Q search bar that you want to use for anonymous user embedding.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'The type of experience you want to embed. For anonymous users, you can embed Amazon QuickSight dashboards.',
          ),
        ),
        AllowedDomains: v.optional(
          v.pipe(
            v.array(StringSchema),
            v.description(
              '<p>The domains that you want to add to the allow list for access to the generated URL that is then embedded. This optional parameter overrides the static domains that are configured in the Manage QuickSight menu in the Amazon QuickSight console. Instead, it allows only the domains that you include in this parameter. You can list up to three domains or subdomains in each API call.</p> <p>To include all subdomains under a specific domain to the allow list, use <code>*</code>. For example, <code>https://*.sapp.amazon.com</code> includes all subdomains under <code>https://sapp.amazon.com</code>.</p>',
            ),
          ),
        ),
      }),
    )
    .output(GenerateEmbedUrlForAnonymousUserResponseSchema),
  postAccountsAwsAccountIdEmbedUrlRegisteredUser: oc
    .route({
      method: 'POST',
      path: '/accounts/{AwsAccountId}/embed-url/registered-user',
      description:
        '<p>Generates an embed URL that you can use to embed an Amazon QuickSight experience in your website. This action can be used for any type of user registered in an Amazon QuickSight account. Before you use this action, make sure that you have configured the relevant Amazon QuickSight resource and permissions.</p> <p>The following rules apply to the generated URL:</p> <ul> <li> <p>It contains a temporary bearer token. It is valid for 5 minutes after it is generated. Once redeemed within this period, it cannot be re-used again.</p> </li> <li> <p>The URL validity period should not be confused with the actual session lifetime that can be customized using the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_GenerateEmbedUrlForRegisteredUser.html#QS-GenerateEmbedUrlForRegisteredUser-request-SessionLifetimeInMinutes">SessionLifetimeInMinutes</a> </code> parameter.</p> <p>The resulting user session is valid for 15 minutes (minimum) to 10 hours (maximum). The default session duration is 10 hours.</p> </li> <li> <p>You are charged only when the URL is used or there is interaction with Amazon QuickSight.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/embedded-analytics.html">Embedded Analytics</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>For more information about the high-level steps for embedding and for an interactive demo of the ways you can customize embedding, visit the <a href="https://docs.aws.amazon.com/quicksight/latest/user/quicksight-dev-portal.html">Amazon QuickSight Developer Portal</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        SessionLifetimeInMinutes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(15), v.maxValue(600)),
            v.description(
              'How many minutes the session is valid. The session lifetime must be in [15-600] minutes range.',
            ),
          ),
        ),
        UserArn: v.pipe(
          v.string(),
          v.description('The Amazon Resource Name for the registered user.'),
        ),
        ExperienceConfiguration: v.pipe(
          v.partial(
            v.object({
              Dashboard: v.intersect([
                RegisteredUserDashboardEmbeddingConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The configuration details for providing a dashboard embedding experience.',
                  ),
                ),
              ]),
              QuickSightConsole: v.intersect([
                RegisteredUserQuickSightConsoleEmbeddingConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The configuration details for providing each Amazon QuickSight console embedding experience. This can be used along with custom permissions to restrict access to certain features. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/customizing-permissions-to-the-quicksight-console.html">Customizing Access to the Amazon QuickSight Console</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>Use <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_GenerateEmbedUrlForRegisteredUser.html">GenerateEmbedUrlForRegisteredUser</a> </code> where you want to provide an authoring portal that allows users to create data sources, datasets, analyses, and dashboards. The users who accesses an embedded Amazon QuickSight console needs to belong to the author or admin security cohort. If you want to restrict permissions to some of these features, add a custom permissions profile to the user with the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_UpdateUser.html">UpdateUser</a> </code> API operation. Use the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_RegisterUser.html">RegisterUser</a> </code> API operation to add a new user with a custom permission profile attached. For more information, see the following sections in the <i>Amazon QuickSight User Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/quicksight/latest/user/embedded-analytics-full-console-for-authenticated-users.html">Embedding the Full Functionality of the Amazon QuickSight Console for Authenticated Users</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/quicksight/latest/user/customizing-permissions-to-the-quicksight-console.html">Customizing Access to the Amazon QuickSight Console</a> </p> </li> </ul> <p>For more information about the high-level steps for embedding and for an interactive demo of the ways you can customize embedding, visit the <a href="https://docs.aws.amazon.com/quicksight/latest/user/quicksight-dev-portal.html">Amazon QuickSight Developer Portal</a>.</p>',
                  ),
                ),
              ]),
              QSearchBar: v.intersect([
                RegisteredUserQSearchBarEmbeddingConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>The configuration details for embedding the Q search bar.</p> <p>For more information about embedding the Q search bar, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/embedding-overview.html">Embedding Overview</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
                  ),
                ),
              ]),
              DashboardVisual: v.intersect([
                RegisteredUserDashboardVisualEmbeddingConfigurationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The type of embedding experience. In this case, Amazon QuickSight visuals.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            '<p>The type of experience you want to embed. For registered users, you can embed Amazon QuickSight dashboards or the Amazon QuickSight console.</p> <note> <p>Exactly one of the experience configurations is required. You can choose <code>Dashboard</code> or <code>QuickSightConsole</code>. You cannot choose more than one experience configuration.</p> </note>',
          ),
        ),
        AllowedDomains: v.optional(
          v.pipe(
            v.array(StringSchema),
            v.description(
              '<p>The domains that you want to add to the allow list for access to the generated URL that is then embedded. This optional parameter overrides the static domains that are configured in the Manage QuickSight menu in the Amazon QuickSight console. Instead, it allows only the domains that you include in this parameter. You can list up to three domains or subdomains in each API call.</p> <p>To include all subdomains under a specific domain to the allow list, use <code>*</code>. For example, <code>https://*.sapp.amazon.com</code> includes all subdomains under <code>https://sapp.amazon.com</code>.</p>',
            ),
          ),
        ),
      }),
    )
    .output(GenerateEmbedUrlForRegisteredUserResponseSchema),
  getAccountsAwsAccountIdDashboardsDashboardIdEmbedUrlCredsType: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/dashboards/{DashboardId}/embed-url#creds-type',
      description:
        '<p>Generates a temporary session URL and authorization code(bearer token) that you can use to embed an Amazon QuickSight read-only dashboard in your website or application. Before you use this command, make sure that you have configured the dashboards and permissions. </p> <p>Currently, you can use <code>GetDashboardEmbedURL</code> only from the server, not from the user\'s browser. The following rules apply to the generated URL:</p> <ul> <li> <p>They must be used together.</p> </li> <li> <p>They can be used one time only.</p> </li> <li> <p>They are valid for 5 minutes after you run this command.</p> </li> <li> <p>You are charged only when the URL is used or there is interaction with Amazon QuickSight.</p> </li> <li> <p>The resulting user session is valid for 15 minutes (default) up to 10 hours (maximum). You can use the optional <code>SessionLifetimeInMinutes</code> parameter to customize session duration.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/embedded-analytics-deprecated.html">Embedding Analytics Using GetDashboardEmbedUrl</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>For more information about the high-level steps for embedding and for an interactive demo of the ways you can customize embedding, visit the <a href="https://docs.aws.amazon.com/quicksight/latest/user/quicksight-dev-portal.html">Amazon QuickSight Developer Portal</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DashboardId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
        'creds-type': v.picklist(['IAM', 'QUICKSIGHT', 'ANONYMOUS']),
        'session-lifetime': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 15, maximum: 600 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(15),
            v.maxValue(600),
          ),
        ),
        'undo-redo-disabled': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'reset-disabled': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'state-persistence-enabled': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'user-arn': v.optional(v.string()),
        namespace: v.optional(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
        ),
        'additional-dashboard-ids': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(ShortRestrictiveResourceIdSchema),
            v.minLength(1),
            v.maxLength(20),
          ),
        ),
      }),
    )
    .output(GetDashboardEmbedUrlResponseSchema),
  getAccountsAwsAccountIdSessionEmbedUrl: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/session-embed-url',
      description:
        '<p>Generates a session URL and authorization code that you can use to embed the Amazon Amazon QuickSight console in your web server code. Use <code>GetSessionEmbedUrl</code> where you want to provide an authoring portal that allows users to create data sources, datasets, analyses, and dashboards. The users who access an embedded Amazon QuickSight console need belong to the author or admin security cohort. If you want to restrict permissions to some of these features, add a custom permissions profile to the user with the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_UpdateUser.html">UpdateUser</a> </code> API operation. Use <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_RegisterUser.html">RegisterUser</a> </code> API operation to add a new user with a custom permission profile attached. For more information, see the following sections in the <i>Amazon QuickSight User Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/quicksight/latest/user/embedded-analytics.html">Embedding Analytics</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/quicksight/latest/user/customizing-permissions-to-the-quicksight-console.html">Customizing Access to the Amazon QuickSight Console</a> </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        'entry-point': v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000))),
        'session-lifetime': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 15, maximum: 600 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(15),
            v.maxValue(600),
          ),
        ),
        'user-arn': v.optional(v.string()),
      }),
    )
    .output(GetSessionEmbedUrlResponseSchema),
  getAccountsAwsAccountIdAnalyses: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/analyses',
      description:
        'Lists Amazon QuickSight analyses that exist in the specified Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        'next-token': v.optional(v.string()),
        'max-results': v.optional(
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
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListAnalysesResponseSchema),
  getAccountsAwsAccountIdDashboardsDashboardIdVersions: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/dashboards/{DashboardId}/versions',
      description:
        'Lists all the versions of the dashboards in the Amazon QuickSight subscription.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DashboardId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
        'next-token': v.optional(v.string()),
        'max-results': v.optional(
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
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListDashboardVersionsResponseSchema),
  getAccountsAwsAccountIdDashboards: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/dashboards',
      description: 'Lists dashboards in an Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        'next-token': v.optional(v.string()),
        'max-results': v.optional(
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
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListDashboardsResponseSchema),
  getAccountsAwsAccountIdFoldersFolderIdMembers: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/folders/{FolderId}/members',
      description:
        'List all assets (<code>DASHBOARD</code>, <code>ANALYSIS</code>, and <code>DATASET</code>) in a folder. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        FolderId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(2048)),
        'next-token': v.optional(v.string()),
        'max-results': v.optional(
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
      }),
    )
    .output(ListFolderMembersResponseSchema),
  getAccountsAwsAccountIdFolders: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/folders',
      description: 'Lists all folders in an account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        'next-token': v.optional(v.string()),
        'max-results': v.optional(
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
      }),
    )
    .output(ListFoldersResponseSchema),
  getAccountsAwsAccountIdNamespacesNamespaceGroupsGroupNameMembers: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/namespaces/{Namespace}/groups/{GroupName}/members',
      description: 'Lists member users in a group.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        GroupName: v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1)),
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
        'next-token': v.optional(v.string()),
        'max-results': v.optional(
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
      }),
    )
    .output(ListGroupMembershipsResponseSchema),
  getAccountsAwsAccountIdNamespacesNamespaceIamPolicyAssignments: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/namespaces/{Namespace}/iam-policy-assignments',
      description: 'Lists IAM policy assignments in the current Amazon QuickSight account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
        'next-token': v.optional(v.string()),
        'max-results': v.optional(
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
        AssignmentStatus: v.optional(
          v.pipe(
            v.picklist(['ENABLED', 'DRAFT', 'DISABLED']),
            v.description('The status of the assignments.'),
          ),
        ),
      }),
    )
    .output(ListIAMPolicyAssignmentsResponseSchema),
  getAccountsAwsAccountIdNamespacesNamespaceUsersUserNameIamPolicyAssignments: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/namespaces/{Namespace}/users/{UserName}/iam-policy-assignments',
      description:
        'Lists all the IAM policy assignments, including the Amazon Resource Names (ARNs) for the IAM policies assigned to the specified user and group or groups that the user belongs to.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        UserName: v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
        'next-token': v.optional(v.string()),
        'max-results': v.optional(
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
      }),
    )
    .output(ListIAMPolicyAssignmentsForUserResponseSchema),
  getAccountsAwsAccountIdDataSetsDataSetIdIngestions: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/data-sets/{DataSetId}/ingestions',
      description: 'Lists the history of SPICE ingestions for a dataset.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DataSetId: v.string(),
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        'next-token': v.optional(v.string()),
        'max-results': v.optional(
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
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListIngestionsResponseSchema),
  getAccountsAwsAccountIdNamespaces: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/namespaces',
      description:
        "Lists the namespaces for the specified Amazon Web Services account. This operation doesn't list deleted namespaces.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        'next-token': v.optional(v.string()),
        'max-results': v.optional(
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
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListNamespacesResponseSchema),
  getResourcesResourceArnTags: oc
    .route({
      method: 'GET',
      path: '/resources/{ResourceArn}/tags',
      description: 'Lists the tags assigned to a resource.',
      successDescription: 'Success',
    })
    .input(v.object({ ResourceArn: v.string() }))
    .output(ListTagsForResourceResponseSchema),
  postResourcesResourceArnTags: oc
    .route({
      method: 'POST',
      path: '/resources/{ResourceArn}/tags',
      description:
        "<p>Assigns one or more tags (key-value pairs) to the specified Amazon QuickSight resource. </p> <p>Tags can help you organize and categorize your resources. You can also use them to scope user permissions, by granting a user permission to access or change only resources with certain tag values. You can use the <code>TagResource</code> operation with a resource that already has tags. If you specify a new tag key for the resource, this tag is appended to the list of tags associated with the resource. If you specify a tag key that is already associated with the resource, the new tag value that you specify replaces the previous value for that tag.</p> <p>You can associate as many as 50 tags with a resource. Amazon QuickSight supports tagging on data set, data source, dashboard, and template. </p> <p>Tagging for Amazon QuickSight works in a similar way to tagging for other Amazon Web Services services, except for the following:</p> <ul> <li> <p>You can't use tags to track costs for Amazon QuickSight. This isn't possible because you can't tag the resources that Amazon QuickSight costs are based on, for example Amazon QuickSight storage capacity (SPICE), number of users, type of users, and usage metrics.</p> </li> <li> <p>Amazon QuickSight doesn't currently support the tag editor for Resource Groups.</p> </li> </ul>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceArn: v.string(),
        Tags: v.pipe(
          v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(200)),
          v.description(
            'Contains a map of the key-value pairs for the resource tag or tags assigned to the resource.',
          ),
        ),
      }),
    )
    .output(TagResourceResponseSchema),
  getAccountsAwsAccountIdTemplatesTemplateIdAliases: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/templates/{TemplateId}/aliases',
      description: 'Lists all the aliases of a template.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        TemplateId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
        'next-token': v.optional(v.string()),
        'max-result': v.optional(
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
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListTemplateAliasesResponseSchema),
  getAccountsAwsAccountIdTemplatesTemplateIdVersions: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/templates/{TemplateId}/versions',
      description:
        'Lists all the versions of the templates in the current Amazon QuickSight account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        TemplateId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
        'next-token': v.optional(v.string()),
        'max-results': v.optional(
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
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListTemplateVersionsResponseSchema),
  getAccountsAwsAccountIdTemplates: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/templates',
      description: 'Lists all the templates in the current Amazon QuickSight account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        'next-token': v.optional(v.string()),
        'max-result': v.optional(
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
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListTemplatesResponseSchema),
  getAccountsAwsAccountIdThemesThemeIdAliases: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/themes/{ThemeId}/aliases',
      description: 'Lists all the aliases of a theme.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        ThemeId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(512)),
        'next-token': v.optional(v.string()),
        'max-result': v.optional(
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
      }),
    )
    .output(ListThemeAliasesResponseSchema),
  getAccountsAwsAccountIdThemesThemeIdVersions: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/themes/{ThemeId}/versions',
      description:
        'Lists all the versions of the themes in the current Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        ThemeId: v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(512)),
        'next-token': v.optional(v.string()),
        'max-results': v.optional(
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
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListThemeVersionsResponseSchema),
  getAccountsAwsAccountIdThemes: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/themes',
      description: 'Lists all the themes in the current Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        'next-token': v.optional(v.string()),
        'max-results': v.optional(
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
        type: v.optional(v.picklist(['QUICKSIGHT', 'CUSTOM', 'ALL'])),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListThemesResponseSchema),
  getAccountsAwsAccountIdNamespacesNamespaceUsersUserNameGroups: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/namespaces/{Namespace}/users/{UserName}/groups',
      description:
        'Lists the Amazon QuickSight groups that an Amazon QuickSight user is a member of.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        UserName: v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1)),
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
        'next-token': v.optional(v.string()),
        'max-results': v.optional(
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
      }),
    )
    .output(ListUserGroupsResponseSchema),
  getAccountsAwsAccountIdNamespacesNamespaceUsers: oc
    .route({
      method: 'GET',
      path: '/accounts/{AwsAccountId}/namespaces/{Namespace}/users',
      description:
        'Returns a list of all of the Amazon QuickSight users belonging to this account. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
        'next-token': v.optional(v.string()),
        'max-results': v.optional(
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
      }),
    )
    .output(ListUsersResponseSchema),
  postAccountsAwsAccountIdNamespacesNamespaceUsers: oc
    .route({
      method: 'POST',
      path: '/accounts/{AwsAccountId}/namespaces/{Namespace}/users',
      description:
        'Creates an Amazon QuickSight user whose identity is associated with the Identity and Access Management (IAM) identity or role specified in the request. When you register a new user from the Amazon QuickSight API, Amazon QuickSight generates a registration URL. The user accesses this registration URL to create their account. Amazon QuickSight doesn\'t send a registration email to users who are registered from the Amazon QuickSight API. If you want new users to receive a registration email, then add those users in the Amazon QuickSight console. For more information on registering a new user in the Amazon QuickSight console, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/managing-users.html#inviting-users"> Inviting users to access Amazon QuickSight</a>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
        IdentityType: v.pipe(
          v.picklist(['IAM', 'QUICKSIGHT']),
          v.description(
            '<p>Amazon QuickSight supports several ways of managing the identity of users. This parameter accepts two values:</p> <ul> <li> <p> <code>IAM</code>: A user whose identity maps to an existing IAM user or role. </p> </li> <li> <p> <code>QUICKSIGHT</code>: A user whose identity is owned and managed internally by Amazon QuickSight. </p> </li> </ul>',
          ),
        ),
        Email: v.pipe(
          v.string(),
          v.description('The email address of the user that you want to register.'),
        ),
        UserRole: v.pipe(
          v.picklist(['ADMIN', 'AUTHOR', 'READER', 'RESTRICTED_AUTHOR', 'RESTRICTED_READER']),
          v.description(
            "<p>The Amazon QuickSight role for the user. The user role can be one of the following:</p> <ul> <li> <p> <code>READER</code>: A user who has read-only access to dashboards.</p> </li> <li> <p> <code>AUTHOR</code>: A user who can create data sources, datasets, analyses, and dashboards.</p> </li> <li> <p> <code>ADMIN</code>: A user who is an author, who can also manage Amazon QuickSight settings.</p> </li> <li> <p> <code>RESTRICTED_READER</code>: This role isn't currently available for use.</p> </li> <li> <p> <code>RESTRICTED_AUTHOR</code>: This role isn't currently available for use.</p> </li> </ul>",
          ),
        ),
        IamArn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ARN of the IAM user or role that you are registering with Amazon QuickSight. ',
            ),
          ),
        ),
        SessionName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\w+=.@-]*/), v.minCodePoints(2), v.maxCodePoints(64)),
            v.description(
              'You need to use this parameter only when you register one or more users using an assumed IAM role. You don\'t need to provide the session name for other scenarios, for example when you are registering an IAM user or an Amazon QuickSight user. You can register multiple users using the same IAM role if each user has a different session name. For more information on assuming IAM roles, see <a href="https://docs.aws.amazon.com/cli/latest/reference/sts/assume-role.html"> <code>assume-role</code> </a> in the <i>CLI Reference.</i> ',
            ),
          ),
        ),
        UserName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1)),
            v.description(
              'The Amazon QuickSight user name that you want to create for the user you are registering.',
            ),
          ),
        ),
        CustomPermissionsName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9+=,.@_-]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              '<p>(Enterprise edition only) The name of the custom permissions profile that you want to assign to this user. Customized permissions allows you to control a user\'s access by restricting access the following operations:</p> <ul> <li> <p>Create and update data sources</p> </li> <li> <p>Create and update datasets</p> </li> <li> <p>Create and update email reports</p> </li> <li> <p>Subscribe to email reports</p> </li> </ul> <p>To add custom permissions to an existing user, use <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_UpdateUser.html">UpdateUser</a> </code> instead.</p> <p>A set of custom permissions includes any combination of these restrictions. Currently, you need to create the profile names for custom permission sets by using the Amazon QuickSight console. Then, you use the <code>RegisterUser</code> API operation to assign the named set of permissions to a Amazon QuickSight user. </p> <p>Amazon QuickSight custom permissions are applied through IAM policies. Therefore, they override the permissions typically granted by assigning Amazon QuickSight users to one of the default security cohorts in Amazon QuickSight (admin, author, reader).</p> <p>This feature is available only to Amazon QuickSight Enterprise edition subscriptions.</p>',
            ),
          ),
        ),
        ExternalLoginFederationProviderType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '<p>The type of supported external login provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. The type of supported external login provider can be one of the following.</p> <ul> <li> <p> <code>COGNITO</code>: Amazon Cognito. The provider URL is cognito-identity.amazonaws.com. When choosing the <code>COGNITO</code> provider type, don’t use the "CustomFederationProviderUrl" parameter which is only needed when the external provider is custom.</p> </li> <li> <p> <code>CUSTOM_OIDC</code>: Custom OpenID Connect (OIDC) provider. When choosing <code>CUSTOM_OIDC</code> type, use the <code>CustomFederationProviderUrl</code> parameter to provide the custom OIDC provider URL.</p> </li> </ul>',
            ),
          ),
        ),
        CustomFederationProviderUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL of the custom OpenID Connect (OIDC) provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. This parameter should only be used when <code>ExternalLoginFederationProviderType</code> parameter is set to <code>CUSTOM_OIDC</code>.',
            ),
          ),
        ),
        ExternalLoginId: v.optional(
          v.pipe(
            v.string(),
            v.description('The identity ID for a user in the external login provider.'),
          ),
        ),
      }),
    )
    .output(RegisterUserResponseSchema),
  postAccountsAwsAccountIdRestoreAnalysesAnalysisId: oc
    .route({
      method: 'POST',
      path: '/accounts/{AwsAccountId}/restore/analyses/{AnalysisId}',
      description: 'Restores an analysis.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        AnalysisId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      }),
    )
    .output(RestoreAnalysisResponseSchema),
  postAccountsAwsAccountIdSearchAnalyses: oc
    .route({
      method: 'POST',
      path: '/accounts/{AwsAccountId}/search/analyses',
      description:
        '<p>Searches for analyses that belong to the user specified in the filter.</p> <note> <p>This operation is eventually consistent. The results are best effort and may not reflect very recent updates and changes.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Filters: v.pipe(
          v.pipe(v.array(AnalysisSearchFilterSchema), v.length(1)),
          v.description(
            'The structure for the search filters that you want to apply to your search. ',
          ),
        ),
      }),
    )
    .output(SearchAnalysesResponseSchema),
  postAccountsAwsAccountIdSearchDashboards: oc
    .route({
      method: 'POST',
      path: '/accounts/{AwsAccountId}/search/dashboards',
      description:
        '<p>Searches for dashboards that belong to a user. </p> <note> <p>This operation is eventually consistent. The results are best effort and may not reflect very recent updates and changes.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Filters: v.pipe(
          v.pipe(v.array(DashboardSearchFilterSchema), v.length(1)),
          v.description(
            'The filters to apply to the search. Currently, you can search only by user name, for example, <code>"Filters": [ { "Name": "QUICKSIGHT_USER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1" } ]</code> ',
          ),
        ),
      }),
    )
    .output(SearchDashboardsResponseSchema),
  postAccountsAwsAccountIdSearchDataSets: oc
    .route({
      method: 'POST',
      path: '/accounts/{AwsAccountId}/search/data-sets',
      description:
        'Use the <code>SearchDataSets</code> operation to search for datasets that belong to an account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Filters: v.pipe(
          v.pipe(v.array(DataSetSearchFilterSchema), v.length(1)),
          v.description('The filters to apply to the search.'),
        ),
      }),
    )
    .output(SearchDataSetsResponseSchema),
  postAccountsAwsAccountIdSearchDataSources: oc
    .route({
      method: 'POST',
      path: '/accounts/{AwsAccountId}/search/data-sources',
      description:
        'Use the <code>SearchDataSources</code> operation to search for data sources that belong to an account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Filters: v.pipe(
          v.pipe(v.array(DataSourceSearchFilterSchema), v.length(1)),
          v.description('The filters to apply to the search.'),
        ),
      }),
    )
    .output(SearchDataSourcesResponseSchema),
  postAccountsAwsAccountIdSearchFolders: oc
    .route({
      method: 'POST',
      path: '/accounts/{AwsAccountId}/search/folders',
      description: 'Searches the subfolders in a folder.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Filters: v.pipe(
          v.pipe(v.array(FolderSearchFilterSchema), v.maxLength(100)),
          v.description(
            'The filters to apply to the search. Currently, you can search only by the parent folder ARN. For example, <code>"Filters": [ { "Name": "PARENT_FOLDER_ARN", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:folder/folderId" } ]</code>.',
          ),
        ),
        NextToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The token for the next set of results, or null if there are no more results.',
            ),
          ),
        ),
        MaxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.description('The maximum number of results to be returned per request.'),
          ),
        ),
      }),
    )
    .output(SearchFoldersResponseSchema),
  postAccountsAwsAccountIdNamespacesNamespaceGroupsSearch: oc
    .route({
      method: 'POST',
      path: '/accounts/{AwsAccountId}/namespaces/{Namespace}/groups-search',
      description:
        'Use the <code>SearchGroups</code> operation to search groups in a specified Amazon QuickSight namespace using the supplied filters.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        Namespace: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64)),
        'next-token': v.optional(v.string()),
        'max-results': v.optional(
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
        Filters: v.pipe(
          v.pipe(v.array(GroupSearchFilterSchema), v.length(1)),
          v.description(
            'The structure for the search filters that you want to apply to your search.',
          ),
        ),
      }),
    )
    .output(SearchGroupsResponseSchema),
  deleteResourcesResourceArnTagsKeys: oc
    .route({
      method: 'DELETE',
      path: '/resources/{ResourceArn}/tags#keys',
      description: 'Removes a tag or tags from a resource.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceArn: v.string(),
        keys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeySchema),
          v.minLength(1),
          v.maxLength(200),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
  putAccountsAwsAccountIdDashboardsDashboardIdVersionsVersionNumber: oc
    .route({
      method: 'PUT',
      path: '/accounts/{AwsAccountId}/dashboards/{DashboardId}/versions/{VersionNumber}',
      description: 'Updates the published version of a dashboard.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        DashboardId: v.pipe(
          v.string(),
          v.regex(/[\w\-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
        VersionNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      }),
    )
    .output(UpdateDashboardPublishedVersionResponseSchema),
  putAccountsAwsAccountIdPublicSharingSettings: oc
    .route({
      method: 'PUT',
      path: '/accounts/{AwsAccountId}/public-sharing-settings',
      description:
        '<p>Use the <code>UpdatePublicSharingSettings</code> operation to turn on or turn off the public sharing settings of an Amazon QuickSight dashboard.</p> <p>To use this operation, turn on session capacity pricing for your Amazon QuickSight account.</p> <p>Before you can turn on public sharing on your account, make sure to give public sharing permissions to an administrative user in the Identity and Access Management (IAM) console. For more information on using IAM with Amazon QuickSight, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/security_iam_service-with-iam.html">Using Amazon QuickSight with IAM</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AwsAccountId: v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
        PublicSharingEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that indicates whether public sharing is turned on for an Amazon QuickSight account.',
            ),
          ),
        ),
      }),
    )
    .output(UpdatePublicSharingSettingsResponseSchema),
}
