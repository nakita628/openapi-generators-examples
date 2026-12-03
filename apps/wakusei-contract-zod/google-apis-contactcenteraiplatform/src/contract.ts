import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getV1alpha1Name: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{name}',
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(OperationSchema),
  deleteV1alpha1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1alpha1/{name}',
      tags: ['projects'],
      description:
        "Deletes a long-running operation. This method indicates that the client is no longer interested in the operation result. It does not cancel the operation. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema),
  patchV1alpha1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1alpha1/{name}',
      tags: ['projects'],
      description: 'Updates the parameters of a single ContactCenter.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        adminUser: AdminUserSchema.exactOptional(),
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
        instanceConfig: InstanceConfigSchema.exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Labels as key value pairs' })
          .exactOptional(),
        samlParams: SAMLParamsSchema.exactOptional(),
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
        uris: URIsSchema.exactOptional(),
        userEmail: z
          .string()
          .meta({ description: 'Optional. Email address of the first admin user.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1alpha1NameLocations: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{name}/locations',
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListLocationsResponseSchema),
  getV1alpha1NameOperations: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{name}/operations',
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListOperationsResponseSchema),
  postV1alpha1NameCancel: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{name}:cancel',
      tags: ['projects'],
      description:
        "Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema),
  getV1alpha1ParentContactCenters: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{parent}/contactCenters',
      tags: ['projects'],
      description: 'Lists ContactCenters in a given project and location.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListContactCentersResponseSchema),
  postV1alpha1ParentContactCenters: oc
    .route({
      method: 'POST',
      path: '/v1alpha1/{parent}/contactCenters',
      tags: ['projects'],
      description: 'Creates a new ContactCenter in a given project and location.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        contactCenterId: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
        adminUser: AdminUserSchema.exactOptional(),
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
        instanceConfig: InstanceConfigSchema.exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({ description: 'Labels as key value pairs' })
          .exactOptional(),
        name: z.string().meta({ description: 'name of resource' }).exactOptional(),
        samlParams: SAMLParamsSchema.exactOptional(),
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
        uris: URIsSchema.exactOptional(),
        userEmail: z
          .string()
          .meta({ description: 'Optional. Email address of the first admin user.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV1alpha1ParentQueryContactCenterQuota: oc
    .route({
      method: 'GET',
      path: '/v1alpha1/{parent}:queryContactCenterQuota',
      tags: ['projects'],
      description:
        'Queries the contact center quota, an aggregation over all the projects, that belongs to the billing account, which the input project belongs to.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(ContactCenterQuotaSchema),
}
