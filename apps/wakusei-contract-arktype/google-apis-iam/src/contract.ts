import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        name: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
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
      type({
        name: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'annotations?': type({ '[string]': 'string' }).describe(
          'A key-value map to store arbitrary metadata for the `Policy`. Keys can be up to 63 characters. Values can be up to 255 characters.',
        ),
        'createTime?': type('string').describe(
          'Output only. The time when the `Policy` was created.',
        ),
        'deleteTime?': type('string').describe(
          'Output only. The time when the `Policy` was deleted. Empty if the policy is not deleted.',
        ),
        'displayName?': type('string').describe(
          'A user-specified description of the `Policy`. This value can be up to 63 characters.',
        ),
        'etag?': type('string').describe(
          'An opaque tag that identifies the current version of the `Policy`. IAM uses this value to help manage concurrent updates, so they do not cause one update to be overwritten by another. If this field is present in a CreatePolicyRequest, the value is ignored.',
        ),
        'kind?': type('string').describe(
          'Output only. The kind of the `Policy`. Always contains the value `DenyPolicy`.',
        ),
        'rules?': type(GoogleIamV2PolicyRuleSchema)
          .array()
          .describe(
            'A list of rules that specify the behavior of the `Policy`. All of the rules should be of the `kind` specified in the `Policy`.',
          ),
        'uid?': type('string').describe(
          'Immutable. The globally unique ID of the `Policy`. Assigned automatically when the `Policy` is created.',
        ),
        'updateTime?': type('string').describe(
          'Output only. The time when the `Policy` was last updated.',
        ),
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
      type({
        name: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'etag?': type('string'),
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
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
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'policyId?': type('string'),
        'annotations?': type({ '[string]': 'string' }).describe(
          'A key-value map to store arbitrary metadata for the `Policy`. Keys can be up to 63 characters. Values can be up to 255 characters.',
        ),
        'createTime?': type('string').describe(
          'Output only. The time when the `Policy` was created.',
        ),
        'deleteTime?': type('string').describe(
          'Output only. The time when the `Policy` was deleted. Empty if the policy is not deleted.',
        ),
        'displayName?': type('string').describe(
          'A user-specified description of the `Policy`. This value can be up to 63 characters.',
        ),
        'etag?': type('string').describe(
          'An opaque tag that identifies the current version of the `Policy`. IAM uses this value to help manage concurrent updates, so they do not cause one update to be overwritten by another. If this field is present in a CreatePolicyRequest, the value is ignored.',
        ),
        'kind?': type('string').describe(
          'Output only. The kind of the `Policy`. Always contains the value `DenyPolicy`.',
        ),
        'name?': type('string').describe(
          'Immutable. The resource name of the `Policy`, which must be unique. Format: `policies/{attachment_point}/denypolicies/{policy_id}` The attachment point is identified by its URL-encoded full resource name, which means that the forward-slash character, `/`, must be written as `%2F`. For example, `policies/cloudresourcemanager.googleapis.com%2Fprojects%2Fmy-project/denypolicies/my-deny-policy`. For organizations and folders, use the numeric ID in the full resource name. For projects, requests can use the alphanumeric or the numeric ID. Responses always contain the numeric ID.',
        ),
        'rules?': type(GoogleIamV2PolicyRuleSchema)
          .array()
          .describe(
            'A list of rules that specify the behavior of the `Policy`. All of the rules should be of the `kind` specified in the `Policy`.',
          ),
        'uid?': type('string').describe(
          'Immutable. The globally unique ID of the `Policy`. Assigned automatically when the `Policy` is created.',
        ),
        'updateTime?': type('string').describe(
          'Output only. The time when the `Policy` was last updated.',
        ),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
}
