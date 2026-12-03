import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        organization_id: z.string(),
        default_key_budget: z
          .object({})
          .meta({ description: 'Caps on each key without its own, unless left as they are' })
          .exactOptional(),
        default_owner_budget: z
          .object({})
          .meta({
            description: 'Caps on each key owner without their own, unless left as they are',
          })
          .exactOptional(),
        default_project_budget: z
          .object({})
          .meta({ description: 'Caps on each project without its own, unless left as they are' })
          .exactOptional(),
        organization_budget: z
          .object({})
          .meta({ description: "Caps on the whole organization's spend, unless left as they are" })
          .exactOptional(),
      }),
    )
    .output(AIGatewayOrganizationBudgetSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdAiGatewayBudgets: t.procedure
    .input(z.object({ organization_id: z.string() }))
    .output(AIGatewayOrganizationBudgetsGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdAiGatewayKeysBudgets: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        key_ids: z
          .array(z.string())
          .min(1)
          .max(500)
          .meta({ description: 'Keys to update, unless owner_user_id is given' })
          .exactOptional(),
        owner_user_id: z
          .string()
          .min(1)
          .max(20)
          .meta({ description: 'Update every key of this owner instead' })
          .exactOptional(),
      }),
    )
    .output(AIGatewayOrganizationKeyBudgetsUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdAiGatewayKeys: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        project_name: z.string().exactOptional(),
        owner_user_id: z.string().exactOptional(),
        owner_type: z.enum(['human', 'application_user']).exactOptional(),
        include_revoked: z.boolean().exactOptional(),
        include_expired: z.boolean().exactOptional(),
      }),
    )
    .output(AIGatewayOrganizationKeyListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdAiGatewayOwnerOwnerUserIdBudget: t.procedure
    .input(z.object({ organization_id: z.string(), owner_user_id: z.string() }))
    .output(AIGatewayOrganizationOwnerBudgetSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdApplicationUsersUserIdAccessTokens: t.procedure
    .input(z.object({ organization_id: z.string(), user_id: z.string() }))
    .output(ApplicationUserAccessTokensListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdApplicationUsersUserIdAccessTokens: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        user_id: z.string(),
        description: z.string().max(1000).meta({ description: 'Description' }),
        extend_when_used: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Extend token expiration time when token is used. Only applicable if max_age_seconds is specified.',
          })
          .exactOptional(),
        ip_allowlist: z
          .array(z.string())
          .max(100)
          .meta({ description: 'List of allowed IP ranges' })
          .exactOptional(),
        max_age_seconds: z
          .int()
          .min(600)
          .max(315360000)
          .meta({
            description:
              'Time the token remains valid since creation (or since last use if extend_when_used is true)',
          })
          .exactOptional(),
        scopes: z
          .array(z.string())
          .max(100)
          .meta({ description: 'Scopes this token is restricted to if specified' })
          .exactOptional(),
      }),
    )
    .output(ApplicationUserAccessTokenCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdApplicationUsersUserIdAccessTokensTokenPrefix: t.procedure
    .input(z.object({ organization_id: z.string(), user_id: z.string(), token_prefix: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdApplicationUsers: t.procedure
    .input(z.object({ organization_id: z.string() }))
    .output(ApplicationUsersListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdApplicationUsers: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        is_super_admin: z
          .boolean()
          .meta({ description: 'Alters super admin state of the organization application user' })
          .exactOptional(),
        name: z.string().meta({ description: 'Name' }),
      }),
    )
    .output(ApplicationUserCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdApplicationUsersUserId: t.procedure
    .input(z.object({ organization_id: z.string(), user_id: z.string() }))
    .output(ApplicationUserGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdApplicationUsersUserId: t.procedure
    .input(z.object({ organization_id: z.string(), user_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdApplicationUsersUserId: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        user_id: z.string(),
        is_super_admin: z
          .boolean()
          .meta({ description: 'Alters super admin state of the organization application user' })
          .exactOptional(),
        name: z.string().meta({ description: 'Name' }),
      }),
    )
    .output(ApplicationUserUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdAuthenticationMethodsAuthenticationMethodIdDomains: t.procedure
    .input(z.object({ organization_id: z.string(), authentication_method_id: z.string() }))
    .output(OrganizationAuthDomainListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdAuthenticationMethodsAuthenticationMethodIdDomains: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        authentication_method_id: z.string(),
        domain_id: z.string().meta({ description: 'ID of the domain' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdAuthenticationMethodsAuthenticationMethodIdDomainsDomainId:
    t.procedure
      .input(
        z.object({
          organization_id: z.string(),
          authentication_method_id: z.string(),
          domain_id: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdBillingGroupBillingGroupIdFeeBreakdown: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        billing_group_id: z.string(),
        since: z.string().exactOptional(),
      }),
    )
    .output(BillingGroupFeeBreakdownAggregateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBillingGroupBillingGroupIdFeeBreakdownDownload: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        billing_group_id: z.string(),
        since: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdAddresses: t.procedure
    .input(z.object({ organization_id: z.string() }))
    .output(OrganizationAddressListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdAddresses: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        address_lines: z.array(z.string()).min(1).max(3).meta({ description: 'Address lines' }),
        city: z.string().max(50).meta({ description: 'City' }),
        country_code: z.string().max(2).meta({ description: 'Country Code' }),
        name: z.string().min(1).max(83).meta({ description: 'Name' }),
        state: z.string().max(30).meta({ description: 'State' }).exactOptional(),
        zip_code: z.string().max(36).meta({ description: 'Zip Code' }).exactOptional(),
      }),
    )
    .output(OrganizationAddressCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdAddressAddressId: t.procedure
    .input(z.object({ organization_id: z.string(), address_id: z.string() }))
    .output(OrganizationAddressGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdAddressAddressId: t.procedure
    .input(z.object({ organization_id: z.string(), address_id: z.string() }))
    .output(OrganizationAddressDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdAddressAddressId: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        address_id: z.string(),
        address_lines: z
          .array(z.string())
          .min(1)
          .max(3)
          .meta({ description: 'Address lines' })
          .exactOptional(),
        city: z.string().max(50).meta({ description: 'City' }).exactOptional(),
        country_code: z.string().max(2).meta({ description: 'Country Code' }).exactOptional(),
        name: z.string().min(1).max(83).meta({ description: 'Name' }).exactOptional(),
        state: z.string().max(30).meta({ description: 'State' }).exactOptional(),
        zip_code: z.string().max(36).meta({ description: 'Zip Code' }).exactOptional(),
      }),
    )
    .output(OrganizationAddressUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdCustomCloudEnvironments: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        cloud_provider: z
          .enum(['aws', 'azure', 'google', 'oracle'])
          .meta({ description: 'Cloud provider for the BYOC cloud' }),
        cloud_region: z.string().max(32).meta({ description: 'Cloud region for the BYOC cloud' }),
        contact_emails: z
          .array(
            z.object({
              email: z.string().max(254).meta({ description: 'User email address' }),
              real_name: z
                .string()
                .max(256)
                .meta({ description: 'User real name' })
                .exactOptional(),
              role: z.string().max(256).meta({ description: 'Role of this user' }).exactOptional(),
            }),
          )
          .max(10)
          .meta({ description: 'Email addresses for notifications and alerts for this BYOC cloud' })
          .exactOptional(),
        deployment_model: z
          .enum([
            'direct_ipsec_ingress',
            'ipsec_ingress',
            'standard',
            'standard_public',
            'pci_dss',
            'hipaa',
          ])
          .meta({ description: 'Deployment model for the BYOC cloud' }),
        display_name: z.string().max(64).meta({ description: 'Short name for this BYOC cloud' }),
        reserved_cidr: z
          .string()
          .max(18)
          .meta({
            description: 'CIDR range reserved for Aiven provisioned networks in the BYOC cloud',
          }),
        tags: z.object({}).meta({ description: 'Set of resource tags' }).exactOptional(),
      }),
    )
    .output(CustomCloudEnvironmentCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentId: t.procedure
    .input(z.object({ organization_id: z.string(), custom_cloud_environment_id: z.string() }))
    .output(CustomCloudEnvironmentGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentId: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        custom_cloud_environment_id: z.string(),
        aws_iam_role_arn: z
          .string()
          .max(2048)
          .meta({ description: 'Amazon Resource Name' })
          .exactOptional(),
        azure_subscription_id: z
          .string()
          .max(36)
          .meta({
            description:
              "UUID identifying the customer's Azure subscription where BYOC infrastructure is deployed.",
          })
          .exactOptional(),
        azure_tenant_id: z
          .string()
          .max(36)
          .meta({
            description:
              "Entra ID tenant ID of the customer's directory where the Aiven CCE enterprise application is installed.",
          })
          .exactOptional(),
        cloud_provider: z
          .enum(['aws', 'azure', 'google', 'oracle'])
          .meta({ description: 'Cloud provider for the BYOC cloud' })
          .exactOptional(),
        cloud_region: z
          .string()
          .max(32)
          .meta({ description: 'Cloud region for the BYOC cloud' })
          .exactOptional(),
        contact_emails: z
          .array(
            z.object({
              email: z.string().max(254).meta({ description: 'User email address' }),
              real_name: z
                .string()
                .max(256)
                .meta({ description: 'User real name' })
                .exactOptional(),
              role: z.string().max(256).meta({ description: 'Role of this user' }).exactOptional(),
            }),
          )
          .min(1)
          .max(10)
          .meta({ description: 'Email addresses for notifications and alerts for this BYOC cloud' })
          .exactOptional(),
        deployment_model: z
          .enum([
            'direct_ipsec_ingress',
            'ipsec_ingress',
            'standard',
            'standard_public',
            'pci_dss',
            'hipaa',
          ])
          .meta({ description: 'Deployment model for the BYOC cloud' })
          .exactOptional(),
        display_name: z
          .string()
          .max(64)
          .meta({ description: 'Short name for this BYOC cloud' })
          .exactOptional(),
        google_privilege_bearing_service_account_id: z
          .string()
          .max(311)
          .meta({ description: 'Google account identifier' })
          .exactOptional(),
        oracle_compartment_id: z
          .string()
          .max(2048)
          .meta({
            description:
              "Used to uniquely identify an asset in Oracle's cloud. May refer to a range of object types including instance, tenancy, subnet and more.",
          })
          .exactOptional(),
        reserved_cidr: z
          .string()
          .max(18)
          .meta({
            description: 'CIDR range reserved for Aiven provisioned networks in the BYOC cloud',
          })
          .exactOptional(),
        tags: z.object({}).meta({ description: 'Set of resource tags' }).exactOptional(),
      }),
    )
    .output(CustomCloudEnvironmentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentId: t.procedure
    .input(z.object({ organization_id: z.string(), custom_cloud_environment_id: z.string() }))
    .output(CustomCloudEnvironmentDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentIdPermissions:
    t.procedure
      .input(z.object({ organization_id: z.string(), custom_cloud_environment_id: z.string() }))
      .output(CustomCloudEnvironmentPermissionsGetResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentIdPermissions:
    t.procedure
      .input(
        z.object({
          organization_id: z.string(),
          custom_cloud_environment_id: z.string(),
          accounts: z.array(z.string()).min(0).max(1000).meta({ description: 'Accounts' }),
          projects: z.array(z.string()).min(0).max(1000).meta({ description: 'Projects' }),
        }),
      )
      .output(CustomCloudEnvironmentPermissionsSetResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postOrganizationOrganizationIdCustomCloudEnvironmentsCustomCloudEnvironmentIdProvision:
    t.procedure
      .input(
        z.object({
          organization_id: z.string(),
          custom_cloud_environment_id: z.string(),
          aws_iam_role_arn: z
            .string()
            .max(2048)
            .meta({ description: 'Amazon Resource Name' })
            .exactOptional(),
          azure_subscription_id: z
            .string()
            .max(36)
            .meta({
              description:
                "UUID identifying the customer's Azure subscription where BYOC infrastructure is deployed.",
            })
            .exactOptional(),
          azure_tenant_id: z
            .string()
            .max(36)
            .meta({
              description:
                "Entra ID tenant ID of the customer's directory where the Aiven CCE enterprise application is installed.",
            })
            .exactOptional(),
          google_privilege_bearing_service_account_id: z
            .string()
            .max(311)
            .meta({ description: 'Google account identifier' })
            .exactOptional(),
          oracle_compartment_id: z
            .string()
            .max(2048)
            .meta({
              description:
                "Used to uniquely identify an asset in Oracle's cloud. May refer to a range of object types including instance, tenancy, subnet and more.",
            })
            .exactOptional(),
        }),
      )
      .output(CustomCloudEnvironmentProvisionResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdDomains: t.procedure
    .input(z.object({ organization_id: z.string() }))
    .output(OrganizationDomainsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdDomains: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        domain_name: z.string().meta({ description: 'Name of the domain to be added' }),
        verification_type: z
          .enum(['dns', 'http'])
          .meta({ description: 'An enumeration.' })
          .exactOptional(),
      }),
    )
    .output(OrganizationDomainAddResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdDomainsDomainId: t.procedure
    .input(z.object({ organization_id: z.string(), domain_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdDomainsDomainId: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        domain_id: z.string(),
        verification_type: z
          .enum(['dns', 'http'])
          .meta({ description: 'An enumeration.' })
          .exactOptional(),
      }),
    )
    .output(OrganizationDomainUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdDomainsDomainIdVerify: t.procedure
    .input(z.object({ organization_id: z.string(), domain_id: z.string() }))
    .output(OrganizationDomainVerifyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUserGroups: t.procedure
    .input(z.object({ organization_id: z.string() }))
    .output(UserGroupsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdUserGroups: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        description: z.string().max(4096).meta({ description: 'Description' }),
        user_group_name: z.string().max(128).meta({ description: 'User Group Name' }),
      }),
    )
    .output(UserGroupCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUserGroupsUserGroupId: t.procedure
    .input(z.object({ organization_id: z.string(), user_group_id: z.string() }))
    .output(UserGroupGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdUserGroupsUserGroupId: t.procedure
    .input(z.object({ organization_id: z.string(), user_group_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdUserGroupsUserGroupId: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        user_group_id: z.string(),
        description: z.string().max(4096).meta({ description: 'Description' }).exactOptional(),
        user_group_name: z
          .string()
          .max(128)
          .meta({ description: 'User Group Name' })
          .exactOptional(),
      }),
    )
    .output(UserGroupUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUserGroupsUserGroupIdMembers: t.procedure
    .input(z.object({ organization_id: z.string(), user_group_id: z.string() }))
    .output(UserGroupMemberListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdUserGroupsUserGroupIdMembers: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        user_group_id: z.string(),
        member_ids: z
          .array(z.string())
          .max(1024)
          .meta({ description: 'List of user IDs to apply the operation on' }),
        operation: z
          .enum(['add_members', 'remove_members'])
          .meta({ description: 'An enumeration.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomConnectors: t.procedure
    .input(z.object({ organization_id: z.string(), plugin_name: z.string().exactOptional() }))
    .output(KafkaConnectCustomConnectorsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginClassesPluginClassName: t.procedure
    .input(z.object({ organization_id: z.string(), plugin_class_name: z.string() }))
    .output(KafkaConnectCustomPluginClassGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdKafkaConnectCustomPluginClassesPluginClassName: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        plugin_class_name: z.string(),
        author: z.string().max(256).meta({ description: 'Plugin author.' }).exactOptional(),
        description: z
          .string()
          .max(256)
          .meta({ description: 'Optional user-provided description of the plugin class.' })
          .exactOptional(),
        doc_url: z
          .string()
          .max(2048)
          .meta({ description: 'URL to the plugin class documentation.' })
          .exactOptional(),
        title: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'Human-readable plugin class title.' })
          .exactOptional(),
      }),
    )
    .output(KafkaConnectCustomPluginClassUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginClasses: t.procedure
    .input(z.object({ organization_id: z.string() }))
    .output(KafkaConnectCustomPluginClassListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginsPluginNameClasses: t.procedure
    .input(z.object({ organization_id: z.string(), plugin_name: z.string() }))
    .output(KafkaConnectCustomPluginClassListByNameResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginsPluginName: t.procedure
    .input(z.object({ organization_id: z.string(), plugin_name: z.string() }))
    .output(KafkaConnectCustomPluginGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdKafkaConnectCustomPluginsPluginName: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        plugin_name: z.string(),
        plugin_description: z
          .string()
          .max(256)
          .meta({
            description:
              'Optional human-readable description of the plugin (applies to all versions).',
          })
          .exactOptional(),
      }),
    )
    .output(KafkaConnectCustomPluginUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdKafkaConnectCustomPluginsPluginName: t.procedure
    .input(z.object({ organization_id: z.string(), plugin_name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginFilesPluginFileIdClasses: t.procedure
    .input(z.object({ organization_id: z.string(), plugin_file_id: z.string() }))
    .output(KafkaConnectCustomPluginFileClassListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginFiles: t.procedure
    .input(z.object({ organization_id: z.string() }))
    .output(KafkaConnectCustomPluginFileListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdKafkaConnectCustomPluginFiles: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        content_type: z
          .enum(['application/java-archive', 'application/zip'])
          .meta({
            description:
              "MIME type of the plugin file being uploaded. Use 'application/java-archive' for a single JAR file or 'application/zip' for a ZIP plugin bundle. Defaults to 'application/java-archive' when omitted.",
          })
          .exactOptional(),
        file_description: z
          .string()
          .max(256)
          .meta({
            description: 'Optional human-readable change notes specific to this plugin version.',
          })
          .exactOptional(),
        plugin_description: z
          .string()
          .max(256)
          .meta({
            description:
              'Optional human-readable description of the plugin (applies to all versions).',
          })
          .exactOptional(),
        plugin_name: z
          .string()
          .min(1)
          .max(64)
          .meta({
            description:
              "User-provided name identifying this custom plugin (e.g. 'my-custom-connectors').",
          }),
        plugin_version: z
          .string()
          .min(1)
          .max(32)
          .meta({
            description:
              "User-provided version string for this plugin upload. Must be a valid PEP 440 version (e.g. '2.7.14', '1.0.0a1', '2.7.14.dev0').",
          }),
        service_type: z
          .literal('kafka_connect')
          .meta({ description: 'The Aiven service type this plugin is intended for.' }),
      }),
    )
    .output(KafkaConnectCustomPluginFileCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginFilesPluginFileId: t.procedure
    .input(z.object({ organization_id: z.string(), plugin_file_id: z.string() }))
    .output(KafkaConnectCustomPluginFileGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdKafkaConnectCustomPluginFilesPluginFileId: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        plugin_file_id: z.string(),
        file_description: z
          .string()
          .max(256)
          .meta({
            description: 'Optional human-readable change notes specific to this plugin version.',
          })
          .exactOptional(),
      }),
    )
    .output(KafkaConnectCustomPluginFileUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdKafkaConnectCustomPluginFilesPluginFileId: t.procedure
    .input(z.object({ organization_id: z.string(), plugin_file_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginsPluginNameFilesLatest: t.procedure
    .input(z.object({ organization_id: z.string(), plugin_name: z.string() }))
    .output(KafkaConnectCustomPluginFileGetLatestResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPluginsPluginNameFiles: t.procedure
    .input(z.object({ organization_id: z.string(), plugin_name: z.string() }))
    .output(KafkaConnectCustomPluginFileListByNameResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectCustomPlugins: t.procedure
    .input(z.object({ organization_id: z.string() }))
    .output(KafkaConnectCustomPluginListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdKafkaConnectPluginDeployments: t.procedure
    .input(z.object({ organization_id: z.string() }))
    .output(KafkaConnectPluginDeploymentsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBillingGroups: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        cursor: z.string().exactOptional(),
        limit: z.int().min(30).max(999).exactOptional(),
      }),
    )
    .output(OrganizationBillingGroupListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdBillingGroups: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        billing_address_id: z.string().max(36).meta({ description: 'Billing address ID' }),
        billing_contact_emails: z
          .array(z.object({ email: z.string().max(254).meta({ description: 'Email' }) }))
          .meta({ description: 'List of billing contact emails' }),
        billing_emails: z
          .array(z.object({ email: z.string().max(254).meta({ description: 'Email' }) }))
          .meta({ description: 'List of billing contact emails' }),
        billing_group_name: z.string().min(1).max(128).meta({ description: 'Billing Group Name' }),
        custom_invoice_text: z
          .string()
          .max(256)
          .meta({ description: 'Extra billing text' })
          .exactOptional(),
        payment_method: z
          .object({
            payment_method_id: z.string().max(36).meta({ description: 'Payment method ID' }),
            payment_method_type: z
              .enum([
                'aws_subscription',
                'azure_subscription',
                'bank_transfer',
                'credit_card',
                'gcp_subscription',
                'custom',
              ])
              .meta({ description: 'An enumeration.' }),
          })
          .meta({ description: 'Payment method' }),
        shipping_address_id: z.string().max(36).meta({ description: 'Shipping address ID' }),
        vat_id: z.string().meta({ description: 'VAT ID' }).exactOptional(),
      }),
    )
    .output(OrganizationBillingGroupCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdBillingGroupBillingGroupId: t.procedure
    .input(z.object({ organization_id: z.string(), billing_group_id: z.string() }))
    .output(OrganizationBillingGroupGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdBillingGroupBillingGroupId: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        billing_group_id: z.string(),
        billing_address_id: z
          .string()
          .max(36)
          .meta({ description: 'Billing address ID' })
          .exactOptional(),
        billing_contact_emails: z
          .array(z.object({ email: z.string().max(254).meta({ description: 'Email' }) }))
          .meta({ description: 'List of billing contact emails' })
          .exactOptional(),
        billing_emails: z
          .array(z.object({ email: z.string().max(254).meta({ description: 'Email' }) }))
          .meta({ description: 'List of billing contact emails' })
          .exactOptional(),
        billing_group_name: z
          .string()
          .min(1)
          .max(128)
          .meta({ description: 'Billing group name' })
          .exactOptional(),
        custom_invoice_text: z
          .string()
          .max(254)
          .meta({ description: 'Extra billing text' })
          .exactOptional(),
        payment_method: z
          .object({
            payment_method_id: z.string().max(36).meta({ description: 'Payment method ID' }),
            payment_method_type: z
              .enum([
                'aws_subscription',
                'azure_subscription',
                'bank_transfer',
                'credit_card',
                'gcp_subscription',
                'custom',
              ])
              .meta({ description: 'An enumeration.' }),
          })
          .meta({ description: 'Payment method' })
          .exactOptional(),
        shipping_address_id: z
          .string()
          .max(36)
          .meta({ description: 'Shipping address ID' })
          .exactOptional(),
        vat_id: z.string().meta({ description: 'VAT ID' }).exactOptional(),
      }),
    )
    .output(OrganizationBillingGroupUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdBillingGroupBillingGroupId: t.procedure
    .input(z.object({ organization_id: z.string(), billing_group_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdInvoiceInvoiceNumberCsv: t.procedure
    .input(z.object({ organization_id: z.string(), invoice_number: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdInvoiceInvoiceNumber: t.procedure
    .input(z.object({ organization_id: z.string(), invoice_number: z.string() }))
    .output(OrganizationBillingInvoiceGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdInvoiceInvoiceNumberLines: t.procedure
    .input(z.object({ organization_id: z.string(), invoice_number: z.string() }))
    .output(OrganizationBillingInvoiceLinesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdInvoices: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        billing_group_ids: z.array(z.any()).exactOptional(),
        state: z.array(z.any()).exactOptional(),
        starting_date: z.string().exactOptional(),
        ending_date: z.string().exactOptional(),
      }),
    )
    .output(OrganizationBillingInvoiceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdInvoiceInvoiceNumberPdf: t.procedure
    .input(z.object({ organization_id: z.string(), invoice_number: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdEmissions: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        project_id: z.array(z.any()).exactOptional(),
        billing_group_id: z.array(z.any()).exactOptional(),
        starting_time: z.string().exactOptional(),
        ending_time: z.string().exactOptional(),
        granularity: z.enum(['day', 'month']).exactOptional(),
        group_by: z.enum(['none', 'project', 'billing_group']).exactOptional(),
      }),
    )
    .output(OrganizationEmissionsGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdPaymentMethodBankTransferPaymentMethodId: t.procedure
    .input(z.object({ organization_id: z.string(), payment_method_id: z.string() }))
    .output(BankTransferGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdPaymentMethodBankTransfers: t.procedure
    .input(z.object({ organization_id: z.string() }))
    .output(BankTransferListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdPaymentMethodCreditCards: t.procedure
    .input(z.object({ organization_id: z.string() }))
    .output(CreditCardListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdPaymentMethodCreditCards: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        stripe_payment_method_id: z.string().meta({ description: 'Stripe payment method ID' }),
      }),
    )
    .output(CreditCardCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdPaymentMethodCreditCardPaymentMethodId: t.procedure
    .input(z.object({ organization_id: z.string(), payment_method_id: z.string() }))
    .output(CreditCardGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdPaymentMethodCreditCardPaymentMethodId: t.procedure
    .input(z.object({ organization_id: z.string(), payment_method_id: z.string() }))
    .output(CreditCardDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdPaymentMethodCustomPaymentMethodId: t.procedure
    .input(z.object({ organization_id: z.string(), payment_method_id: z.string() }))
    .output(PaymentMethodCustomGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdPaymentMethodCustom: t.procedure
    .input(z.object({ organization_id: z.string() }))
    .output(PaymentMethodCustomListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdPaymentMethods: t.procedure
    .input(z.object({ organization_id: z.string() }))
    .output(PaymentMethodsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdVpcClouds: t.procedure
    .input(z.object({ organization_id: z.string() }))
    .output(OrganizationVpcCloudsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdVpcs: t.procedure
    .input(z.object({ organization_id: z.string() }))
    .output(OrganizationVpcListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdVpcs: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        clouds: z
          .array(
            z.object({
              cloud_name: z.string().max(256).meta({ description: 'Target cloud' }),
              network_cidr: z.string().max(18).meta({ description: 'IPv4 network range CIDR' }),
            }),
          )
          .length(1)
          .meta({ description: 'Clouds to create this VPC in' }),
        display_name: z
          .string()
          .max(64)
          .meta({ description: 'User defined display name for this VPC' })
          .exactOptional(),
        peering_connections: z
          .array(
            z.object({
              peer_azure_app_id: z
                .string()
                .max(1024)
                .meta({
                  description:
                    'Azure app registration id in UUID4 form that is allowed to create a peering to the peer vnet',
                })
                .exactOptional(),
              peer_azure_tenant_id: z
                .string()
                .max(1024)
                .meta({ description: 'Azure tenant id in UUID4 form' })
                .exactOptional(),
              peer_cloud_account: z
                .string()
                .max(1024)
                .meta({
                  description:
                    'AWS account ID, GCP project ID, Azure subscription ID of the peered VPC, or string &quot;upcloud&quot; for UpCloud peering connections',
                }),
              peer_region: z
                .string()
                .max(1024)
                .meta({
                  description:
                    "The peer VPC's region on AWS. May be omitted or set to null if the peer is in the same region as the Aiven project VPC. Omit or set to null on GCP, Azure, or UpCloud.",
                })
                .exactOptional(),
              peer_resource_group: z
                .string()
                .max(1024)
                .meta({ description: 'Azure resource group name of the peered VPC' })
                .exactOptional(),
              peer_vpc: z
                .string()
                .max(1024)
                .meta({
                  description:
                    'AWS VPC ID, GCP VPC network name, Azure Virtual network name of the peered VPC, or UpCloud VPC ID',
                }),
              user_peer_network_cidrs: z
                .array(z.string())
                .max(128)
                .meta({
                  description:
                    'List of private IPv4 ranges to route through the peering connection',
                })
                .exactOptional(),
            }),
          )
          .max(128)
          .meta({ description: 'List of peering connection requests for the VPC' }),
      }),
    )
    .output(OrganizationVpcCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdVpcOrganizationVpcId: t.procedure
    .input(z.object({ organization_id: z.string(), organization_vpc_id: z.string() }))
    .output(OrganizationVpcGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdVpcOrganizationVpcId: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        organization_vpc_id: z.string(),
        display_name: z
          .string()
          .max(64)
          .meta({ description: 'User defined display name for this VPC' })
          .exactOptional(),
      }),
    )
    .output(OrganizationVpcUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdVpcOrganizationVpcId: t.procedure
    .input(z.object({ organization_id: z.string(), organization_vpc_id: z.string() }))
    .output(OrganizationVpcDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdVpcOrganizationVpcIdPeeringConnections: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        organization_vpc_id: z.string(),
        peer_azure_app_id: z
          .string()
          .max(1024)
          .meta({
            description:
              'Azure app registration id in UUID4 form that is allowed to create a peering to the peer vnet',
          })
          .exactOptional(),
        peer_azure_tenant_id: z
          .string()
          .max(1024)
          .meta({ description: 'Azure tenant id in UUID4 form' })
          .exactOptional(),
        peer_cloud_account: z
          .string()
          .max(1024)
          .meta({
            description:
              'AWS account ID, GCP project ID, Azure subscription ID of the peered VPC, or string &quot;upcloud&quot; for UpCloud peering connections',
          }),
        peer_region: z
          .string()
          .max(1024)
          .meta({
            description:
              "The peer VPC's region on AWS. May be omitted or set to null if the peer is in the same region as the Aiven project VPC. Omit or set to null on GCP, Azure, or UpCloud.",
          })
          .exactOptional(),
        peer_resource_group: z
          .string()
          .max(1024)
          .meta({ description: 'Azure resource group name of the peered VPC' })
          .exactOptional(),
        peer_vpc: z
          .string()
          .max(1024)
          .meta({
            description:
              'AWS VPC ID, GCP VPC network name, Azure Virtual network name of the peered VPC, or UpCloud VPC ID',
          }),
        user_peer_network_cidrs: z
          .array(z.string())
          .max(128)
          .meta({
            description: 'List of private IPv4 ranges to route through the peering connection',
          })
          .exactOptional(),
      }),
    )
    .output(OrganizationVpcPeeringConnectionCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdVpcOrganizationVpcIdPeeringConnectionPeeringConnectionId:
    t.procedure
      .input(
        z.object({
          organization_id: z.string(),
          organization_vpc_id: z.string(),
          peering_connection_id: z.string(),
        }),
      )
      .output(OrganizationVpcPeeringConnectionDeleteByIdResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putOrganizationOrganizationIdVpcOrganizationVpcIdPeeringConnectionPeeringConnectionIdUserPeerNetworkCidrs:
    t.procedure
      .input(
        z.object({
          organization_id: z.string(),
          organization_vpc_id: z.string(),
          peering_connection_id: z.string(),
        }),
      )
      .output(OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putOrganizationOrganizationIdVpcOrganizationVpcIdUserPeerNetworkCidrs: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        organization_vpc_id: z.string(),
        add: z
          .array(
            z.object({
              cidr: z.string().max(18).meta({ description: 'IPv4 network range CIDR' }),
              peer_cloud_account: z
                .string()
                .max(1024)
                .meta({
                  description:
                    'AWS account ID, GCP project ID, Azure subscription ID of the peered VPC, or string &quot;upcloud&quot; for UpCloud peering connections',
                }),
              peer_resource_group: z
                .string()
                .max(1024)
                .meta({ description: 'Azure resource group name of the peered VPC' })
                .exactOptional(),
              peer_vpc: z
                .string()
                .max(1024)
                .meta({
                  description:
                    'AWS VPC ID, GCP VPC network name, Azure Virtual network name of the peered VPC, or UpCloud VPC ID',
                }),
            }),
          )
          .max(128)
          .meta({ description: 'CIDRs to add using a specific peering connection' })
          .exactOptional(),
        delete: z
          .array(z.string())
          .max(128)
          .meta({
            description:
              "Network CIDRs to remove from the VPC's peering connections' user_peer_network_cidrs",
          })
          .exactOptional(),
      }),
    )
    .output(OrganizationVpcPeeringConnectionPeerNetworkCidrsUpdateV2ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdVpcPeeringConnectionTypes: t.procedure
    .input(z.object({ organization_id: z.string() }))
    .output(OrganizationVpcPeeringConnectionTypesListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdVpcOrganizationVpcIdPeeringConnectionsRefresh: t.procedure
    .input(z.object({ organization_id: z.string(), organization_vpc_id: z.string() }))
    .output(OrganizationVpcPeeringConnectionsRefreshResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdDiscoveredOrganizations: t.procedure
    .input(z.object({ organization_id: z.string() }))
    .output(DiscoveredOrganizationListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdConfigAuthentication: t.procedure
    .input(z.object({ organization_id: z.string() }))
    .output(OrganizationAuthenticationConfigGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdConfigAuthentication: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        mcp_enabled: z
          .boolean()
          .meta({
            description:
              'Users can use MCP clients with services and other resources they have access to in this organization.',
          })
          .exactOptional(),
        mcp_read_only: z
          .boolean()
          .meta({
            description:
              'MCP connections in this organization are restricted to read-only operations.',
          })
          .exactOptional(),
        oauth_enabled: z
          .boolean()
          .meta({ description: 'Organization users are able to use OAuth authentication.' })
          .exactOptional(),
        password_auth_enabled: z
          .boolean()
          .meta({ description: 'Organization users are able to use password authentication.' })
          .exactOptional(),
        personal_tokens_enabled: z
          .boolean()
          .meta({
            description:
              'Organization users can use their personal tokens to access the organization through the Aiven API or other applications.',
          })
          .exactOptional(),
        personal_tokens_require_allowed_auth_method: z
          .boolean()
          .meta({
            description:
              'Organization users are able to use personal tokens that were generated from one of the allowed authentication methods.',
          })
          .exactOptional(),
        saml_allow_external: z
          .boolean()
          .meta({
            description:
              'Organization users are able to use SAML authentication of other organizations.',
          })
          .exactOptional(),
        saml_enabled: z
          .boolean()
          .meta({ description: 'Organization users are able to use SAML authentication.' })
          .exactOptional(),
        two_factor_required: z
          .boolean()
          .meta({ description: '2FA is required to access resources in this organization.' })
          .exactOptional(),
      }),
    )
    .output(OrganizationAuthenticationConfigUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdBillingReport: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        billing_group_name: z
          .string()
          .meta({ description: 'Name of the Billing Group to fetch invoice lines for' })
          .exactOptional(),
        ending_date: z
          .string()
          .meta({ description: 'Date before which invoice lines should be returned (exclusive)' }),
        service_name: z
          .string()
          .meta({ description: 'Name of the service to fetch invoice lines for' })
          .exactOptional(),
        starting_date: z
          .string()
          .meta({ description: 'Date after which invoice lines should be returned (inclusive)' }),
      }),
    )
    .output(OrganizationBillingReportReadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationId: t.procedure
    .input(z.object({ organization_id: z.string() }))
    .output(OrganizationGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationId: t.procedure
    .input(z.object({ organization_id: z.string(), recursive: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationId: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        name: z
          .string()
          .max(83)
          .meta({ description: 'New name of the organization' })
          .exactOptional(),
        tier: z
          .enum(['business', 'personal'])
          .meta({ description: 'An enumeration.' })
          .exactOptional(),
      }),
    )
    .output(OrganizationUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdEventLogsDownload: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        asset_filters: z
          .object({
            '\\': z
              .string()
              .meta({
                description:
                  'Case-insensitive. Opaque ids must match in full, other values match on any substring. Metadata matches values only, never keys. Must be between 3 and 256 characters. Combination with the other filters narrows the result set.',
              })
              .exactOptional(),
            actor: z.string().meta({ description: 'Actor' }).exactOptional(),
            actor_user_id: z.string().meta({ description: 'Actor User ID' }).exactOptional(),
            billing_group_id: z.string().meta({ description: 'Billing Group ID' }).exactOptional(),
            project_id: z.string().meta({ description: 'Project ID' }).exactOptional(),
            service_id: z.string().meta({ description: 'Service ID' }).exactOptional(),
            unit_id: z.string().meta({ description: 'Unit ID' }).exactOptional(),
          })
          .meta({
            description:
              "Restrict results by asset ID, actor, or a free-text term. Named fields must all match; the '*' key matches a free-text term against several fields at once.",
          })
          .exactOptional(),
        event_types: z
          .array(z.string())
          .meta({
            description:
              "Restrict results to these event types. 'null' applies no filtering; an empty list returns no events.",
          })
          .exactOptional(),
        from_time: z
          .string()
          .meta({
            description: 'Start of the time window (ISO 8601 UTC). Defaults to 30 days before now.',
          })
          .exactOptional(),
        to_time: z
          .string()
          .meta({
            description:
              'End of the time window (ISO 8601 UTC). If omitted, no upper time bound is applied.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdEventLogs: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        asset_filters: z
          .object({
            '\\': z
              .string()
              .meta({
                description:
                  'Case-insensitive. Opaque ids must match in full, other values match on any substring. Metadata matches values only, never keys. Must be between 3 and 256 characters. Combination with the other filters narrows the result set.',
              })
              .exactOptional(),
            actor: z.string().meta({ description: 'Actor' }).exactOptional(),
            actor_user_id: z.string().meta({ description: 'Actor User ID' }).exactOptional(),
            billing_group_id: z.string().meta({ description: 'Billing Group ID' }).exactOptional(),
            project_id: z.string().meta({ description: 'Project ID' }).exactOptional(),
            service_id: z.string().meta({ description: 'Service ID' }).exactOptional(),
            unit_id: z.string().meta({ description: 'Unit ID' }).exactOptional(),
          })
          .meta({
            description:
              "Restrict results by asset ID, actor, or a free-text term. Named fields must all match; the '*' key matches a free-text term against several fields at once.",
          })
          .exactOptional(),
        cursor: z
          .string()
          .meta({
            description:
              "Pagination cursor from a previous response. The cursor already encodes the time range, filters and sort order, so it is mutually exclusive with 'from_time', 'to_time', 'event_types', 'asset_filters' and 'order_by' ('limit' may still be supplied).",
          })
          .exactOptional(),
        event_types: z
          .array(z.string())
          .meta({
            description:
              "Restrict results to these event types. 'null' applies no filtering; an empty list returns no events.",
          })
          .exactOptional(),
        from_time: z
          .string()
          .meta({
            description: 'Start of the time window (ISO 8601 UTC). Defaults to 30 days before now.',
          })
          .exactOptional(),
        limit: z
          .int()
          .min(30)
          .max(1000)
          .default(100)
          .meta({ description: 'Number of entries per page.' })
          .exactOptional(),
        order_by: z
          .enum(['create_time:asc', 'create_time:desc'])
          .meta({
            description:
              "Sort order in 'column:direction' form. Only 'create_time:asc' and 'create_time:desc' are supported. Defaults to 'create_time:desc'. Mutually exclusive with 'cursor'.",
          })
          .exactOptional(),
        to_time: z
          .string()
          .meta({
            description:
              'End of the time window (ISO 8601 UTC). If omitted, no upper time bound is applied.',
          })
          .exactOptional(),
      }),
    )
    .output(OrganizationEventLogsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdGovernanceAccess: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        cursor: z.string().exactOptional(),
        limit: z.int().min(30).max(999).exactOptional(),
        resource_name: z.string().exactOptional(),
        owner_user_group_id: z.string().exactOptional(),
      }),
    )
    .output(OrganizationGovernanceAccessListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdGovernanceAccess: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        access_data: z
          .object({
            acls: z
              .array(
                z.object({
                  host: z.string().max(256).meta({ description: 'Acl host' }),
                  operation: z.enum(['Read', 'Write']).meta({ description: 'An enumeration.' }),
                  permission_type: z.literal('ALLOW').meta({ description: 'An enumeration.' }),
                  resource_name: z.string().max(256).meta({ description: 'Acl resource name' }),
                  resource_type: z.literal('Topic').meta({ description: 'An enumeration.' }),
                }),
              )
              .meta({ description: 'Acls' }),
            project_name: z.string().meta({ description: 'Project name' }),
            service_name: z.string().meta({ description: 'Service name' }),
            username: z
              .string()
              .meta({ description: 'The service username assigned to the access' }),
          })
          .meta({ description: 'access type specific data' }),
        access_name: z.string().meta({ description: 'Label to describe the access' }),
        access_type: z.literal('KAFKA').meta({ description: 'An enumeration.' }),
        owner_user_group_id: z
          .string()
          .max(36)
          .meta({ description: 'The ID of the group that will own the access' })
          .exactOptional(),
      }),
    )
    .output(OrganizationGovernanceAccessCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdGovernanceAccessAccessIdCredentials: t.procedure
    .input(z.object({ organization_id: z.string(), access_id: z.string() }))
    .output(OrganizationGovernanceAccessCredentialsGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdGovernanceAccessAccessId: t.procedure
    .input(z.object({ organization_id: z.string(), access_id: z.string() }))
    .output(OrganizationGovernanceAccessGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdGovernanceAccessAccessId: t.procedure
    .input(z.object({ organization_id: z.string(), access_id: z.string() }))
    .output(OrganizationGovernanceAccessDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdConfigApiClientIpAllowlist: t.procedure
    .input(z.object({ organization_id: z.string() }))
    .output(OrganizationIPAllowListGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdConfigApiClientIpAllowlist: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        api_client_ip_allowlist: z
          .array(z.string())
          .meta({ description: 'List of allowed IP ranges' }),
        api_client_ip_allowlist_enabled: z
          .boolean()
          .meta({ description: 'If the IP allowlist is being enforced for this organization' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdProjects: t.procedure
    .input(z.object({ organization_id: z.string(), billing_group_id: z.string().exactOptional() }))
    .output(OrganizationProjectsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjects: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        base_port: z
          .int()
          .min(10000)
          .max(30000)
          .meta({ description: 'Valid port number (10000-30000)' })
          .exactOptional(),
        billing_group_id: z
          .string()
          .min(1)
          .meta({ description: 'Billing group ID to assign to the project.' }),
        parent_id: z
          .string()
          .meta({ description: 'Organization or unit ID to where to move the project' })
          .exactOptional(),
        project_id: z.string().max(63).meta({ description: 'Project ID' }),
        tags: z
          .object({ ANY: z.string().max(64).meta({ description: 'Tag value' }).exactOptional() })
          .meta({ description: 'Tags' }),
        tech_emails: z
          .array(
            z.object({
              email: z.string().max(254).meta({ description: 'Technical contact email' }),
            }),
          )
          .max(10)
          .meta({ description: 'Technical contact emails' })
          .exactOptional(),
      }),
    )
    .output(OrganizationProjectsCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdProjectProjectId: t.procedure
    .input(z.object({ organization_id: z.string(), project_id: z.string() }))
    .output(OrganizationProjectsGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdProjectProjectId: t.procedure
    .input(z.object({ organization_id: z.string(), project_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdProjectProjectId: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        project_id: z.string(),
        base_port: z
          .int()
          .min(10000)
          .max(30000)
          .meta({ description: 'Valid port number (10000-30000)' })
          .exactOptional(),
        billing_group_id: z
          .string()
          .min(1)
          .meta({
            description:
              "Billing group ID to assign to the project. It's required when moving projects between organizations",
          })
          .exactOptional(),
        parent_id: z
          .string()
          .meta({ description: 'Organization or unit ID to where to move the project' })
          .exactOptional(),
        project_name: z.string().max(63).meta({ description: 'Project name' }).exactOptional(),
        tags: z
          .object({ ANY: z.string().max(64).meta({ description: 'Tag value' }).exactOptional() })
          .meta({ description: 'Tags' })
          .exactOptional(),
        tech_emails: z
          .array(
            z.object({
              email: z.string().max(254).meta({ description: 'Technical contact email' }),
            }),
          )
          .max(10)
          .meta({ description: 'Technical contact emails' })
          .exactOptional(),
      }),
    )
    .output(OrganizationProjectsUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjectProjectIdServiceServiceIdLogsCounts: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        project_id: z.string(),
        service_id: z.string(),
        build_id: z
          .string()
          .length(36)
          .meta({
            description:
              'Filter to entries of a specific application build. Only supported for application services. Only build logs carry a build ID, so when log_type is omitted, the filter alone selects build logs. Cannot be combined with log_type application-run.',
          })
          .exactOptional(),
        component: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description: "Filter to entries from this component, as in the entries' 'component'.",
          })
          .exactOptional(),
        from_time: z
          .string()
          .meta({
            description:
              "Start of the time window (ISO 8601 UTC). Cannot be in the future. Defaults to one hour before 'to_time' when set, otherwise one hour before now.",
          })
          .exactOptional(),
        hostname: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description:
              "Filter to entries from the node with this hostname, as in the entries' 'hostname'.",
          })
          .exactOptional(),
        interval_seconds: z
          .int()
          .min(1)
          .max(86400)
          .meta({
            description:
              'Width of each time bucket in seconds, from 1 to 86400. Defaults to the time window split into 24 buckets, rounded up to whole seconds. A time window needing more than 300 buckets is rejected.',
          })
          .exactOptional(),
        log_type: z
          .enum(['application-build', 'application-run'])
          .meta({
            description:
              'Values of the log_type filter on the project-level and organization-level service logs APIs.',
          })
          .exactOptional(),
        node_role: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description:
              "Filter to entries from nodes with this role, as in the entries' 'metadata.node_role'.",
          })
          .exactOptional(),
        severity: z
          .enum(['emergency', 'alert', 'critical', 'error', 'warning', 'notice', 'info', 'debug'])
          .meta({
            description: 'Filter to entries with severity at least as severe as this value.',
          })
          .exactOptional(),
        to_time: z
          .string()
          .meta({
            description:
              'End of the time window (ISO 8601 UTC). A later time than now is treated as now. Defaults to now.',
          })
          .exactOptional(),
      }),
    )
    .output(OrganizationServiceLogCountsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjectProjectIdServiceServiceIdLogs: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        project_id: z.string(),
        service_id: z.string(),
        build_id: z
          .string()
          .length(36)
          .meta({
            description:
              'Filter to entries of a specific application build. Only supported for application services. Only build logs carry a build ID, so when log_type is omitted, the filter alone selects build logs. Cannot be combined with log_type application-run.',
          })
          .exactOptional(),
        component: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description: "Filter to entries from this component, as in the entries' 'component'.",
          })
          .exactOptional(),
        cursor: z
          .string()
          .meta({
            description:
              "Pagination cursor from a previous response. The cursor already encodes the time range, filters and sort order, so it is mutually exclusive with 'from_time', 'to_time', 'severity', 'log_type', 'build_id', 'hostname', 'node_role', 'component' and 'order_by' ('limit' may still be supplied).",
          })
          .exactOptional(),
        from_time: z
          .string()
          .meta({
            description:
              "Start of the time window (ISO 8601 UTC). Cannot be in the future. Defaults to one hour before 'to_time' when set, otherwise one hour before now.",
          })
          .exactOptional(),
        hostname: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description:
              "Filter to entries from the node with this hostname, as in the entries' 'hostname'.",
          })
          .exactOptional(),
        limit: z
          .int()
          .min(30)
          .max(1000)
          .default(100)
          .meta({ description: 'Number of entries per page.' })
          .exactOptional(),
        log_type: z
          .enum(['application-build', 'application-run'])
          .meta({
            description:
              'Values of the log_type filter on the project-level and organization-level service logs APIs.',
          })
          .exactOptional(),
        node_role: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description:
              "Filter to entries from nodes with this role, as in the entries' 'metadata.node_role'.",
          })
          .exactOptional(),
        order_by: z
          .enum(['log_time:asc', 'log_time:desc'])
          .meta({
            description:
              "Sort order in 'column:direction' form. Only 'log_time:asc' and 'log_time:desc' are supported. Defaults to 'log_time:desc'. Mutually exclusive with 'cursor'.",
          })
          .exactOptional(),
        severity: z
          .enum(['emergency', 'alert', 'critical', 'error', 'warning', 'notice', 'info', 'debug'])
          .meta({
            description: 'Filter to entries with severity at least as severe as this value.',
          })
          .exactOptional(),
        to_time: z
          .string()
          .meta({
            description:
              'End of the time window (ISO 8601 UTC). A later time than now is treated as now. Defaults to now.',
          })
          .exactOptional(),
      }),
    )
    .output(OrganizationServiceLogsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdInvitationUserEmail: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        user_email: z.string(),
        action: z
          .literal('accept')
          .default('accept')
          .meta({ description: 'Action to be performed on the invitation' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdInvitationUserEmail: t.procedure
    .input(z.object({ organization_id: z.string(), user_email: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdInvitation: t.procedure
    .input(z.object({ organization_id: z.string() }))
    .output(OrganizationUserInvitationsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdInvitation: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        user_email: z.string().max(254).meta({ description: 'User Email' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjectProjectIdEventLogsDownload: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        project_id: z.string(),
        asset_filters: z
          .object({
            '\\': z
              .string()
              .meta({
                description:
                  'Case-insensitive. Opaque ids must match in full, other values match on any substring. Metadata matches values only, never keys. Must be between 3 and 256 characters. Combination with the other filters narrows the result set.',
              })
              .exactOptional(),
            actor: z.string().meta({ description: 'Actor' }).exactOptional(),
            actor_user_id: z.string().meta({ description: 'Actor User ID' }).exactOptional(),
            service_id: z.string().meta({ description: 'Service ID' }).exactOptional(),
          })
          .meta({
            description:
              "Restrict results by asset ID, actor, or a free-text term. Named fields must all match; the '*' key matches a free-text term against several fields at once.",
          })
          .exactOptional(),
        event_types: z
          .array(z.string())
          .meta({
            description:
              "Restrict results to these event types. 'null' applies no filtering; an empty list returns no events.",
          })
          .exactOptional(),
        from_time: z
          .string()
          .meta({
            description: 'Start of the time window (ISO 8601 UTC). Defaults to 30 days before now.',
          })
          .exactOptional(),
        to_time: z
          .string()
          .meta({
            description:
              'End of the time window (ISO 8601 UTC). If omitted, no upper time bound is applied.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjectProjectIdEventLogs: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        project_id: z.string(),
        asset_filters: z
          .object({
            '\\': z
              .string()
              .meta({
                description:
                  'Case-insensitive. Opaque ids must match in full, other values match on any substring. Metadata matches values only, never keys. Must be between 3 and 256 characters. Combination with the other filters narrows the result set.',
              })
              .exactOptional(),
            actor: z.string().meta({ description: 'Actor' }).exactOptional(),
            actor_user_id: z.string().meta({ description: 'Actor User ID' }).exactOptional(),
            service_id: z.string().meta({ description: 'Service ID' }).exactOptional(),
          })
          .meta({
            description:
              "Restrict results by asset ID, actor, or a free-text term. Named fields must all match; the '*' key matches a free-text term against several fields at once.",
          })
          .exactOptional(),
        cursor: z
          .string()
          .meta({
            description:
              "Pagination cursor from a previous response. The cursor already encodes the time range, filters and sort order, so it is mutually exclusive with 'from_time', 'to_time', 'event_types', 'asset_filters' and 'order_by' ('limit' may still be supplied).",
          })
          .exactOptional(),
        event_types: z
          .array(z.string())
          .meta({
            description:
              "Restrict results to these event types. 'null' applies no filtering; an empty list returns no events.",
          })
          .exactOptional(),
        from_time: z
          .string()
          .meta({
            description: 'Start of the time window (ISO 8601 UTC). Defaults to 30 days before now.',
          })
          .exactOptional(),
        limit: z
          .int()
          .min(30)
          .max(1000)
          .default(100)
          .meta({ description: 'Number of entries per page.' })
          .exactOptional(),
        order_by: z
          .enum(['create_time:asc', 'create_time:desc'])
          .meta({
            description:
              "Sort order in 'column:direction' form. Only 'create_time:asc' and 'create_time:desc' are supported. Defaults to 'create_time:desc'. Mutually exclusive with 'cursor'.",
          })
          .exactOptional(),
        to_time: z
          .string()
          .meta({
            description:
              'End of the time window (ISO 8601 UTC). If omitted, no upper time bound is applied.',
          })
          .exactOptional(),
      }),
    )
    .output(ProjectEventLogsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdApplicationVcsIntegrations: t.procedure
    .input(z.object({ organization_id: z.string() }))
    .output(VcsIntegrationListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdApplicationVcsIntegrationsVcsIntegrationIdRepositoriesRemoteRepositoryIdBranches:
    t.procedure
      .input(
        z.object({
          organization_id: z.string(),
          vcs_integration_id: z.string(),
          remote_repository_id: z.string(),
          cursor: z.string().exactOptional(),
          limit: z.int().min(30).max(100).exactOptional(),
        }),
      )
      .output(VcsIntegrationRepositoryBranchListResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdApplicationVcsIntegrationsVcsIntegrationIdRepositoriesRemoteRepositoryIdRefsCommitShaContainerManifestFiles:
    t.procedure
      .input(
        z.object({
          organization_id: z.string(),
          vcs_integration_id: z.string(),
          remote_repository_id: z.string(),
          commit_sha: z.string(),
        }),
      )
      .output(VcsIntegrationRepositoryContainerManifestFilesListResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postOrganizationOrganizationIdApplicationVcsIntegrationsVcsIntegrationIdRepositoriesRemoteRepositoryIdRefsCommitShaScanContainerManifest:
    t.procedure
      .input(
        z.object({
          organization_id: z.string(),
          vcs_integration_id: z.string(),
          remote_repository_id: z.string(),
          commit_sha: z.string(),
          branch: z.string().meta({ description: 'Branch name' }),
          file_path: z.string().meta({ description: 'File path' }),
          repository_url: z.string().meta({ description: 'Repository URL' }),
        }),
      )
      .output(VcsIntegrationRepositoryFileScanResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdApplicationVcsIntegrationsVcsIntegrationIdRepositories: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        vcs_integration_id: z.string(),
        cursor: z.string().exactOptional(),
        limit: z.int().min(30).max(100).exactOptional(),
        search: z.string().max(256).exactOptional(),
      }),
    )
    .output(VcsIntegrationRepositoryListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdPermissionsResourceTypeResourceId: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        resource_type: z.enum(['project', 'organization', 'organization_unit']),
        resource_id: z.string(),
      }),
    )
    .output(PermissionsGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganizationOrganizationIdPermissionsResourceTypeResourceId: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        resource_type: z.enum(['project', 'organization', 'organization_unit']),
        resource_id: z.string(),
        permissions: z
          .array(
            z.object({
              permissions: z.array(z.string()).meta({ description: 'List of roles' }),
              principal_id: z.string().meta({ description: 'ID of the principal' }),
              principal_type: z
                .enum(['user', 'user_group'])
                .meta({ description: 'An enumeration.' }),
            }),
          )
          .meta({ description: 'List of roles to set' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdPermissionsResourceTypeResourceId: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        resource_type: z.enum(['project', 'organization', 'organization_unit']),
        resource_id: z.string(),
        operation: z
          .enum(['grant', 'set', 'revoke'])
          .default('set')
          .meta({ description: 'An enumeration.' })
          .exactOptional(),
        permissions: z
          .array(
            z.object({
              permissions: z.array(z.string()).meta({ description: 'List of roles' }),
              principal_id: z.string().meta({ description: 'ID of the principal' }),
              principal_type: z
                .enum(['user', 'user_group'])
                .meta({ description: 'An enumeration.' }),
            }),
          )
          .meta({ description: 'List of roles to adjust' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdProjectProjectManagedAgentsAgent: t.procedure
    .input(z.object({ organization_id: z.string(), project: z.string() }))
    .output(ManagedAgentsAgentListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjectProjectManagedAgentsAgent: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        project: z.string(),
        environment: z
          .string()
          .meta({
            description: "Ignored today; the project's environment is resolved server-side.",
          })
          .exactOptional(),
        model: z.string().meta({ description: 'LLM model handle' }),
        name: z.string().meta({ description: 'Agent name' }),
        system_instructions: z
          .string()
          .meta({ description: 'System instructions for the agent' })
          .exactOptional(),
        tool_ids: z
          .array(z.string())
          .meta({ description: 'Tool IDs to attach (from MCP integration tools)' })
          .exactOptional(),
      }),
    )
    .output(ManagedAgentsAgentCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSchedule: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        project: z.string(),
        agent_id: z.string(),
        cron_expr: z.string().meta({ description: 'Cron expression (5-field)' }),
        enabled: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether the schedule starts active' })
          .exactOptional(),
        environment: z
          .string()
          .meta({
            description: "Ignored today; the project's environment is resolved server-side.",
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Schedule name' }),
        prompt: z.string().meta({ description: 'Prompt sent to the agent on each run' }),
        timezone: z.string().default('UTC').meta({ description: 'IANA timezone' }).exactOptional(),
      }),
    )
    .output(ManagedAgentsAgentScheduleCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdScheduleScheduleId:
    t.procedure
      .input(
        z.object({
          organization_id: z.string(),
          project: z.string(),
          agent_id: z.string(),
          schedule_id: z.string(),
          cron_expr: z.string().meta({ description: 'Updated cron expression' }).exactOptional(),
          enabled: z
            .boolean()
            .meta({ description: 'Enable or disable the schedule' })
            .exactOptional(),
          environment: z
            .string()
            .meta({
              description: "Ignored today; the project's environment is resolved server-side.",
            })
            .exactOptional(),
          name: z.string().meta({ description: 'Updated schedule name' }).exactOptional(),
          prompt: z.string().meta({ description: 'Updated prompt' }).exactOptional(),
          timezone: z.string().meta({ description: 'Updated IANA timezone' }).exactOptional(),
        }),
      )
      .output(ManagedAgentsAgentScheduleUpdateResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentId: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        project: z.string(),
        agent_id: z.string(),
        environment: z
          .string()
          .meta({
            description: "Ignored today; the project's environment is resolved server-side.",
          })
          .exactOptional(),
        model: z.string().meta({ description: 'Updated model handle' }).exactOptional(),
        name: z.string().meta({ description: 'Updated agent name' }).exactOptional(),
        system_instructions: z
          .string()
          .meta({ description: 'Updated system instructions' })
          .exactOptional(),
        tool_ids: z
          .array(z.string())
          .meta({ description: 'Updated tool IDs to attach (from MCP integration tools)' })
          .exactOptional(),
      }),
    )
    .output(ManagedAgentsAgentUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjectProjectManagedAgentsEnvironmentEnvironmentIntegration:
    t.procedure
      .input(
        z.object({
          organization_id: z.string(),
          project: z.string(),
          environment: z.string(),
          catalog_type: z.string().meta({ description: 'Catalog integration type identifier' }),
          credentials: z
            .object({ ANY: z.string().meta({ description: 'Credential value' }).exactOptional() })
            .meta({ description: 'Credential values keyed by catalog field name' })
            .exactOptional(),
          custom_url: z
            .string()
            .meta({ description: 'Custom MCP server URL (for non-catalog integrations)' })
            .exactOptional(),
          name: z.string().max(64).meta({ description: 'Unique instance name' }),
          read_only: z
            .boolean()
            .default(true)
            .meta({ description: 'Read-only mode' })
            .exactOptional(),
        }),
      )
      .output(ManagedAgentsEnvIntegrationCreateResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdProjectProjectManagedAgentsIntegrationCatalog: t.procedure
    .input(z.object({ organization_id: z.string(), project: z.string() }))
    .output(ManagedAgentsIntegrationCatalogResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSessionSessionIdMessage:
    t.procedure
      .input(
        z.object({
          organization_id: z.string(),
          project: z.string(),
          agent_id: z.string(),
          session_id: z.string(),
        }),
      )
      .output(ManagedAgentsMessageListResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSessionSessionIdMessage:
    t.procedure
      .input(
        z.object({
          organization_id: z.string(),
          project: z.string(),
          agent_id: z.string(),
          session_id: z.string(),
          environment: z
            .string()
            .meta({
              description: "Ignored today; the project's environment is resolved server-side.",
            })
            .exactOptional(),
          message: z.string().meta({ description: 'User message text' }),
          stream: z
            .boolean()
            .default(false)
            .meta({ description: 'Stream the response as Server-Sent Events' })
            .exactOptional(),
        }),
      )
      .output(ManagedAgentsMessageSendResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSession: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        project: z.string(),
        agent_id: z.string(),
        limit: z.int().default(100).exactOptional(),
      }),
    )
    .output(ManagedAgentsSessionListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdProjectProjectManagedAgentsAgentAgentIdSession: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        project: z.string(),
        agent_id: z.string(),
        environment: z
          .string()
          .meta({
            description: "Ignored today; the project's environment is resolved server-side.",
          })
          .exactOptional(),
      }),
    )
    .output(ManagedAgentsSessionCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUpgradePipelineSteps: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        cursor: z.string().exactOptional(),
        limit: z.int().min(30).max(999).exactOptional(),
        source_project_name: z.string().max(63).exactOptional(),
        source_service_name: z.string().max(36).exactOptional(),
        destination_project_name: z.string().max(63).exactOptional(),
        destination_service_name: z.string().max(36).exactOptional(),
      }),
    )
    .output(UpgradePipelineStepListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdUpgradePipelineSteps: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        auto_validation_delay_days: z
          .int()
          .min(1)
          .meta({ description: 'Days before automatic validation (defaults to 7)' })
          .exactOptional(),
        destination_project_name: z.string().meta({ description: 'Destination project name' }),
        destination_service_name: z.string().meta({ description: 'Destination service name' }),
        source_project_name: z.string().meta({ description: 'Source project name' }),
        source_service_name: z.string().meta({ description: 'Source service name' }),
      }),
    )
    .output(UpgradePipelineStepCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUpgradePipelineStepsStepId: t.procedure
    .input(z.object({ organization_id: z.string(), step_id: z.string().length(36) }))
    .output(UpgradePipelineStepGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdUpgradePipelineStepsStepId: t.procedure
    .input(z.object({ organization_id: z.string(), step_id: z.string().length(36) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdUpgradePipelineStepsStepId: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        step_id: z.string().length(36),
        auto_validation_delay_days: z
          .int()
          .min(1)
          .meta({ description: 'Days before automatic validation' })
          .exactOptional(),
      }),
    )
    .output(UpgradePipelineStepUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUserMemberUserIdUserGroups: t.procedure
    .input(z.object({ organization_id: z.string(), member_user_id: z.string() }))
    .output(OrganizationMemberGroupsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUserMemberUserIdPermissions: t.procedure
    .input(z.object({ organization_id: z.string(), member_user_id: z.string() }))
    .output(OrganizationMemberPermissionsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUserMemberUserIdAuthenticationMethods: t.procedure
    .input(z.object({ organization_id: z.string(), member_user_id: z.string() }))
    .output(OrganizationUserAuthenticationMethodsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUserMemberUserId: t.procedure
    .input(z.object({ organization_id: z.string(), member_user_id: z.string() }))
    .output(OrganizationUserGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdUserMemberUserId: t.procedure
    .input(z.object({ organization_id: z.string(), member_user_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOrganizationOrganizationIdUserMemberUserId: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        member_user_id: z.string(),
        city: z.string().max(512).meta({ description: 'City' }).exactOptional(),
        country: z.string().meta({ description: 'Country' }).exactOptional(),
        department: z.string().meta({ description: 'Department' }).exactOptional(),
        is_super_admin: z
          .boolean()
          .meta({ description: 'Alters super admin state of the organization user' })
          .exactOptional(),
        job_title: z.string().meta({ description: 'Job Title' }).exactOptional(),
        real_name: z.string().max(256).meta({ description: 'Real Name' }).exactOptional(),
        state: z
          .enum(['active', 'deactivated', 'deleted'])
          .meta({ description: 'An enumeration.' })
          .exactOptional(),
      }),
    )
    .output(OrganizationUserUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUser: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        include_application_users: z.boolean().exactOptional(),
      }),
    )
    .output(OrganizationUserListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganizationOrganizationIdUserMemberUserIdResetPassword: t.procedure
    .input(z.object({ organization_id: z.string(), member_user_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganizationOrganizationIdUserMemberUserIdAccessTokenTokenPrefix: t.procedure
    .input(
      z.object({
        organization_id: z.string(),
        member_user_id: z.string(),
        token_prefix: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganizationOrganizationIdUserMemberUserIdAccessTokens: t.procedure
    .input(z.object({ organization_id: z.string(), member_user_id: z.string() }))
    .output(OrganizationUserTokensListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
