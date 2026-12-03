import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CheckTransitiveMembershipResponseSchema,
  DeviceSchema,
  DynamicGroupMetadataSchema,
  EntityKeySchema,
  InboundSsoAssignmentSchema,
  IsInvitableUserResponseSchema,
  ListDeviceUsersResponseSchema,
  ListDevicesResponseSchema,
  ListGroupsResponseSchema,
  ListIdpCredentialsResponseSchema,
  ListInboundSamlSsoProfilesResponseSchema,
  ListInboundSsoAssignmentsResponseSchema,
  ListOrgMembershipsResponseSchema,
  ListUserInvitationsResponseSchema,
  LookupGroupNameResponseSchema,
  LookupMembershipNameResponseSchema,
  LookupSelfDeviceUsersResponseSchema,
  MembershipRoleSchema,
  ModifyMembershipRolesResponseSchema,
  OperationSchema,
  PosixGroupSchema,
  SamlIdpConfigSchema,
  SamlSpConfigSchema,
  SamlSsoInfoSchema,
  SearchDirectGroupsResponseSchema,
  SearchGroupsResponseSchema,
  SearchTransitiveGroupsResponseSchema,
  SearchTransitiveMembershipsResponseSchema,
  SignInBehaviorSchema,
  UpdateMembershipRolesParamsSchema,
} from '../components'

const t = initTRPC.create()

