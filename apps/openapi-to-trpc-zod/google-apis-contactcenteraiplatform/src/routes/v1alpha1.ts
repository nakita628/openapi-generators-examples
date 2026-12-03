import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1alpha1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        requestId: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1alpha1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        requestId: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        adminUser: AdminUserSchema.meta({
          description:
            'Optional. Info about the first admin user, such as given name and family name.',
        }).exactOptional(),
        ccaipManagedUsers: z
          .boolean()
          .meta({
            description:
              'Optional. Whether to enable users to be created in the CCAIP-instance concurrently to having users in Cloud identity',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. [Output only] Create time stamp', readOnly: true })
          .exactOptional(),
        customerDomainPrefix: z
          .string()
          .meta({
            description:
              'Required. Immutable. At least 2 and max 16 char long, must conform to [RFC 1035](https://www.ietf.org/rfc/rfc1035.txt).',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Required. A user friendly name for the ContactCenter.' })
          .exactOptional(),
        instanceConfig: InstanceConfigSchema.meta({
          description:
            'The configuration of this instance, it is currently immutable once created.',
        }).exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Labels as key value pairs' })
          .exactOptional(),
        samlParams: SAMLParamsSchema.meta({
          description: 'Optional. Params that sets up Google as IdP.',
        }).exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'STATE_DEPLOYING',
            'STATE_DEPLOYED',
            'STATE_TERMINATING',
            'STATE_FAILED',
            'STATE_TERMINATING_FAILED',
            'STATE_TERMINATED',
          ])
          .meta({ description: 'Output only. The state of this contact center.', readOnly: true })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Output only. [Output only] Update time stamp', readOnly: true })
          .exactOptional(),
        uris: URIsSchema.meta({
          description: 'Output only. URIs to access the deployed ContactCenters.',
          readOnly: true,
        }).exactOptional(),
        userEmail: z
          .string()
          .meta({ description: 'Optional. Email address of the first admin user.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1NameLocations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1NameOperations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1NameCancel: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentContactCenters: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListContactCentersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentContactCenters: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        contactCenterId: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
        adminUser: AdminUserSchema.meta({
          description:
            'Optional. Info about the first admin user, such as given name and family name.',
        }).exactOptional(),
        ccaipManagedUsers: z
          .boolean()
          .meta({
            description:
              'Optional. Whether to enable users to be created in the CCAIP-instance concurrently to having users in Cloud identity',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. [Output only] Create time stamp', readOnly: true })
          .exactOptional(),
        customerDomainPrefix: z
          .string()
          .meta({
            description:
              'Required. Immutable. At least 2 and max 16 char long, must conform to [RFC 1035](https://www.ietf.org/rfc/rfc1035.txt).',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ description: 'Required. A user friendly name for the ContactCenter.' })
          .exactOptional(),
        instanceConfig: InstanceConfigSchema.meta({
          description:
            'The configuration of this instance, it is currently immutable once created.',
        }).exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Labels as key value pairs' })
          .exactOptional(),
        name: z.string().meta({ description: 'name of resource' }).exactOptional(),
        samlParams: SAMLParamsSchema.meta({
          description: 'Optional. Params that sets up Google as IdP.',
        }).exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'STATE_DEPLOYING',
            'STATE_DEPLOYED',
            'STATE_TERMINATING',
            'STATE_FAILED',
            'STATE_TERMINATING_FAILED',
            'STATE_TERMINATED',
          ])
          .meta({ description: 'Output only. The state of this contact center.', readOnly: true })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Output only. [Output only] Update time stamp', readOnly: true })
          .exactOptional(),
        uris: URIsSchema.meta({
          description: 'Output only. URIs to access the deployed ContactCenters.',
          readOnly: true,
        }).exactOptional(),
        userEmail: z
          .string()
          .meta({ description: 'Optional. Email address of the first admin user.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentQueryContactCenterQuota: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
      }),
    )
    .output(ContactCenterQuotaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
