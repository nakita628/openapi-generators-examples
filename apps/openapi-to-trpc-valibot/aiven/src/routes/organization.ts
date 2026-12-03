import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AIGatewayOrganizationBudgetSetResponseSchema,
  AIGatewayOrganizationBudgetsGetResponseSchema,
  AIGatewayOrganizationKeyBudgetsUpdateResponseSchema,
  AIGatewayOrganizationKeyListResponseSchema,
  AIGatewayOrganizationOwnerBudgetSetResponseSchema,
  ApplicationUserAccessTokenCreateResponseSchema,
  ApplicationUserAccessTokensListResponseSchema,
  ApplicationUserCreateResponseSchema,
  ApplicationUserGetResponseSchema,
  ApplicationUserUpdateResponseSchema,
  ApplicationUsersListResponseSchema,
  BankTransferGetResponseSchema,
  BankTransferListResponseSchema,
  BillingGroupFeeBreakdownAggregateResponseSchema,
  CreditCardCreateResponseSchema,
  CreditCardDeleteResponseSchema,
  CreditCardGetResponseSchema,
  CreditCardListResponseSchema,
  CustomCloudEnvironmentCreateResponseSchema,
  CustomCloudEnvironmentDeleteResponseSchema,
  CustomCloudEnvironmentGetResponseSchema,
  CustomCloudEnvironmentPermissionsGetResponseSchema,
  CustomCloudEnvironmentPermissionsSetResponseSchema,
  CustomCloudEnvironmentProvisionResponseSchema,
  CustomCloudEnvironmentUpdateResponseSchema,
  DiscoveredOrganizationListResponseSchema,
  KafkaConnectCustomConnectorsListResponseSchema,
  KafkaConnectCustomPluginClassGetResponseSchema,
  KafkaConnectCustomPluginClassListByNameResponseSchema,
  KafkaConnectCustomPluginClassListResponseSchema,
  KafkaConnectCustomPluginClassUpdateResponseSchema,
  KafkaConnectCustomPluginFileClassListResponseSchema,
  KafkaConnectCustomPluginFileCreateResponseSchema,
  KafkaConnectCustomPluginFileGetLatestResponseSchema,
  KafkaConnectCustomPluginFileGetResponseSchema,
  KafkaConnectCustomPluginFileListByNameResponseSchema,
  KafkaConnectCustomPluginFileListResponseSchema,
  KafkaConnectCustomPluginFileUpdateResponseSchema,
  KafkaConnectCustomPluginGetResponseSchema,
  KafkaConnectCustomPluginListResponseSchema,
  KafkaConnectCustomPluginUpdateResponseSchema,
  KafkaConnectPluginDeploymentsListResponseSchema,
  ManagedAgentsAgentCreateResponseSchema,
  ManagedAgentsAgentListResponseSchema,
  ManagedAgentsAgentScheduleCreateResponseSchema,
  ManagedAgentsAgentScheduleUpdateResponseSchema,
  ManagedAgentsAgentUpdateResponseSchema,
  ManagedAgentsEnvIntegrationCreateResponseSchema,
  ManagedAgentsIntegrationCatalogResponseSchema,
  ManagedAgentsMessageListResponseSchema,
  ManagedAgentsMessageSendResponseSchema,
  ManagedAgentsSessionCreateResponseSchema,
  ManagedAgentsSessionListResponseSchema,
  OrganizationAddressCreateResponseSchema,
  OrganizationAddressDeleteResponseSchema,
  OrganizationAddressGetResponseSchema,
  OrganizationAddressListResponseSchema,
  OrganizationAddressUpdateResponseSchema,
  OrganizationAuthDomainListResponseSchema,
  OrganizationAuthenticationConfigGetResponseSchema,
  OrganizationAuthenticationConfigUpdateResponseSchema,
  OrganizationBillingGroupCreateResponseSchema,
  OrganizationBillingGroupGetResponseSchema,
  OrganizationBillingGroupListResponseSchema,
  OrganizationBillingGroupUpdateResponseSchema,
  OrganizationBillingInvoiceGetResponseSchema,
  OrganizationBillingInvoiceLinesListResponseSchema,
  OrganizationBillingInvoiceListResponseSchema,
  OrganizationBillingReportReadResponseSchema,
  OrganizationDomainAddResponseSchema,
  OrganizationDomainUpdateResponseSchema,
  OrganizationDomainVerifyResponseSchema,
  OrganizationDomainsListResponseSchema,
  OrganizationEmissionsGetResponseSchema,
  OrganizationEventLogsGetResponseSchema,
  OrganizationGetResponseSchema,
  OrganizationGovernanceAccessCreateResponseSchema,
  OrganizationGovernanceAccessCredentialsGetResponseSchema,
  OrganizationGovernanceAccessDeleteResponseSchema,
  OrganizationGovernanceAccessGetResponseSchema,
  OrganizationGovernanceAccessListResponseSchema,
  OrganizationIPAllowListGetResponseSchema,
  OrganizationMemberGroupsListResponseSchema,
  OrganizationMemberPermissionsListResponseSchema,
  OrganizationProjectsCreateResponseSchema,
  OrganizationProjectsGetResponseSchema,
  OrganizationProjectsListResponseSchema,
  OrganizationProjectsUpdateResponseSchema,
  OrganizationServiceLogCountsGetResponseSchema,
  OrganizationServiceLogsGetResponseSchema,
  OrganizationUpdateResponseSchema,
  OrganizationUserAuthenticationMethodsListResponseSchema,
  OrganizationUserGetResponseSchema,
  OrganizationUserInvitationsListResponseSchema,
  OrganizationUserListResponseSchema,
  OrganizationUserTokensListResponseSchema,
  OrganizationUserUpdateResponseSchema,
  OrganizationVpcCloudsListResponseSchema,
  OrganizationVpcCreateResponseSchema,
  OrganizationVpcDeleteResponseSchema,
  OrganizationVpcGetResponseSchema,
  OrganizationVpcListResponseSchema,
  OrganizationVpcPeeringConnectionCreateResponseSchema,
  OrganizationVpcPeeringConnectionDeleteByIdResponseSchema,
  OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateResponseSchema,
  OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateV2ResponseSchema,
  OrganizationVpcPeeringConnectionTypesListResponseSchema,
  OrganizationVpcPeeringConnectionsRefreshResponseSchema,
  OrganizationVpcUpdateResponseSchema,
  PaymentMethodCustomGetResponseSchema,
  PaymentMethodCustomListResponseSchema,
  PaymentMethodsListResponseSchema,
  PermissionsGetResponseSchema,
  ProjectEventLogsGetResponseSchema,
  UpgradePipelineStepCreateResponseSchema,
  UpgradePipelineStepGetResponseSchema,
  UpgradePipelineStepListResponseSchema,
  UpgradePipelineStepUpdateResponseSchema,
  UserGroupCreateResponseSchema,
  UserGroupGetResponseSchema,
  UserGroupMemberListResponseSchema,
  UserGroupUpdateResponseSchema,
  UserGroupsListResponseSchema,
  VcsIntegrationListResponseSchema,
  VcsIntegrationRepositoryBranchListResponseSchema,
  VcsIntegrationRepositoryContainerManifestFilesListResponseSchema,
  VcsIntegrationRepositoryFileScanResponseSchema,
  VcsIntegrationRepositoryListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const organizationRouter = t.router({
  putOrganizationOrganizationIdAiGatewayBudget: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        default_key_budget: v.optional(
          v.pipe(
            v.partial(v.object({})),
            v.description('Caps on each key without its own, unless left as they are'),
          ),
        ),
        default_owner_budget: v.optional(
          v.pipe(
            v.partial(v.object({})),
            v.description('Caps on each key owner without their own, unless left as they are'),
          ),
        ),
        default_project_budget: v.optional(
          v.pipe(
            v.partial(v.object({})),
            v.description('Caps on each project without its own, unless left as they are'),
          ),
        ),
        organization_budget: v.optional(
          v.pipe(
            v.partial(v.object({})),
            v.description("Caps on the whole organization's spend, unless left as they are"),
          ),
        ),
      }),
    )
    .output(AIGatewayOrganizationBudgetSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdAiGatewayBudgets: t.procedure
    .input(v.object({ organization_id: v.string() }))
    .output(AIGatewayOrganizationBudgetsGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdAiGatewayKeysBudgets: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        key_ids: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(500)),
            v.description('Keys to update, unless owner_user_id is given'),
          ),
        ),
        owner_user_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(20)),
            v.description('Update every key of this owner instead'),
          ),
        ),
      }),
    )
    .output(AIGatewayOrganizationKeyBudgetsUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdAiGatewayKeys: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        project_name: v.optional(v.string()),
        owner_user_id: v.optional(v.string()),
        owner_type: v.optional(v.picklist(['human', 'application_user'])),
        include_revoked: v.optional(v.boolean()),
        include_expired: v.optional(v.boolean()),
      }),
    )
    .output(AIGatewayOrganizationKeyListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdAiGatewayOwnerOwnerUserIdBudget: t.procedure
    .input(v.object({ organization_id: v.string(), owner_user_id: v.string() }))
    .output(AIGatewayOrganizationOwnerBudgetSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdApplicationUsersUserIdAccessTokens: t.procedure
    .input(v.object({ organization_id: v.string(), user_id: v.string() }))
    .output(ApplicationUserAccessTokensListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdApplicationUsersUserIdAccessTokens: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        user_id: v.string(),
        description: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1000)),
          v.description('Description'),
        ),
        extend_when_used: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Extend token expiration time when token is used. Only applicable if max_age_seconds is specified.',
          ),
        ),
        ip_allowlist: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.maxLength(100)),
            v.description('List of allowed IP ranges'),
          ),
        ),
        max_age_seconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(600), v.maxValue(315360000)),
            v.description(
              'Time the token remains valid since creation (or since last use if extend_when_used is true)',
            ),
          ),
        ),
        scopes: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.maxLength(100)),
            v.description('Scopes this token is restricted to if specified'),
          ),
        ),
      }),
    )
    .output(ApplicationUserAccessTokenCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdApplicationUsersUserIdAccessTokensTokenPrefix: t.procedure
    .input(v.object({ organization_id: v.string(), user_id: v.string(), token_prefix: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdApplicationUsers: t.procedure
    .input(v.object({ organization_id: v.string() }))
    .output(ApplicationUsersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdApplicationUsers: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        is_super_admin: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Alters super admin state of the organization application user'),
          ),
        ),
        name: v.pipe(v.string(), v.description('Name')),
      }),
    )
    .output(ApplicationUserCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdApplicationUsersUserId: t.procedure
    .input(v.object({ organization_id: v.string(), user_id: v.string() }))
    .output(ApplicationUserGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdApplicationUsersUserId: t.procedure
    .input(v.object({ organization_id: v.string(), user_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdApplicationUsersUserId: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        user_id: v.string(),
        is_super_admin: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Alters super admin state of the organization application user'),
          ),
        ),
        name: v.pipe(v.string(), v.description('Name')),
      }),
    )
    .output(ApplicationUserUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdAuthenticationMethodsAuthenticationMethodIdDomains: t.procedure
    .input(v.object({ organization_id: v.string(), authentication_method_id: v.string() }))
    .output(OrganizationAuthDomainListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdAuthenticationMethodsAuthenticationMethodIdDomains: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        authentication_method_id: v.string(),
        domain_id: v.pipe(v.string(), v.description('ID of the domain')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdAuthenticationMethodsAuthenticationMethodIdDomainsDomainId:
    t.procedure
      .input(
        v.object({
          organization_id: v.string(),
          authentication_method_id: v.string(),
          domain_id: v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdBillingGroupBillingGroupIdFeeBreakdown: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        billing_group_id: v.string(),
        since: v.optional(v.string()),
      }),
    )
    .output(BillingGroupFeeBreakdownAggregateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBillingGroupBillingGroupIdFeeBreakdownDownload: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        billing_group_id: v.string(),
        since: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdAddresses: t.procedure
    .input(v.object({ organization_id: v.string() }))
    .output(OrganizationAddressListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdAddresses: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        address_lines: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(3)),
          v.description('Address lines'),
        ),
        city: v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('City')),
        country_code: v.pipe(v.pipe(v.string(), v.maxCodePoints(2)), v.description('Country Code')),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(83)),
          v.description('Name'),
        ),
        state: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(30)), v.description('State'))),
        zip_code: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(36)), v.description('Zip Code')),
        ),
      }),
    )
    .output(OrganizationAddressCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdAddressAddressId: t.procedure
    .input(v.object({ organization_id: v.string(), address_id: v.string() }))
    .output(OrganizationAddressGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdAddressAddressId: t.procedure
    .input(v.object({ organization_id: v.string(), address_id: v.string() }))
    .output(OrganizationAddressDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdAddressAddressId: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        address_id: v.string(),
        address_lines: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(3)),
            v.description('Address lines'),
          ),
        ),
        city: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(50)), v.description('City'))),
        country_code: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(2)), v.description('Country Code')),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(83)),
            v.description('Name'),
          ),
        ),
        state: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(30)), v.description('State'))),
        zip_code: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(36)), v.description('Zip Code')),
        ),
      }),
    )
    .output(OrganizationAddressUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdCustomCloudEnvironments: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        cloud_provider: v.pipe(
          v.picklist(['aws', 'azure', 'google', 'oracle']),
          v.description('Cloud provider for the BYOC cloud'),
        ),
        cloud_region: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(32)),
          v.description('Cloud region for the BYOC cloud'),
        ),
        contact_emails: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.object({
                  email: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(254)),
                    v.description('User email address'),
                  ),
                  real_name: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(256)),
                      v.description('User real name'),
                    ),
                  ),
                  role: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(256)),
                      v.description('Role of this user'),
                    ),
                  ),
                }),
              ),
              v.maxLength(10),
            ),
            v.description('Email addresses for notifications and alerts for this BYOC cloud'),
          ),
        ),
        deployment_model: v.pipe(
          v.picklist([
            'direct_ipsec_ingress',
            'ipsec_ingress',
            'standard',
            'standard_public',
            'pci_dss',
            'hipaa',
          ]),
          v.description('Deployment model for the BYOC cloud'),
        ),
        display_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(64)),
          v.description('Short name for this BYOC cloud'),
        ),
        reserved_cidr: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(18)),
          v.description('CIDR range reserved for Aiven provisioned networks in the BYOC cloud'),
        ),
        tags: v.optional(v.pipe(v.partial(v.object({})), v.description('Set of resource tags'))),
      }),
    )
    .output(CustomCloudEnvironmentCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentId: t.procedure
    .input(v.object({ organization_id: v.string(), custom_cloud_environment_id: v.string() }))
    .output(CustomCloudEnvironmentGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentId: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        custom_cloud_environment_id: v.string(),
        aws_iam_role_arn: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(2048)), v.description('Amazon Resource Name')),
        ),
        azure_subscription_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(36)),
            v.description(
              "UUID identifying the customer's Azure subscription where BYOC infrastructure is deployed.",
            ),
          ),
        ),
        azure_tenant_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(36)),
            v.description(
              "Entra ID tenant ID of the customer's directory where the Aiven CCE enterprise application is installed.",
            ),
          ),
        ),
        cloud_provider: v.optional(
          v.pipe(
            v.picklist(['aws', 'azure', 'google', 'oracle']),
            v.description('Cloud provider for the BYOC cloud'),
          ),
        ),
        cloud_region: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(32)),
            v.description('Cloud region for the BYOC cloud'),
          ),
        ),
        contact_emails: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.object({
                  email: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(254)),
                    v.description('User email address'),
                  ),
                  real_name: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(256)),
                      v.description('User real name'),
                    ),
                  ),
                  role: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(256)),
                      v.description('Role of this user'),
                    ),
                  ),
                }),
              ),
              v.minLength(1),
              v.maxLength(10),
            ),
            v.description('Email addresses for notifications and alerts for this BYOC cloud'),
          ),
        ),
        deployment_model: v.optional(
          v.pipe(
            v.picklist([
              'direct_ipsec_ingress',
              'ipsec_ingress',
              'standard',
              'standard_public',
              'pci_dss',
              'hipaa',
            ]),
            v.description('Deployment model for the BYOC cloud'),
          ),
        ),
        display_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(64)),
            v.description('Short name for this BYOC cloud'),
          ),
        ),
        google_privilege_bearing_service_account_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(311)),
            v.description('Google account identifier'),
          ),
        ),
        oracle_compartment_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description(
              "Used to uniquely identify an asset in Oracle's cloud. May refer to a range of object types including instance, tenancy, subnet and more.",
            ),
          ),
        ),
        reserved_cidr: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(18)),
            v.description('CIDR range reserved for Aiven provisioned networks in the BYOC cloud'),
          ),
        ),
        tags: v.optional(v.pipe(v.partial(v.object({})), v.description('Set of resource tags'))),
      }),
    )
    .output(CustomCloudEnvironmentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentId: t.procedure
    .input(v.object({ organization_id: v.string(), custom_cloud_environment_id: v.string() }))
    .output(CustomCloudEnvironmentDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentIdPermissions:
    t.procedure
      .input(v.object({ organization_id: v.string(), custom_cloud_environment_id: v.string() }))
      .output(CustomCloudEnvironmentPermissionsGetResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentIdPermissions:
    t.procedure
      .input(
        v.object({
          organization_id: v.string(),
          custom_cloud_environment_id: v.string(),
          accounts: v.pipe(
            v.pipe(v.array(v.string()), v.minLength(0), v.maxLength(1000)),
            v.description('Accounts'),
          ),
          projects: v.pipe(
            v.pipe(v.array(v.string()), v.minLength(0), v.maxLength(1000)),
            v.description('Projects'),
          ),
        }),
      )
      .output(CustomCloudEnvironmentPermissionsSetResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentIdProvision:
    t.procedure
      .input(
        v.object({
          organization_id: v.string(),
          custom_cloud_environment_id: v.string(),
          aws_iam_role_arn: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(2048)),
              v.description('Amazon Resource Name'),
            ),
          ),
          azure_subscription_id: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(36)),
              v.description(
                "UUID identifying the customer's Azure subscription where BYOC infrastructure is deployed.",
              ),
            ),
          ),
          azure_tenant_id: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(36)),
              v.description(
                "Entra ID tenant ID of the customer's directory where the Aiven CCE enterprise application is installed.",
              ),
            ),
          ),
          google_privilege_bearing_service_account_id: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(311)),
              v.description('Google account identifier'),
            ),
          ),
          oracle_compartment_id: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(2048)),
              v.description(
                "Used to uniquely identify an asset in Oracle's cloud. May refer to a range of object types including instance, tenancy, subnet and more.",
              ),
            ),
          ),
        }),
      )
      .output(CustomCloudEnvironmentProvisionResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdDomains: t.procedure
    .input(v.object({ organization_id: v.string() }))
    .output(OrganizationDomainsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdDomains: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        domain_name: v.pipe(v.string(), v.description('Name of the domain to be added')),
        verification_type: v.optional(
          v.pipe(v.picklist(['dns', 'http']), v.description('An enumeration.')),
        ),
      }),
    )
    .output(OrganizationDomainAddResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdDomainsDomainId: t.procedure
    .input(v.object({ organization_id: v.string(), domain_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdDomainsDomainId: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        domain_id: v.string(),
        verification_type: v.optional(
          v.pipe(v.picklist(['dns', 'http']), v.description('An enumeration.')),
        ),
      }),
    )
    .output(OrganizationDomainUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdDomainsDomainIdVerify: t.procedure
    .input(v.object({ organization_id: v.string(), domain_id: v.string() }))
    .output(OrganizationDomainVerifyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUserGroups: t.procedure
    .input(v.object({ organization_id: v.string() }))
    .output(UserGroupsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdUserGroups: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        description: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(4096)),
          v.description('Description'),
        ),
        user_group_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(128)),
          v.description('User Group Name'),
        ),
      }),
    )
    .output(UserGroupCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUserGroupsUserGroupId: t.procedure
    .input(v.object({ organization_id: v.string(), user_group_id: v.string() }))
    .output(UserGroupGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdUserGroupsUserGroupId: t.procedure
    .input(v.object({ organization_id: v.string(), user_group_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdUserGroupsUserGroupId: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        user_group_id: v.string(),
        description: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(4096)), v.description('Description')),
        ),
        user_group_name: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(128)), v.description('User Group Name')),
        ),
      }),
    )
    .output(UserGroupUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUserGroupsUserGroupIdMembers: t.procedure
    .input(v.object({ organization_id: v.string(), user_group_id: v.string() }))
    .output(UserGroupMemberListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdUserGroupsUserGroupIdMembers: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        user_group_id: v.string(),
        member_ids: v.pipe(
          v.pipe(v.array(v.string()), v.maxLength(1024)),
          v.description('List of user IDs to apply the operation on'),
        ),
        operation: v.pipe(
          v.picklist(['add_members', 'remove_members']),
          v.description('An enumeration.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomConnectors: t.procedure
    .input(v.object({ organization_id: v.string(), plugin_name: v.optional(v.string()) }))
    .output(KafkaConnectCustomConnectorsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginClassesPluginClassName: t.procedure
    .input(v.object({ organization_id: v.string(), plugin_class_name: v.string() }))
    .output(KafkaConnectCustomPluginClassGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdKafkaConnectCustomPluginClassesPluginClassName: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        plugin_class_name: v.string(),
        author: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description('Plugin author.')),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('Optional user-provided description of the plugin class.'),
          ),
        ),
        doc_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('URL to the plugin class documentation.'),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description('Human-readable plugin class title.'),
          ),
        ),
      }),
    )
    .output(KafkaConnectCustomPluginClassUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginClasses: t.procedure
    .input(v.object({ organization_id: v.string() }))
    .output(KafkaConnectCustomPluginClassListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginsPluginNameClasses: t.procedure
    .input(v.object({ organization_id: v.string(), plugin_name: v.string() }))
    .output(KafkaConnectCustomPluginClassListByNameResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginsPluginName: t.procedure
    .input(v.object({ organization_id: v.string(), plugin_name: v.string() }))
    .output(KafkaConnectCustomPluginGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdKafkaConnectCustomPluginsPluginName: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        plugin_name: v.string(),
        plugin_description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description(
              'Optional human-readable description of the plugin (applies to all versions).',
            ),
          ),
        ),
      }),
    )
    .output(KafkaConnectCustomPluginUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdKafkaConnectCustomPluginsPluginName: t.procedure
    .input(v.object({ organization_id: v.string(), plugin_name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginFilesPluginFileIdClasses: t.procedure
    .input(v.object({ organization_id: v.string(), plugin_file_id: v.string() }))
    .output(KafkaConnectCustomPluginFileClassListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginFiles: t.procedure
    .input(v.object({ organization_id: v.string() }))
    .output(KafkaConnectCustomPluginFileListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdKafkaConnectCustomPluginFiles: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        content_type: v.optional(
          v.pipe(
            v.picklist(['application/java-archive', 'application/zip']),
            v.description(
              "MIME type of the plugin file being uploaded. Use 'application/java-archive' for a single JAR file or 'application/zip' for a ZIP plugin bundle. Defaults to 'application/java-archive' when omitted.",
            ),
          ),
        ),
        file_description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('Optional human-readable change notes specific to this plugin version.'),
          ),
        ),
        plugin_description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description(
              'Optional human-readable description of the plugin (applies to all versions).',
            ),
          ),
        ),
        plugin_name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            "User-provided name identifying this custom plugin (e.g. 'my-custom-connectors').",
          ),
        ),
        plugin_version: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.description(
            "User-provided version string for this plugin upload. Must be a valid PEP 440 version (e.g. '2.7.14', '1.0.0a1', '2.7.14.dev0').",
          ),
        ),
        service_type: v.pipe(
          v.literal('kafka_connect'),
          v.description('The Aiven service type this plugin is intended for.'),
        ),
      }),
    )
    .output(KafkaConnectCustomPluginFileCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginFilesPluginFileId: t.procedure
    .input(v.object({ organization_id: v.string(), plugin_file_id: v.string() }))
    .output(KafkaConnectCustomPluginFileGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdKafkaConnectCustomPluginFilesPluginFileId: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        plugin_file_id: v.string(),
        file_description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('Optional human-readable change notes specific to this plugin version.'),
          ),
        ),
      }),
    )
    .output(KafkaConnectCustomPluginFileUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdKafkaConnectCustomPluginFilesPluginFileId: t.procedure
    .input(v.object({ organization_id: v.string(), plugin_file_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginsPluginNameFilesLatest: t.procedure
    .input(v.object({ organization_id: v.string(), plugin_name: v.string() }))
    .output(KafkaConnectCustomPluginFileGetLatestResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginsPluginNameFiles: t.procedure
    .input(v.object({ organization_id: v.string(), plugin_name: v.string() }))
    .output(KafkaConnectCustomPluginFileListByNameResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPlugins: t.procedure
    .input(v.object({ organization_id: v.string() }))
    .output(KafkaConnectCustomPluginListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectPluginDeployments: t.procedure
    .input(v.object({ organization_id: v.string() }))
    .output(KafkaConnectPluginDeploymentsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBillingGroups: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        cursor: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(999))),
      }),
    )
    .output(OrganizationBillingGroupListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdBillingGroups: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        billing_address_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(36)),
          v.description('Billing address ID'),
        ),
        billing_contact_emails: v.pipe(
          v.array(
            v.object({
              email: v.pipe(v.pipe(v.string(), v.maxCodePoints(254)), v.description('Email')),
            }),
          ),
          v.description('List of billing contact emails'),
        ),
        billing_emails: v.pipe(
          v.array(
            v.object({
              email: v.pipe(v.pipe(v.string(), v.maxCodePoints(254)), v.description('Email')),
            }),
          ),
          v.description('List of billing contact emails'),
        ),
        billing_group_name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('Billing Group Name'),
        ),
        custom_invoice_text: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description('Extra billing text')),
        ),
        payment_method: v.pipe(
          v.object({
            payment_method_id: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(36)),
              v.description('Payment method ID'),
            ),
            payment_method_type: v.pipe(
              v.picklist([
                'aws_subscription',
                'azure_subscription',
                'bank_transfer',
                'credit_card',
                'gcp_subscription',
                'custom',
              ]),
              v.description('An enumeration.'),
            ),
          }),
          v.description('Payment method'),
        ),
        shipping_address_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(36)),
          v.description('Shipping address ID'),
        ),
        vat_id: v.optional(v.pipe(v.string(), v.description('VAT ID'))),
      }),
    )
    .output(OrganizationBillingGroupCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBillingGroupBillingGroupId: t.procedure
    .input(v.object({ organization_id: v.string(), billing_group_id: v.string() }))
    .output(OrganizationBillingGroupGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdBillingGroupBillingGroupId: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        billing_group_id: v.string(),
        billing_address_id: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(36)), v.description('Billing address ID')),
        ),
        billing_contact_emails: v.optional(
          v.pipe(
            v.array(
              v.object({
                email: v.pipe(v.pipe(v.string(), v.maxCodePoints(254)), v.description('Email')),
              }),
            ),
            v.description('List of billing contact emails'),
          ),
        ),
        billing_emails: v.optional(
          v.pipe(
            v.array(
              v.object({
                email: v.pipe(v.pipe(v.string(), v.maxCodePoints(254)), v.description('Email')),
              }),
            ),
            v.description('List of billing contact emails'),
          ),
        ),
        billing_group_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Billing group name'),
          ),
        ),
        custom_invoice_text: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(254)), v.description('Extra billing text')),
        ),
        payment_method: v.optional(
          v.pipe(
            v.object({
              payment_method_id: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(36)),
                v.description('Payment method ID'),
              ),
              payment_method_type: v.pipe(
                v.picklist([
                  'aws_subscription',
                  'azure_subscription',
                  'bank_transfer',
                  'credit_card',
                  'gcp_subscription',
                  'custom',
                ]),
                v.description('An enumeration.'),
              ),
            }),
            v.description('Payment method'),
          ),
        ),
        shipping_address_id: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(36)), v.description('Shipping address ID')),
        ),
        vat_id: v.optional(v.pipe(v.string(), v.description('VAT ID'))),
      }),
    )
    .output(OrganizationBillingGroupUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdBillingGroupBillingGroupId: t.procedure
    .input(v.object({ organization_id: v.string(), billing_group_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdInvoiceInvoiceNumberCsv: t.procedure
    .input(v.object({ organization_id: v.string(), invoice_number: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdInvoiceInvoiceNumber: t.procedure
    .input(v.object({ organization_id: v.string(), invoice_number: v.string() }))
    .output(OrganizationBillingInvoiceGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdInvoiceInvoiceNumberLines: t.procedure
    .input(v.object({ organization_id: v.string(), invoice_number: v.string() }))
    .output(OrganizationBillingInvoiceLinesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdInvoices: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        billing_group_ids: v.optional(v.array(v.any())),
        state: v.optional(v.array(v.any())),
        starting_date: v.optional(v.string()),
        ending_date: v.optional(v.string()),
      }),
    )
    .output(OrganizationBillingInvoiceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdInvoiceInvoiceNumberPdf: t.procedure
    .input(v.object({ organization_id: v.string(), invoice_number: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdEmissions: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        project_id: v.optional(v.array(v.any())),
        billing_group_id: v.optional(v.array(v.any())),
        starting_time: v.optional(v.string()),
        ending_time: v.optional(v.string()),
        granularity: v.optional(v.picklist(['day', 'month'])),
        group_by: v.optional(v.picklist(['none', 'project', 'billing_group'])),
      }),
    )
    .output(OrganizationEmissionsGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdPaymentMethodBankTransferPaymentMethodId: t.procedure
    .input(v.object({ organization_id: v.string(), payment_method_id: v.string() }))
    .output(BankTransferGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdPaymentMethodBankTransfers: t.procedure
    .input(v.object({ organization_id: v.string() }))
    .output(BankTransferListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdPaymentMethodCreditCards: t.procedure
    .input(v.object({ organization_id: v.string() }))
    .output(CreditCardListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdPaymentMethodCreditCards: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        stripe_payment_method_id: v.pipe(v.string(), v.description('Stripe payment method ID')),
      }),
    )
    .output(CreditCardCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdPaymentMethodCreditCardPaymentMethodId: t.procedure
    .input(v.object({ organization_id: v.string(), payment_method_id: v.string() }))
    .output(CreditCardGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdPaymentMethodCreditCardPaymentMethodId: t.procedure
    .input(v.object({ organization_id: v.string(), payment_method_id: v.string() }))
    .output(CreditCardDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdPaymentMethodCustomPaymentMethodId: t.procedure
    .input(v.object({ organization_id: v.string(), payment_method_id: v.string() }))
    .output(PaymentMethodCustomGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdPaymentMethodCustom: t.procedure
    .input(v.object({ organization_id: v.string() }))
    .output(PaymentMethodCustomListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdPaymentMethods: t.procedure
    .input(v.object({ organization_id: v.string() }))
    .output(PaymentMethodsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdVpcClouds: t.procedure
    .input(v.object({ organization_id: v.string() }))
    .output(OrganizationVpcCloudsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdVpcs: t.procedure
    .input(v.object({ organization_id: v.string() }))
    .output(OrganizationVpcListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdVpcs: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        clouds: v.pipe(
          v.pipe(
            v.array(
              v.object({
                cloud_name: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(256)),
                  v.description('Target cloud'),
                ),
                network_cidr: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(18)),
                  v.description('IPv4 network range CIDR'),
                ),
              }),
            ),
            v.length(1),
          ),
          v.description('Clouds to create this VPC in'),
        ),
        display_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(64)),
            v.description('User defined display name for this VPC'),
          ),
        ),
        peering_connections: v.pipe(
          v.pipe(
            v.array(
              v.object({
                peer_azure_app_id: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(1024)),
                    v.description(
                      'Azure app registration id in UUID4 form that is allowed to create a peering to the peer vnet',
                    ),
                  ),
                ),
                peer_azure_tenant_id: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(1024)),
                    v.description('Azure tenant id in UUID4 form'),
                  ),
                ),
                peer_cloud_account: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(1024)),
                  v.description(
                    'AWS account ID, GCP project ID, Azure subscription ID of the peered VPC, or string &quot;upcloud&quot; for UpCloud peering connections',
                  ),
                ),
                peer_region: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(1024)),
                    v.description(
                      "The peer VPC's region on AWS. May be omitted or set to null if the peer is in the same region as the Aiven project VPC. Omit or set to null on GCP, Azure, or UpCloud.",
                    ),
                  ),
                ),
                peer_resource_group: v.optional(
                  v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(1024)),
                    v.description('Azure resource group name of the peered VPC'),
                  ),
                ),
                peer_vpc: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(1024)),
                  v.description(
                    'AWS VPC ID, GCP VPC network name, Azure Virtual network name of the peered VPC, or UpCloud VPC ID',
                  ),
                ),
                user_peer_network_cidrs: v.optional(
                  v.pipe(
                    v.pipe(v.array(v.string()), v.maxLength(128)),
                    v.description(
                      'List of private IPv4 ranges to route through the peering connection',
                    ),
                  ),
                ),
              }),
            ),
            v.maxLength(128),
          ),
          v.description('List of peering connection requests for the VPC'),
        ),
      }),
    )
    .output(OrganizationVpcCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdVpcOrganizationVpcId: t.procedure
    .input(v.object({ organization_id: v.string(), organization_vpc_id: v.string() }))
    .output(OrganizationVpcGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdVpcOrganizationVpcId: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        organization_vpc_id: v.string(),
        display_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(64)),
            v.description('User defined display name for this VPC'),
          ),
        ),
      }),
    )
    .output(OrganizationVpcUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdVpcOrganizationVpcId: t.procedure
    .input(v.object({ organization_id: v.string(), organization_vpc_id: v.string() }))
    .output(OrganizationVpcDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdVpcOrganizationVpcIdPeeringConnections: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        organization_vpc_id: v.string(),
        peer_azure_app_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description(
              'Azure app registration id in UUID4 form that is allowed to create a peering to the peer vnet',
            ),
          ),
        ),
        peer_azure_tenant_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('Azure tenant id in UUID4 form'),
          ),
        ),
        peer_cloud_account: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description(
            'AWS account ID, GCP project ID, Azure subscription ID of the peered VPC, or string &quot;upcloud&quot; for UpCloud peering connections',
          ),
        ),
        peer_region: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description(
              "The peer VPC's region on AWS. May be omitted or set to null if the peer is in the same region as the Aiven project VPC. Omit or set to null on GCP, Azure, or UpCloud.",
            ),
          ),
        ),
        peer_resource_group: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('Azure resource group name of the peered VPC'),
          ),
        ),
        peer_vpc: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description(
            'AWS VPC ID, GCP VPC network name, Azure Virtual network name of the peered VPC, or UpCloud VPC ID',
          ),
        ),
        user_peer_network_cidrs: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.maxLength(128)),
            v.description('List of private IPv4 ranges to route through the peering connection'),
          ),
        ),
      }),
    )
    .output(OrganizationVpcPeeringConnectionCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdVpcOrganizationVpcIdPeeringConnectionPeeringConnectionId:
    t.procedure
      .input(
        v.object({
          organization_id: v.string(),
          organization_vpc_id: v.string(),
          peering_connection_id: v.string(),
        }),
      )
      .output(OrganizationVpcPeeringConnectionDeleteByIdResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putOrganizationOrganizationIdVpcOrganizationVpcIdPeeringConnectionPeeringConnectionIdUserPeerNetworkCidrs:
    t.procedure
      .input(
        v.object({
          organization_id: v.string(),
          organization_vpc_id: v.string(),
          peering_connection_id: v.string(),
        }),
      )
      .output(OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putOrganizationOrganizationIdVpcOrganizationVpcIdUserPeerNetworkCidrs: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        organization_vpc_id: v.string(),
        add: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.object({
                  cidr: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(18)),
                    v.description('IPv4 network range CIDR'),
                  ),
                  peer_cloud_account: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(1024)),
                    v.description(
                      'AWS account ID, GCP project ID, Azure subscription ID of the peered VPC, or string &quot;upcloud&quot; for UpCloud peering connections',
                    ),
                  ),
                  peer_resource_group: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(1024)),
                      v.description('Azure resource group name of the peered VPC'),
                    ),
                  ),
                  peer_vpc: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(1024)),
                    v.description(
                      'AWS VPC ID, GCP VPC network name, Azure Virtual network name of the peered VPC, or UpCloud VPC ID',
                    ),
                  ),
                }),
              ),
              v.maxLength(128),
            ),
            v.description('CIDRs to add using a specific peering connection'),
          ),
        ),
        delete: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.maxLength(128)),
            v.description(
              "Network CIDRs to remove from the VPC's peering connections' user_peer_network_cidrs",
            ),
          ),
        ),
      }),
    )
    .output(OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateV2ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdVpcPeeringConnectionTypes: t.procedure
    .input(v.object({ organization_id: v.string() }))
    .output(OrganizationVpcPeeringConnectionTypesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdVpcOrganizationVpcIdPeeringConnectionsRefresh: t.procedure
    .input(v.object({ organization_id: v.string(), organization_vpc_id: v.string() }))
    .output(OrganizationVpcPeeringConnectionsRefreshResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdDiscoveredOrganizations: t.procedure
    .input(v.object({ organization_id: v.string() }))
    .output(DiscoveredOrganizationListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdConfigAuthentication: t.procedure
    .input(v.object({ organization_id: v.string() }))
    .output(OrganizationAuthenticationConfigGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdConfigAuthentication: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        mcp_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Users can use MCP clients with services and other resources they have access to in this organization.',
            ),
          ),
        ),
        mcp_read_only: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'MCP connections in this organization are restricted to read-only operations.',
            ),
          ),
        ),
        oauth_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Organization users are able to use OAuth authentication.'),
          ),
        ),
        password_auth_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Organization users are able to use password authentication.'),
          ),
        ),
        personal_tokens_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Organization users can use their personal tokens to access the organization through the Aiven API or other applications.',
            ),
          ),
        ),
        personal_tokens_require_allowed_auth_method: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Organization users are able to use personal tokens that were generated from one of the allowed authentication methods.',
            ),
          ),
        ),
        saml_allow_external: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Organization users are able to use SAML authentication of other organizations.',
            ),
          ),
        ),
        saml_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Organization users are able to use SAML authentication.'),
          ),
        ),
        two_factor_required: v.optional(
          v.pipe(
            v.boolean(),
            v.description('2FA is required to access resources in this organization.'),
          ),
        ),
      }),
    )
    .output(OrganizationAuthenticationConfigUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdBillingReport: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        billing_group_name: v.optional(
          v.pipe(v.string(), v.description('Name of the Billing Group to fetch invoice lines for')),
        ),
        ending_date: v.pipe(
          v.string(),
          v.description('Date before which invoice lines should be returned (exclusive)'),
        ),
        service_name: v.optional(
          v.pipe(v.string(), v.description('Name of the service to fetch invoice lines for')),
        ),
        starting_date: v.pipe(
          v.string(),
          v.description('Date after which invoice lines should be returned (inclusive)'),
        ),
      }),
    )
    .output(OrganizationBillingReportReadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationId: t.procedure
    .input(v.object({ organization_id: v.string() }))
    .output(OrganizationGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationId: t.procedure
    .input(v.object({ organization_id: v.string(), recursive: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationId: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(83)),
            v.description('New name of the organization'),
          ),
        ),
        tier: v.optional(
          v.pipe(v.picklist(['business', 'personal']), v.description('An enumeration.')),
        ),
      }),
    )
    .output(OrganizationUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdEventLogsDownload: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        asset_filters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                '\\': v.pipe(
                  v.string(),
                  v.description(
                    'Case-insensitive. Opaque ids must match in full, other values match on any substring. Metadata matches values only, never keys. Must be between 3 and 256 characters. Combination with the other filters narrows the result set.',
                  ),
                ),
                actor: v.pipe(v.string(), v.description('Actor')),
                actor_user_id: v.pipe(v.string(), v.description('Actor User ID')),
                billing_group_id: v.pipe(v.string(), v.description('Billing Group ID')),
                project_id: v.pipe(v.string(), v.description('Project ID')),
                service_id: v.pipe(v.string(), v.description('Service ID')),
                unit_id: v.pipe(v.string(), v.description('Unit ID')),
              }),
            ),
            v.description(
              "Restrict results by asset ID, actor, or a free-text term. Named fields must all match; the '*' key matches a free-text term against several fields at once.",
            ),
          ),
        ),
        event_types: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Restrict results to these event types. 'null' applies no filtering; an empty list returns no events.",
            ),
          ),
        ),
        from_time: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Start of the time window (ISO 8601 UTC). Defaults to 30 days before now.',
            ),
          ),
        ),
        to_time: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'End of the time window (ISO 8601 UTC). If omitted, no upper time bound is applied.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdEventLogs: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        asset_filters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                '\\': v.pipe(
                  v.string(),
                  v.description(
                    'Case-insensitive. Opaque ids must match in full, other values match on any substring. Metadata matches values only, never keys. Must be between 3 and 256 characters. Combination with the other filters narrows the result set.',
                  ),
                ),
                actor: v.pipe(v.string(), v.description('Actor')),
                actor_user_id: v.pipe(v.string(), v.description('Actor User ID')),
                billing_group_id: v.pipe(v.string(), v.description('Billing Group ID')),
                project_id: v.pipe(v.string(), v.description('Project ID')),
                service_id: v.pipe(v.string(), v.description('Service ID')),
                unit_id: v.pipe(v.string(), v.description('Unit ID')),
              }),
            ),
            v.description(
              "Restrict results by asset ID, actor, or a free-text term. Named fields must all match; the '*' key matches a free-text term against several fields at once.",
            ),
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Pagination cursor from a previous response. The cursor already encodes the time range, filters and sort order, so it is mutually exclusive with 'from_time', 'to_time', 'event_types', 'asset_filters' and 'order_by' ('limit' may still be supplied).",
            ),
          ),
        ),
        event_types: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Restrict results to these event types. 'null' applies no filtering; an empty list returns no events.",
            ),
          ),
        ),
        from_time: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Start of the time window (ISO 8601 UTC). Defaults to 30 days before now.',
            ),
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(1000)), 100),
          v.description('Number of entries per page.'),
        ),
        order_by: v.optional(
          v.pipe(
            v.picklist(['create_time:asc', 'create_time:desc']),
            v.description(
              "Sort order in 'column:direction' form. Only 'create_time:asc' and 'create_time:desc' are supported. Defaults to 'create_time:desc'. Mutually exclusive with 'cursor'.",
            ),
          ),
        ),
        to_time: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'End of the time window (ISO 8601 UTC). If omitted, no upper time bound is applied.',
            ),
          ),
        ),
      }),
    )
    .output(OrganizationEventLogsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdGovernanceAccess: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        cursor: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(999))),
        resource_name: v.optional(v.string()),
        owner_user_group_id: v.optional(v.string()),
      }),
    )
    .output(OrganizationGovernanceAccessListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdGovernanceAccess: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        access_data: v.pipe(
          v.object({
            acls: v.pipe(
              v.array(
                v.object({
                  host: v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description('Acl host')),
                  operation: v.pipe(
                    v.picklist(['Read', 'Write']),
                    v.description('An enumeration.'),
                  ),
                  permission_type: v.pipe(v.literal('ALLOW'), v.description('An enumeration.')),
                  resource_name: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(256)),
                    v.description('Acl resource name'),
                  ),
                  resource_type: v.pipe(v.literal('Topic'), v.description('An enumeration.')),
                }),
              ),
              v.description('Acls'),
            ),
            project_name: v.pipe(v.string(), v.description('Project name')),
            service_name: v.pipe(v.string(), v.description('Service name')),
            username: v.pipe(
              v.string(),
              v.description('The service username assigned to the access'),
            ),
          }),
          v.description('access type specific data'),
        ),
        access_name: v.pipe(v.string(), v.description('Label to describe the access')),
        access_type: v.pipe(v.literal('KAFKA'), v.description('An enumeration.')),
        owner_user_group_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(36)),
            v.description('The ID of the group that will own the access'),
          ),
        ),
      }),
    )
    .output(OrganizationGovernanceAccessCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdGovernanceAccessAccessIdCredentials: t.procedure
    .input(v.object({ organization_id: v.string(), access_id: v.string() }))
    .output(OrganizationGovernanceAccessCredentialsGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdGovernanceAccessAccessId: t.procedure
    .input(v.object({ organization_id: v.string(), access_id: v.string() }))
    .output(OrganizationGovernanceAccessGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdGovernanceAccessAccessId: t.procedure
    .input(v.object({ organization_id: v.string(), access_id: v.string() }))
    .output(OrganizationGovernanceAccessDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdConfigApiClientIpAllowlist: t.procedure
    .input(v.object({ organization_id: v.string() }))
    .output(OrganizationIPAllowListGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdConfigApiClientIpAllowlist: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        api_client_ip_allowlist: v.pipe(
          v.array(v.string()),
          v.description('List of allowed IP ranges'),
        ),
        api_client_ip_allowlist_enabled: v.pipe(
          v.boolean(),
          v.description('If the IP allowlist is being enforced for this organization'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdProjects: t.procedure
    .input(v.object({ organization_id: v.string(), billing_group_id: v.optional(v.string()) }))
    .output(OrganizationProjectsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjects: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        base_port: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(10000), v.maxValue(30000)),
            v.description('Valid port number (10000-30000)'),
          ),
        ),
        billing_group_id: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Billing group ID to assign to the project.'),
        ),
        parent_id: v.optional(
          v.pipe(v.string(), v.description('Organization or unit ID to where to move the project')),
        ),
        project_id: v.pipe(v.pipe(v.string(), v.maxCodePoints(63)), v.description('Project ID')),
        tags: v.pipe(
          v.partial(
            v.object({
              ANY: v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Tag value')),
            }),
          ),
          v.description('Tags'),
        ),
        tech_emails: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.object({
                  email: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(254)),
                    v.description('Technical contact email'),
                  ),
                }),
              ),
              v.maxLength(10),
            ),
            v.description('Technical contact emails'),
          ),
        ),
      }),
    )
    .output(OrganizationProjectsCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdProjectProjectId: t.procedure
    .input(v.object({ organization_id: v.string(), project_id: v.string() }))
    .output(OrganizationProjectsGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdProjectProjectId: t.procedure
    .input(v.object({ organization_id: v.string(), project_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdProjectProjectId: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        project_id: v.string(),
        base_port: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(10000), v.maxValue(30000)),
            v.description('Valid port number (10000-30000)'),
          ),
        ),
        billing_group_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description(
              "Billing group ID to assign to the project. It's required when moving projects between organizations",
            ),
          ),
        ),
        parent_id: v.optional(
          v.pipe(v.string(), v.description('Organization or unit ID to where to move the project')),
        ),
        project_name: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(63)), v.description('Project name')),
        ),
        tags: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ANY: v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('Tag value')),
              }),
            ),
            v.description('Tags'),
          ),
        ),
        tech_emails: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.object({
                  email: v.pipe(
                    v.pipe(v.string(), v.maxCodePoints(254)),
                    v.description('Technical contact email'),
                  ),
                }),
              ),
              v.maxLength(10),
            ),
            v.description('Technical contact emails'),
          ),
        ),
      }),
    )
    .output(OrganizationProjectsUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjectProjectIdServiceServiceIdLogsCounts: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        project_id: v.string(),
        service_id: v.string(),
        build_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.codePoints(36)),
            v.description(
              'Filter to entries of a specific application build. Only supported for application services. Only build logs carry a build ID, so when log_type is omitted, the filter alone selects build logs. Cannot be combined with log_type application-run.',
            ),
          ),
        ),
        component: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description("Filter to entries from this component, as in the entries' 'component'."),
          ),
        ),
        from_time: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Start of the time window (ISO 8601 UTC). Cannot be in the future. Defaults to one hour before 'to_time' when set, otherwise one hour before now.",
            ),
          ),
        ),
        hostname: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description(
              "Filter to entries from the node with this hostname, as in the entries' 'hostname'.",
            ),
          ),
        ),
        interval_seconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(86400)),
            v.description(
              'Width of each time bucket in seconds, from 1 to 86400. Defaults to the time window split into 24 buckets, rounded up to whole seconds. A time window needing more than 300 buckets is rejected.',
            ),
          ),
        ),
        log_type: v.optional(
          v.pipe(
            v.picklist(['application-build', 'application-run']),
            v.description(
              'Values of the log_type filter on the project-level and organization-level service logs APIs.',
            ),
          ),
        ),
        node_role: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description(
              "Filter to entries from nodes with this role, as in the entries' 'metadata.node_role'.",
            ),
          ),
        ),
        severity: v.optional(
          v.pipe(
            v.picklist([
              'emergency',
              'alert',
              'critical',
              'error',
              'warning',
              'notice',
              'info',
              'debug',
            ]),
            v.description('Filter to entries with severity at least as severe as this value.'),
          ),
        ),
        to_time: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'End of the time window (ISO 8601 UTC). A later time than now is treated as now. Defaults to now.',
            ),
          ),
        ),
      }),
    )
    .output(OrganizationServiceLogCountsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjectProjectIdServiceServiceIdLogs: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        project_id: v.string(),
        service_id: v.string(),
        build_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.codePoints(36)),
            v.description(
              'Filter to entries of a specific application build. Only supported for application services. Only build logs carry a build ID, so when log_type is omitted, the filter alone selects build logs. Cannot be combined with log_type application-run.',
            ),
          ),
        ),
        component: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description("Filter to entries from this component, as in the entries' 'component'."),
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Pagination cursor from a previous response. The cursor already encodes the time range, filters and sort order, so it is mutually exclusive with 'from_time', 'to_time', 'severity', 'log_type', 'build_id', 'hostname', 'node_role', 'component' and 'order_by' ('limit' may still be supplied).",
            ),
          ),
        ),
        from_time: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Start of the time window (ISO 8601 UTC). Cannot be in the future. Defaults to one hour before 'to_time' when set, otherwise one hour before now.",
            ),
          ),
        ),
        hostname: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description(
              "Filter to entries from the node with this hostname, as in the entries' 'hostname'.",
            ),
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(1000)), 100),
          v.description('Number of entries per page.'),
        ),
        log_type: v.optional(
          v.pipe(
            v.picklist(['application-build', 'application-run']),
            v.description(
              'Values of the log_type filter on the project-level and organization-level service logs APIs.',
            ),
          ),
        ),
        node_role: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description(
              "Filter to entries from nodes with this role, as in the entries' 'metadata.node_role'.",
            ),
          ),
        ),
        order_by: v.optional(
          v.pipe(
            v.picklist(['log_time:asc', 'log_time:desc']),
            v.description(
              "Sort order in 'column:direction' form. Only 'log_time:asc' and 'log_time:desc' are supported. Defaults to 'log_time:desc'. Mutually exclusive with 'cursor'.",
            ),
          ),
        ),
        severity: v.optional(
          v.pipe(
            v.picklist([
              'emergency',
              'alert',
              'critical',
              'error',
              'warning',
              'notice',
              'info',
              'debug',
            ]),
            v.description('Filter to entries with severity at least as severe as this value.'),
          ),
        ),
        to_time: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'End of the time window (ISO 8601 UTC). A later time than now is treated as now. Defaults to now.',
            ),
          ),
        ),
      }),
    )
    .output(OrganizationServiceLogsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdInvitationUserEmail: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        user_email: v.string(),
        action: v.pipe(
          v.optional(v.literal('accept'), 'accept'),
          v.description('Action to be performed on the invitation'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdInvitationUserEmail: t.procedure
    .input(v.object({ organization_id: v.string(), user_email: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdInvitation: t.procedure
    .input(v.object({ organization_id: v.string() }))
    .output(OrganizationUserInvitationsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdInvitation: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        user_email: v.pipe(v.pipe(v.string(), v.maxCodePoints(254)), v.description('User Email')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjectProjectIdEventLogsDownload: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        project_id: v.string(),
        asset_filters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                '\\': v.pipe(
                  v.string(),
                  v.description(
                    'Case-insensitive. Opaque ids must match in full, other values match on any substring. Metadata matches values only, never keys. Must be between 3 and 256 characters. Combination with the other filters narrows the result set.',
                  ),
                ),
                actor: v.pipe(v.string(), v.description('Actor')),
                actor_user_id: v.pipe(v.string(), v.description('Actor User ID')),
                service_id: v.pipe(v.string(), v.description('Service ID')),
              }),
            ),
            v.description(
              "Restrict results by asset ID, actor, or a free-text term. Named fields must all match; the '*' key matches a free-text term against several fields at once.",
            ),
          ),
        ),
        event_types: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Restrict results to these event types. 'null' applies no filtering; an empty list returns no events.",
            ),
          ),
        ),
        from_time: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Start of the time window (ISO 8601 UTC). Defaults to 30 days before now.',
            ),
          ),
        ),
        to_time: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'End of the time window (ISO 8601 UTC). If omitted, no upper time bound is applied.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjectProjectIdEventLogs: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        project_id: v.string(),
        asset_filters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                '\\': v.pipe(
                  v.string(),
                  v.description(
                    'Case-insensitive. Opaque ids must match in full, other values match on any substring. Metadata matches values only, never keys. Must be between 3 and 256 characters. Combination with the other filters narrows the result set.',
                  ),
                ),
                actor: v.pipe(v.string(), v.description('Actor')),
                actor_user_id: v.pipe(v.string(), v.description('Actor User ID')),
                service_id: v.pipe(v.string(), v.description('Service ID')),
              }),
            ),
            v.description(
              "Restrict results by asset ID, actor, or a free-text term. Named fields must all match; the '*' key matches a free-text term against several fields at once.",
            ),
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Pagination cursor from a previous response. The cursor already encodes the time range, filters and sort order, so it is mutually exclusive with 'from_time', 'to_time', 'event_types', 'asset_filters' and 'order_by' ('limit' may still be supplied).",
            ),
          ),
        ),
        event_types: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Restrict results to these event types. 'null' applies no filtering; an empty list returns no events.",
            ),
          ),
        ),
        from_time: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Start of the time window (ISO 8601 UTC). Defaults to 30 days before now.',
            ),
          ),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(1000)), 100),
          v.description('Number of entries per page.'),
        ),
        order_by: v.optional(
          v.pipe(
            v.picklist(['create_time:asc', 'create_time:desc']),
            v.description(
              "Sort order in 'column:direction' form. Only 'create_time:asc' and 'create_time:desc' are supported. Defaults to 'create_time:desc'. Mutually exclusive with 'cursor'.",
            ),
          ),
        ),
        to_time: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'End of the time window (ISO 8601 UTC). If omitted, no upper time bound is applied.',
            ),
          ),
        ),
      }),
    )
    .output(ProjectEventLogsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdApplicationVcsIntegrations: t.procedure
    .input(v.object({ organization_id: v.string() }))
    .output(VcsIntegrationListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdApplicationVcsIntegrationsVcsIntegrationIdRepositoriesRemoteRepositoryIdBranches:
    t.procedure
      .input(
        v.object({
          organization_id: v.string(),
          vcs_integration_id: v.string(),
          remote_repository_id: v.string(),
          cursor: v.optional(v.string()),
          limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(100))),
        }),
      )
      .output(VcsIntegrationRepositoryBranchListResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdApplicationVcsIntegrationsVcsIntegrationIdRepositoriesRemoteRepositoryIdRefsCommitShaContainerManifestFiles:
    t.procedure
      .input(
        v.object({
          organization_id: v.string(),
          vcs_integration_id: v.string(),
          remote_repository_id: v.string(),
          commit_sha: v.string(),
        }),
      )
      .output(VcsIntegrationRepositoryContainerManifestFilesListResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postOrganizationOrganizationIdApplicationVcsIntegrationsVcsIntegrationIdRepositoriesRemoteRepositoryIdRefsCommitShaScanContainerManifest:
    t.procedure
      .input(
        v.object({
          organization_id: v.string(),
          vcs_integration_id: v.string(),
          remote_repository_id: v.string(),
          commit_sha: v.string(),
          branch: v.pipe(v.string(), v.description('Branch name')),
          file_path: v.pipe(v.string(), v.description('File path')),
          repository_url: v.pipe(v.string(), v.description('Repository URL')),
        }),
      )
      .output(VcsIntegrationRepositoryFileScanResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdApplicationVcsIntegrationsVcsIntegrationIdRepositories: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        vcs_integration_id: v.string(),
        cursor: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(100))),
        search: v.optional(v.pipe(v.string(), v.maxCodePoints(256))),
      }),
    )
    .output(VcsIntegrationRepositoryListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdPermissionsResourceTypeResourceId: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        resource_type: v.picklist(['project', 'organization', 'organization_unit']),
        resource_id: v.string(),
      }),
    )
    .output(PermissionsGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdPermissionsResourceTypeResourceId: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        resource_type: v.picklist(['project', 'organization', 'organization_unit']),
        resource_id: v.string(),
        permissions: v.pipe(
          v.array(
            v.object({
              permissions: v.pipe(v.array(v.string()), v.description('List of roles')),
              principal_id: v.pipe(v.string(), v.description('ID of the principal')),
              principal_type: v.pipe(
                v.picklist(['user', 'user_group']),
                v.description('An enumeration.'),
              ),
            }),
          ),
          v.description('List of roles to set'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdPermissionsResourceTypeResourceId: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        resource_type: v.picklist(['project', 'organization', 'organization_unit']),
        resource_id: v.string(),
        operation: v.pipe(
          v.optional(v.picklist(['grant', 'set', 'revoke']), 'set'),
          v.description('An enumeration.'),
        ),
        permissions: v.pipe(
          v.array(
            v.object({
              permissions: v.pipe(v.array(v.string()), v.description('List of roles')),
              principal_id: v.pipe(v.string(), v.description('ID of the principal')),
              principal_type: v.pipe(
                v.picklist(['user', 'user_group']),
                v.description('An enumeration.'),
              ),
            }),
          ),
          v.description('List of roles to adjust'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdProjectProjectManagedAgentsAgent: t.procedure
    .input(v.object({ organization_id: v.string(), project: v.string() }))
    .output(ManagedAgentsAgentListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjectProjectManagedAgentsAgent: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        project: v.string(),
        environment: v.optional(
          v.pipe(
            v.string(),
            v.description("Ignored today; the project's environment is resolved server-side."),
          ),
        ),
        model: v.pipe(v.string(), v.description('LLM model handle')),
        name: v.pipe(v.string(), v.description('Agent name')),
        system_instructions: v.optional(
          v.pipe(v.string(), v.description('System instructions for the agent')),
        ),
        tool_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Tool IDs to attach (from MCP integration tools)'),
          ),
        ),
      }),
    )
    .output(ManagedAgentsAgentCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSchedule: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        project: v.string(),
        agent_id: v.string(),
        cron_expr: v.pipe(v.string(), v.description('Cron expression (5-field)')),
        enabled: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether the schedule starts active'),
        ),
        environment: v.optional(
          v.pipe(
            v.string(),
            v.description("Ignored today; the project's environment is resolved server-side."),
          ),
        ),
        name: v.pipe(v.string(), v.description('Schedule name')),
        prompt: v.pipe(v.string(), v.description('Prompt sent to the agent on each run')),
        timezone: v.pipe(v.optional(v.string(), 'UTC'), v.description('IANA timezone')),
      }),
    )
    .output(ManagedAgentsAgentScheduleCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdScheduleScheduleId:
    t.procedure
      .input(
        v.object({
          organization_id: v.string(),
          project: v.string(),
          agent_id: v.string(),
          schedule_id: v.string(),
          cron_expr: v.optional(v.pipe(v.string(), v.description('Updated cron expression'))),
          enabled: v.optional(v.pipe(v.boolean(), v.description('Enable or disable the schedule'))),
          environment: v.optional(
            v.pipe(
              v.string(),
              v.description("Ignored today; the project's environment is resolved server-side."),
            ),
          ),
          name: v.optional(v.pipe(v.string(), v.description('Updated schedule name'))),
          prompt: v.optional(v.pipe(v.string(), v.description('Updated prompt'))),
          timezone: v.optional(v.pipe(v.string(), v.description('Updated IANA timezone'))),
        }),
      )
      .output(ManagedAgentsAgentScheduleUpdateResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentId: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        project: v.string(),
        agent_id: v.string(),
        environment: v.optional(
          v.pipe(
            v.string(),
            v.description("Ignored today; the project's environment is resolved server-side."),
          ),
        ),
        model: v.optional(v.pipe(v.string(), v.description('Updated model handle'))),
        name: v.optional(v.pipe(v.string(), v.description('Updated agent name'))),
        system_instructions: v.optional(
          v.pipe(v.string(), v.description('Updated system instructions')),
        ),
        tool_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Updated tool IDs to attach (from MCP integration tools)'),
          ),
        ),
      }),
    )
    .output(ManagedAgentsAgentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjectProjectManagedAgentsEnvironmentEnvironmentIntegration:
    t.procedure
      .input(
        v.object({
          organization_id: v.string(),
          project: v.string(),
          environment: v.string(),
          catalog_type: v.pipe(v.string(), v.description('Catalog integration type identifier')),
          credentials: v.optional(
            v.pipe(
              v.partial(v.object({ ANY: v.pipe(v.string(), v.description('Credential value')) })),
              v.description('Credential values keyed by catalog field name'),
            ),
          ),
          custom_url: v.optional(
            v.pipe(
              v.string(),
              v.description('Custom MCP server URL (for non-catalog integrations)'),
            ),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(64)),
            v.description('Unique instance name'),
          ),
          read_only: v.pipe(v.optional(v.boolean(), true), v.description('Read-only mode')),
        }),
      )
      .output(ManagedAgentsEnvIntegrationCreateResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdProjectProjectManagedAgentsIntegrationCatalog: t.procedure
    .input(v.object({ organization_id: v.string(), project: v.string() }))
    .output(ManagedAgentsIntegrationCatalogResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSessionSessionIdMessage:
    t.procedure
      .input(
        v.object({
          organization_id: v.string(),
          project: v.string(),
          agent_id: v.string(),
          session_id: v.string(),
        }),
      )
      .output(ManagedAgentsMessageListResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSessionSessionIdMessage:
    t.procedure
      .input(
        v.object({
          organization_id: v.string(),
          project: v.string(),
          agent_id: v.string(),
          session_id: v.string(),
          environment: v.optional(
            v.pipe(
              v.string(),
              v.description("Ignored today; the project's environment is resolved server-side."),
            ),
          ),
          message: v.pipe(v.string(), v.description('User message text')),
          stream: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Stream the response as Server-Sent Events'),
          ),
        }),
      )
      .output(ManagedAgentsMessageSendResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSession: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        project: v.string(),
        agent_id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
      }),
    )
    .output(ManagedAgentsSessionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSession: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        project: v.string(),
        agent_id: v.string(),
        environment: v.optional(
          v.pipe(
            v.string(),
            v.description("Ignored today; the project's environment is resolved server-side."),
          ),
        ),
      }),
    )
    .output(ManagedAgentsSessionCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUpgradePipelineSteps: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        cursor: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(999))),
        source_project_name: v.optional(v.pipe(v.string(), v.maxCodePoints(63))),
        source_service_name: v.optional(v.pipe(v.string(), v.maxCodePoints(36))),
        destination_project_name: v.optional(v.pipe(v.string(), v.maxCodePoints(63))),
        destination_service_name: v.optional(v.pipe(v.string(), v.maxCodePoints(36))),
      }),
    )
    .output(UpgradePipelineStepListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdUpgradePipelineSteps: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        auto_validation_delay_days: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('Days before automatic validation (defaults to 7)'),
          ),
        ),
        destination_project_name: v.pipe(v.string(), v.description('Destination project name')),
        destination_service_name: v.pipe(v.string(), v.description('Destination service name')),
        source_project_name: v.pipe(v.string(), v.description('Source project name')),
        source_service_name: v.pipe(v.string(), v.description('Source service name')),
      }),
    )
    .output(UpgradePipelineStepCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUpgradePipelineStepsStepId: t.procedure
    .input(v.object({ organization_id: v.string(), step_id: v.pipe(v.string(), v.codePoints(36)) }))
    .output(UpgradePipelineStepGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdUpgradePipelineStepsStepId: t.procedure
    .input(v.object({ organization_id: v.string(), step_id: v.pipe(v.string(), v.codePoints(36)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdUpgradePipelineStepsStepId: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        step_id: v.pipe(v.string(), v.codePoints(36)),
        auto_validation_delay_days: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('Days before automatic validation'),
          ),
        ),
      }),
    )
    .output(UpgradePipelineStepUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUserMemberUserIdUserGroups: t.procedure
    .input(v.object({ organization_id: v.string(), member_user_id: v.string() }))
    .output(OrganizationMemberGroupsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUserMemberUserIdPermissions: t.procedure
    .input(v.object({ organization_id: v.string(), member_user_id: v.string() }))
    .output(OrganizationMemberPermissionsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUserMemberUserIdAuthenticationMethods: t.procedure
    .input(v.object({ organization_id: v.string(), member_user_id: v.string() }))
    .output(OrganizationUserAuthenticationMethodsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUserMemberUserId: t.procedure
    .input(v.object({ organization_id: v.string(), member_user_id: v.string() }))
    .output(OrganizationUserGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdUserMemberUserId: t.procedure
    .input(v.object({ organization_id: v.string(), member_user_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdUserMemberUserId: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        member_user_id: v.string(),
        city: v.optional(v.pipe(v.pipe(v.string(), v.maxCodePoints(512)), v.description('City'))),
        country: v.optional(v.pipe(v.string(), v.description('Country'))),
        department: v.optional(v.pipe(v.string(), v.description('Department'))),
        is_super_admin: v.optional(
          v.pipe(v.boolean(), v.description('Alters super admin state of the organization user')),
        ),
        job_title: v.optional(v.pipe(v.string(), v.description('Job Title'))),
        real_name: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(256)), v.description('Real Name')),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['active', 'deactivated', 'deleted']),
            v.description('An enumeration.'),
          ),
        ),
      }),
    )
    .output(OrganizationUserUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUser: t.procedure
    .input(
      v.object({ organization_id: v.string(), include_application_users: v.optional(v.boolean()) }),
    )
    .output(OrganizationUserListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdUserMemberUserIdResetPassword: t.procedure
    .input(v.object({ organization_id: v.string(), member_user_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdUserMemberUserIdAccessTokenTokenPrefix: t.procedure
    .input(
      v.object({
        organization_id: v.string(),
        member_user_id: v.string(),
        token_prefix: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUserMemberUserIdAccessTokens: t.procedure
    .input(v.object({ organization_id: v.string(), member_user_id: v.string() }))
    .output(OrganizationUserTokensListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