export const v1beta1Router = t.router({
  getV1beta1Devices: t.procedure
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
          customer: v.string(),
          filter: v.string(),
          orderBy: v.string(),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
          view: v.picklist(['VIEW_UNSPECIFIED', 'COMPANY_INVENTORY', 'USER_ASSIGNED_DEVICES']),
        }),
      ),
    )
    .output(ListDevicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1Devices: t.procedure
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
          customer: v.pipe(
            v.string(),
            v.description(
              "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
            ),
          ),
          device: v.pipe(
            DeviceSchema,
            v.description(
              'Required. The device to be created. The name field within this device is ignored in the create method. A new name is created by the method, and returned within the response. Only the fields `device_type`, `serial_number` and `asset_tag` (if present) are used to create the device. All other fields are ignored. The `device_type` and `serial_number` fields are required.',
            ),
          ),
        }),
      ),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1Groups: t.procedure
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
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
          parent: v.string(),
          view: v.picklist(['VIEW_UNSPECIFIED', 'BASIC', 'FULL']),
        }),
      ),
    )
    .output(ListGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1Groups: t.procedure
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
          initialGroupConfig: v.picklist([
            'INITIAL_GROUP_CONFIG_UNSPECIFIED',
            'WITH_INITIAL_OWNER',
            'EMPTY',
          ]),
          additionalGroupKeys: v.pipe(
            v.array(EntityKeySchema),
            v.description('Output only. Additional group keys associated with the Group.'),
            v.metadata({ readOnly: true }),
          ),
          createTime: v.pipe(
            v.string(),
            v.description('Output only. The time when the `Group` was created.'),
            v.metadata({ readOnly: true }),
          ),
          description: v.pipe(
            v.string(),
            v.description(
              'An extended description to help users determine the purpose of a `Group`. Must not be longer than 4,096 characters.',
            ),
          ),
          displayName: v.pipe(v.string(), v.description('The display name of the `Group`.')),
          dynamicGroupMetadata: v.pipe(
            DynamicGroupMetadataSchema,
            v.description('Optional. Dynamic group metadata like queries and status.'),
          ),
          groupKey: v.pipe(
            EntityKeySchema,
            v.description('Required. The `EntityKey` of the `Group`.'),
          ),
          labels: v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Required. One or more label entries that apply to the Group. Currently supported labels contain a key with an empty value. Google Groups are the default type of group and have a label with a key of `cloudidentity.googleapis.com/groups.discussion_forum` and an empty value. Existing Google Groups can have an additional label with a key of `cloudidentity.googleapis.com/groups.security` and an empty value added to them. **This is an immutable change and the security label cannot be removed once added.** Dynamic groups have a label with a key of `cloudidentity.googleapis.com/groups.dynamic`. Identity-mapped groups for Cloud Search have a label with a key of `system/groups/external` and an empty value.',
            ),
          ),
          name: v.pipe(
            v.string(),
            v.description(
              'Output only. The [resource name](https://cloud.google.com/apis/design/resource_names) of the `Group`. Shall be of the form `groups/{group_id}`.',
            ),
            v.metadata({ readOnly: true }),
          ),
          parent: v.pipe(
            v.string(),
            v.description(
              'Required. Immutable. The resource name of the entity under which this `Group` resides in the Cloud Identity resource hierarchy. Must be of the form `identitysources/{identity_source}` for external [identity-mapped groups](https://support.google.com/a/answer/9039510) or `customers/{customer_id}` for Google Groups. The `customer_id` must begin with "C" (for example, \'C046psxkn\'). [Find your customer ID.] (https://support.google.com/cloudidentity/answer/10070793)',
            ),
          ),
          posixGroups: v.pipe(
            v.array(PosixGroupSchema),
            v.description('Optional. The POSIX groups associated with the `Group`.'),
          ),
          updateTime: v.pipe(
            v.string(),
            v.description('Output only. The time when the `Group` was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        }),
      ),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1GroupsLookup: t.procedure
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
          'groupKey.id': v.string(),
          'groupKey.namespace': v.string(),
        }),
      ),
    )
    .output(LookupGroupNameResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1GroupsSearch: t.procedure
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
          orderBy: v.string(),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
          query: v.string(),
          view: v.picklist(['BASIC', 'FULL']),
        }),
      ),
    )
    .output(SearchGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1InboundSamlSsoProfiles: t.procedure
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
          filter: v.string(),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
        }),
      ),
    )
    .output(ListInboundSamlSsoProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1InboundSamlSsoProfiles: t.procedure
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
          customer: v.pipe(
            v.string(),
            v.description('Immutable. The customer. For example: `customers/C0123abc`.'),
          ),
          displayName: v.pipe(
            v.string(),
            v.description('Human-readable name of the SAML SSO profile.'),
          ),
          idpConfig: v.pipe(
            SamlIdpConfigSchema,
            v.description('SAML identity provider configuration.'),
          ),
          name: v.pipe(
            v.string(),
            v.description(
              'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the SAML SSO profile.',
            ),
            v.metadata({ readOnly: true }),
          ),
          spConfig: v.pipe(
            SamlSpConfigSchema,
            v.description(
              'SAML service provider configuration for this SAML SSO profile. These are the service provider details provided by Google that should be configured on the corresponding identity provider.',
            ),
          ),
        }),
      ),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1InboundSsoAssignments: t.procedure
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
          filter: v.string(),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
        }),
      ),
    )
    .output(ListInboundSsoAssignmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1InboundSsoAssignments: t.procedure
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
          customer: v.pipe(
            v.string(),
            v.description('Immutable. The customer. For example: `customers/C0123abc`.'),
          ),
          name: v.pipe(
            v.string(),
            v.description(
              'Output only. [Resource name](https://cloud.google.com/apis/design/resource_names) of the Inbound SSO Assignment.',
            ),
            v.metadata({ readOnly: true }),
          ),
          rank: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Must be zero (which is the default value so it can be omitted) for assignments with `target_org_unit` set and must be greater-than-or-equal-to one for assignments with `target_group` set.',
            ),
          ),
          samlSsoInfo: v.pipe(
            SamlSsoInfoSchema,
            v.description(
              'SAML SSO details. Must be set if and only if `sso_mode` is set to `SAML_SSO`.',
            ),
          ),
          signInBehavior: v.pipe(
            SignInBehaviorSchema,
            v.description(
              'Assertions about users assigned to an IdP will always be accepted from that IdP. This controls whether/when Google should redirect a user to the IdP. Unset (defaults) is the recommended configuration.',
            ),
          ),
          ssoMode: v.pipe(
            v.picklist([
              'SSO_MODE_UNSPECIFIED',
              'SSO_OFF',
              'SAML_SSO',
              'DOMAIN_WIDE_SAML_IF_ENABLED',
            ]),
            v.description('Inbound SSO behavior.'),
          ),
          targetGroup: v.pipe(
            v.string(),
            v.description('Immutable. Must be of the form `groups/{group}`.'),
          ),
          targetOrgUnit: v.pipe(
            v.string(),
            v.description('Immutable. Must be of the form `orgUnits/{org_unit}`.'),
          ),
        }),
      ),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1Name: t.procedure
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
        readMask: v.optional(v.string()),
      }),
    )
    .output(InboundSsoAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1beta1Name: t.procedure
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
        customer: v.optional(v.string()),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1beta1Name: t.procedure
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
        customer: v.optional(
          v.pipe(
            v.string(),
            v.description('Immutable. The customer. For example: `customers/C0123abc`.'),
          ),
        ),
        rank: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Must be zero (which is the default value so it can be omitted) for assignments with `target_org_unit` set and must be greater-than-or-equal-to one for assignments with `target_group` set.',
            ),
          ),
        ),
        samlSsoInfo: v.optional(
          v.pipe(
            SamlSsoInfoSchema,
            v.description(
              'SAML SSO details. Must be set if and only if `sso_mode` is set to `SAML_SSO`.',
            ),
          ),
        ),
        signInBehavior: v.optional(
          v.pipe(
            SignInBehaviorSchema,
            v.description(
              'Assertions about users assigned to an IdP will always be accepted from that IdP. This controls whether/when Google should redirect a user to the IdP. Unset (defaults) is the recommended configuration.',
            ),
          ),
        ),
        ssoMode: v.optional(
          v.pipe(
            v.picklist([
              'SSO_MODE_UNSPECIFIED',
              'SSO_OFF',
              'SAML_SSO',
              'DOMAIN_WIDE_SAML_IF_ENABLED',
            ]),
            v.description('Inbound SSO behavior.'),
          ),
        ),
        targetGroup: v.optional(
          v.pipe(v.string(), v.description('Immutable. Must be of the form `groups/{group}`.')),
        ),
        targetOrgUnit: v.optional(
          v.pipe(
            v.string(),
            v.description('Immutable. Must be of the form `orgUnits/{org_unit}`.'),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameApprove: t.procedure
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
        customer: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameBlock: t.procedure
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
        customer: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameCancel: t.procedure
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameCancelWipe: t.procedure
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
        customer: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1NameIsInvitableUser: t.procedure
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
    .output(IsInvitableUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameModifyMembershipRoles: t.procedure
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
        addRoles: v.optional(
          v.pipe(
            v.array(MembershipRoleSchema),
            v.description(
              'The `MembershipRole`s to be added. Adding or removing roles in the same request as updating roles is not supported. Must not be set if `update_roles_params` is set.',
            ),
          ),
        ),
        removeRoles: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The `name`s of the `MembershipRole`s to be removed. Adding or removing roles in the same request as updating roles is not supported. It is not possible to remove the `MEMBER` `MembershipRole`. If you wish to delete a `Membership`, call MembershipsService.DeleteMembership instead. Must not contain `MEMBER`. Must not be set if `update_roles_params` is set.',
            ),
          ),
        ),
        updateRolesParams: v.optional(
          v.pipe(
            v.array(UpdateMembershipRolesParamsSchema),
            v.description(
              'The `MembershipRole`s to be updated. Updating roles in the same request as adding or removing roles is not supported. Must not be set if either `add_roles` or `remove_roles` is set.',
            ),
          ),
        ),
      }),
    )
    .output(ModifyMembershipRolesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameMove: t.procedure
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
        customer: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Immutable. Customer on whose membership change is made. All authorization will happen on the role assignments of this customer. Format: customers/{$customerId} where `$customerId` is the `id` from the [Admin SDK `Customer` resource](https://developers.google.com/admin-sdk/directory/reference/rest/v1/customers). You may also use `customers/my_customer` to specify your own organization.',
            ),
          ),
        ),
        destinationOrgUnit: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Immutable. OrgUnit where the membership will be moved to. Format: orgUnits/{$orgUnitId} where `$orgUnitId` is the `orgUnitId` from the [Admin SDK `OrgUnit` resource](https://developers.google.com/admin-sdk/directory/reference/rest/v1/orgunits).',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameSend: t.procedure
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
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameWipe: t.procedure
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
        customer: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optional. [Resource name](https://cloud.google.com/apis/design/resource_names) of the customer. If you're using this API for your own organization, use `customers/my_customer` If you're using this API to manage another organization, use `customers/{customer_id}`, where customer_id is the customer to whom the device belongs.",
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentDeviceUsers: t.procedure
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
        customer: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListDeviceUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentIdpCredentials: t.procedure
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
    .output(ListIdpCredentialsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentIdpCredentialsAdd: t.procedure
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
        pemData: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'PEM encoded x509 certificate containing the public key for verifying IdP signatures.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentMemberships: t.procedure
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
        customer: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(v.union([v.literal('BASIC'), v.literal('FULL')])),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListOrgMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentMemberships: t.procedure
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
            v.description('Output only. The time when the `Membership` was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        deliverySetting: v.optional(
          v.pipe(
            v.picklist([
              'DELIVERY_SETTING_UNSPECIFIED',
              'ALL_MAIL',
              'DIGEST',
              'DAILY',
              'NONE',
              'DISABLED',
            ]),
            v.description('Output only. Delivery setting associated with the membership.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        memberKey: v.optional(
          v.pipe(
            EntityKeySchema,
            v.description(
              'Immutable. The `EntityKey` of the member. Either `member_key` or `preferred_member_key` must be set when calling MembershipsService.CreateMembership but not both; both shall be set when returned.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The [resource name](https://cloud.google.com/apis/design/resource_names) of the `Membership`. Shall be of the form `groups/{group_id}/memberships/{membership_id}`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        preferredMemberKey: v.optional(
          v.pipe(
            EntityKeySchema,
            v.description(
              'Required. Immutable. The `EntityKey` of the member. Either `member_key` or `preferred_member_key` must be set when calling MembershipsService.CreateMembership but not both; both shall be set when returned.',
            ),
          ),
        ),
        roles: v.optional(
          v.pipe(
            v.array(MembershipRoleSchema),
            v.description(
              'The `MembershipRole`s that apply to the `Membership`. If unspecified, defaults to a single `MembershipRole` with `name` `MEMBER`. Must not contain duplicate `MembershipRole`s with the same `name`.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist([
              'TYPE_UNSPECIFIED',
              'USER',
              'SERVICE_ACCOUNT',
              'GROUP',
              'SHARED_DRIVE',
              'OTHER',
            ]),
            v.description('Output only. The type of the membership.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the `Membership` was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentMembershipsCheckTransitiveMembership: t.procedure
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
        query: v.optional(v.string()),
      }),
    )
    .output(CheckTransitiveMembershipResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentMembershipsGetMembershipGraph: t.procedure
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
        query: v.optional(v.string()),
      }),
    )
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentMembershipsLookup: t.procedure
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
        'memberKey.id': v.optional(v.string()),
        'memberKey.namespace': v.optional(v.string()),
      }),
    )
    .output(LookupMembershipNameResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentMembershipsSearchDirectGroups: t.procedure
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
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        query: v.optional(v.string()),
      }),
    )
    .output(SearchDirectGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentMembershipsSearchTransitiveGroups: t.procedure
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
        query: v.optional(v.string()),
      }),
    )
    .output(SearchTransitiveGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentMembershipsSearchTransitiveMemberships: t.procedure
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
    .output(SearchTransitiveMembershipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentUserinvitations: t.procedure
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
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListUserInvitationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentLookup: t.procedure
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
        androidId: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        rawResourceId: v.optional(v.string()),
        userId: v.optional(v.string()),
      }),
    )
    .output(LookupSelfDeviceUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
