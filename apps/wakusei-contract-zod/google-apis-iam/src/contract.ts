import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  GoogleIamV2ListPoliciesResponseSchema,
  GoogleIamV2PolicyRuleSchema,
  GoogleLongrunningOperationSchema,
} from './components'

export const contract = {
  getV2Name: oc
    .route({
      method: 'GET',
      path: '/v2/{name}',
      tags: ['policies'],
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
    .output(GoogleLongrunningOperationSchema),
  putV2Name: oc
    .route({
      method: 'PUT',
      path: '/v2/{name}',
      tags: ['policies'],
      description:
        'Updates the specified policy. You can update only the rules and the display name for the policy. To update a policy, you should use a read-modify-write loop: 1. Use GetPolicy to read the current version of the policy. 2. Modify the policy as needed. 3. Use `UpdatePolicy` to write the updated policy. This pattern helps prevent conflicts between concurrent updates.',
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
        annotations: z
          .record(z.string(), z.string())
          .meta({
            description:
              'A key-value map to store arbitrary metadata for the `Policy`. Keys can be up to 63 characters. Values can be up to 255 characters.',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time when the `Policy` was created.',
            readOnly: true,
          })
          .exactOptional(),
        deleteTime: z
          .string()
          .meta({
            description:
              'Output only. The time when the `Policy` was deleted. Empty if the policy is not deleted.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'A user-specified description of the `Policy`. This value can be up to 63 characters.',
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'An opaque tag that identifies the current version of the `Policy`. IAM uses this value to help manage concurrent updates, so they do not cause one update to be overwritten by another. If this field is present in a CreatePolicyRequest, the value is ignored.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Output only. The kind of the `Policy`. Always contains the value `DenyPolicy`.',
            readOnly: true,
          })
          .exactOptional(),
        rules: z
          .array(GoogleIamV2PolicyRuleSchema)
          .meta({
            description:
              'A list of rules that specify the behavior of the `Policy`. All of the rules should be of the `kind` specified in the `Policy`.',
          })
          .exactOptional(),
        uid: z
          .string()
          .meta({
            description:
              'Immutable. The globally unique ID of the `Policy`. Assigned automatically when the `Policy` is created.',
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The time when the `Policy` was last updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  deleteV2Name: oc
    .route({
      method: 'DELETE',
      path: '/v2/{name}',
      tags: ['policies'],
      description: 'Deletes a policy. This action is permanent.',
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
        etag: z.string().exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV2Parent: oc
    .route({
      method: 'GET',
      path: '/v2/{parent}',
      tags: ['policies'],
      description:
        'Retrieves the policies of the specified kind that are attached to a resource. The response lists only policy metadata. In particular, policy rules are omitted.',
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
    .output(GoogleIamV2ListPoliciesResponseSchema),
  postV2Parent: oc
    .route({
      method: 'POST',
      path: '/v2/{parent}',
      tags: ['policies'],
      description: 'Creates a policy.',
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
        policyId: z.string().exactOptional(),
        annotations: z
          .record(z.string(), z.string())
          .meta({
            description:
              'A key-value map to store arbitrary metadata for the `Policy`. Keys can be up to 63 characters. Values can be up to 255 characters.',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time when the `Policy` was created.',
            readOnly: true,
          })
          .exactOptional(),
        deleteTime: z
          .string()
          .meta({
            description:
              'Output only. The time when the `Policy` was deleted. Empty if the policy is not deleted.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'A user-specified description of the `Policy`. This value can be up to 63 characters.',
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'An opaque tag that identifies the current version of the `Policy`. IAM uses this value to help manage concurrent updates, so they do not cause one update to be overwritten by another. If this field is present in a CreatePolicyRequest, the value is ignored.',
          })
          .exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Output only. The kind of the `Policy`. Always contains the value `DenyPolicy`.',
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Immutable. The resource name of the `Policy`, which must be unique. Format: `policies/{attachment_point}/denypolicies/{policy_id}` The attachment point is identified by its URL-encoded full resource name, which means that the forward-slash character, `/`, must be written as `%2F`. For example, `policies/cloudresourcemanager.googleapis.com%2Fprojects%2Fmy-project/denypolicies/my-deny-policy`. For organizations and folders, use the numeric ID in the full resource name. For projects, requests can use the alphanumeric or the numeric ID. Responses always contain the numeric ID.',
          })
          .exactOptional(),
        rules: z
          .array(GoogleIamV2PolicyRuleSchema)
          .meta({
            description:
              'A list of rules that specify the behavior of the `Policy`. All of the rules should be of the `kind` specified in the `Policy`.',
          })
          .exactOptional(),
        uid: z
          .string()
          .meta({
            description:
              'Immutable. The globally unique ID of the `Policy`. Assigned automatically when the `Policy` is created.',
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The time when the `Policy` was last updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
}
