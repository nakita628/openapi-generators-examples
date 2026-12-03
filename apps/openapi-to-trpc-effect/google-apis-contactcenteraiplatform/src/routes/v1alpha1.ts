import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1alpha1Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          requestId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1alpha1Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          requestId: Schema.optionalKey(Schema.String),
          updateMask: Schema.optionalKey(Schema.String),
          adminUser: Schema.optionalKey(
            AdminUserSchema.annotate({
              description:
                'Optional. Info about the first admin user, such as given name and family name.',
            }),
          ),
          ccaipManagedUsers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Optional. Whether to enable users to be created in the CCAIP-instance concurrently to having users in Cloud identity',
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. [Output only] Create time stamp',
              readOnly: true,
            }),
          ),
          customerDomainPrefix: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. Immutable. At least 2 and max 16 char long, must conform to [RFC 1035](https://www.ietf.org/rfc/rfc1035.txt).',
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. A user friendly name for the ContactCenter.',
            }),
          ),
          instanceConfig: Schema.optionalKey(
            InstanceConfigSchema.annotate({
              description:
                'The configuration of this instance, it is currently immutable once created.',
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'Labels as key value pairs',
            }),
          ),
          samlParams: Schema.optionalKey(
            SAMLParamsSchema.annotate({
              description: 'Optional. Params that sets up Google as IdP.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'STATE_UNSPECIFIED',
              'STATE_DEPLOYING',
              'STATE_DEPLOYED',
              'STATE_TERMINATING',
              'STATE_FAILED',
              'STATE_TERMINATING_FAILED',
              'STATE_TERMINATED',
            ]).annotate({
              description: 'Output only. The state of this contact center.',
              readOnly: true,
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. [Output only] Update time stamp',
              readOnly: true,
            }),
          ),
          uris: Schema.optionalKey(
            URIsSchema.annotate({
              description: 'Output only. URIs to access the deployed ContactCenters.',
              readOnly: true,
            }),
          ),
          userEmail: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional. Email address of the first admin user.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1NameLocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListLocationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1NameOperations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListOperationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1NameCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentContactCenters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListContactCentersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentContactCenters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          contactCenterId: Schema.optionalKey(Schema.String),
          requestId: Schema.optionalKey(Schema.String),
          adminUser: Schema.optionalKey(
            AdminUserSchema.annotate({
              description:
                'Optional. Info about the first admin user, such as given name and family name.',
            }),
          ),
          ccaipManagedUsers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Optional. Whether to enable users to be created in the CCAIP-instance concurrently to having users in Cloud identity',
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. [Output only] Create time stamp',
              readOnly: true,
            }),
          ),
          customerDomainPrefix: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. Immutable. At least 2 and max 16 char long, must conform to [RFC 1035](https://www.ietf.org/rfc/rfc1035.txt).',
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. A user friendly name for the ContactCenter.',
            }),
          ),
          instanceConfig: Schema.optionalKey(
            InstanceConfigSchema.annotate({
              description:
                'The configuration of this instance, it is currently immutable once created.',
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'Labels as key value pairs',
            }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'name of resource' })),
          samlParams: Schema.optionalKey(
            SAMLParamsSchema.annotate({
              description: 'Optional. Params that sets up Google as IdP.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'STATE_UNSPECIFIED',
              'STATE_DEPLOYING',
              'STATE_DEPLOYED',
              'STATE_TERMINATING',
              'STATE_FAILED',
              'STATE_TERMINATING_FAILED',
              'STATE_TERMINATED',
            ]).annotate({
              description: 'Output only. The state of this contact center.',
              readOnly: true,
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. [Output only] Update time stamp',
              readOnly: true,
            }),
          ),
          uris: Schema.optionalKey(
            URIsSchema.annotate({
              description: 'Output only. URIs to access the deployed ContactCenters.',
              readOnly: true,
            }),
          ),
          userEmail: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional. Email address of the first admin user.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentQueryContactCenterQuota: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactCenterQuotaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
