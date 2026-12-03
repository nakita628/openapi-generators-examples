import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AdminUserSchema,
  ContactCenterQuotaSchema,
  EmptySchema,
  InstanceConfigSchema,
  ListContactCentersResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  OperationSchema,
  SAMLParamsSchema,
  URIsSchema,
} from '../components'

const t = initTRPC.create()

export const v1alpha1Router = t.router({
  getV1alpha1Name: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1alpha1Name: t.procedure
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
        requestId: v.optional(v.string()),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1alpha1Name: t.procedure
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
        requestId: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        adminUser: v.optional(
          v.pipe(
            AdminUserSchema,
            v.description(
              'Optional. Info about the first admin user, such as given name and family name.',
            ),
          ),
        ),
        ccaipManagedUsers: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. Whether to enable users to be created in the CCAIP-instance concurrently to having users in Cloud identity',
            ),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. [Output only] Create time stamp'),
            v.metadata({ readOnly: true }),
          ),
        ),
        customerDomainPrefix: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Immutable. At least 2 and max 16 char long, must conform to [RFC 1035](https://www.ietf.org/rfc/rfc1035.txt).',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. A user friendly name for the ContactCenter.'),
          ),
        ),
        instanceConfig: v.optional(
          v.pipe(
            InstanceConfigSchema,
            v.description(
              'The configuration of this instance, it is currently immutable once created.',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.description('Labels as key value pairs')),
        ),
        samlParams: v.optional(
          v.pipe(SAMLParamsSchema, v.description('Optional. Params that sets up Google as IdP.')),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'STATE_DEPLOYING',
              'STATE_DEPLOYED',
              'STATE_TERMINATING',
              'STATE_FAILED',
              'STATE_TERMINATING_FAILED',
              'STATE_TERMINATED',
            ]),
            v.description('Output only. The state of this contact center.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. [Output only] Update time stamp'),
            v.metadata({ readOnly: true }),
          ),
        ),
        uris: v.optional(
          v.pipe(
            URIsSchema,
            v.description('Output only. URIs to access the deployed ContactCenters.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        userEmail: v.optional(
          v.pipe(v.string(), v.description('Optional. Email address of the first admin user.')),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1NameLocations: t.procedure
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
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1NameOperations: t.procedure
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
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1NameCancel: t.procedure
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
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentContactCenters: t.procedure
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
    .output(ListContactCentersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentContactCenters: t.procedure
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
        contactCenterId: v.optional(v.string()),
        requestId: v.optional(v.string()),
        adminUser: v.optional(
          v.pipe(
            AdminUserSchema,
            v.description(
              'Optional. Info about the first admin user, such as given name and family name.',
            ),
          ),
        ),
        ccaipManagedUsers: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. Whether to enable users to be created in the CCAIP-instance concurrently to having users in Cloud identity',
            ),
          ),
        ),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. [Output only] Create time stamp'),
            v.metadata({ readOnly: true }),
          ),
        ),
        customerDomainPrefix: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Immutable. At least 2 and max 16 char long, must conform to [RFC 1035](https://www.ietf.org/rfc/rfc1035.txt).',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. A user friendly name for the ContactCenter.'),
          ),
        ),
        instanceConfig: v.optional(
          v.pipe(
            InstanceConfigSchema,
            v.description(
              'The configuration of this instance, it is currently immutable once created.',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.description('Labels as key value pairs')),
        ),
        name: v.optional(v.pipe(v.string(), v.description('name of resource'))),
        samlParams: v.optional(
          v.pipe(SAMLParamsSchema, v.description('Optional. Params that sets up Google as IdP.')),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'STATE_DEPLOYING',
              'STATE_DEPLOYED',
              'STATE_TERMINATING',
              'STATE_FAILED',
              'STATE_TERMINATING_FAILED',
              'STATE_TERMINATED',
            ]),
            v.description('Output only. The state of this contact center.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. [Output only] Update time stamp'),
            v.metadata({ readOnly: true }),
          ),
        ),
        uris: v.optional(
          v.pipe(
            URIsSchema,
            v.description('Output only. URIs to access the deployed ContactCenters.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        userEmail: v.optional(
          v.pipe(v.string(), v.description('Optional. Email address of the first admin user.')),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentQueryContactCenterQuota: t.procedure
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
      }),
    )
    .output(ContactCenterQuotaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
