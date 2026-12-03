import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  OperationSchema,
  V2GetKeyStringResponseSchema,
  V2KeySchema,
  V2ListKeysResponseSchema,
  V2LookupKeyResponseSchema,
  V2RestrictionsSchema,
} from './components'

export const contract = {
  getV2KeysLookupKey: oc
    .route({
      method: 'GET',
      path: '/v2/keys:lookupKey',
      tags: ['keys'],
      description:
        'Find the parent project and resource name of the API key that matches the key string in the request. If the API key has been purged, resource name will not be set. The service account must have the `apikeys.keys.lookup` permission on the parent project.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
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
        keyString: z.string().exactOptional(),
      }),
    )
    .output(V2LookupKeyResponseSchema),
  getV2Name: oc
    .route({
      method: 'GET',
      path: '/v2/{name}',
      tags: ['projects'],
      description:
        "Gets the metadata for an API key. The key string of the API key isn't included in the response. NOTE: Key is a global resource; hence the only supported value for location is `global`.",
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
    .output(V2KeySchema),
  deleteV2Name: oc
    .route({
      method: 'DELETE',
      path: '/v2/{name}',
      tags: ['projects'],
      description:
        'Deletes an API key. Deleted key can be retrieved within 30 days of deletion. Afterward, key will be purged from the project. NOTE: Key is a global resource; hence the only supported value for location is `global`.',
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
    .output(OperationSchema),
  patchV2Name: oc
    .route({
      method: 'PATCH',
      path: '/v2/{name}',
      tags: ['projects'],
      description:
        "Patches the modifiable fields of an API key. The key string of the API key isn't included in the response. NOTE: Key is a global resource; hence the only supported value for location is `global`.",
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
        updateMask: z.string().exactOptional(),
        annotations: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Annotations is an unstructured key-value map stored with a policy that may be set by external tools to store and retrieve arbitrary metadata. They are not queryable and should be preserved when modifying objects.',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'Output only. A timestamp identifying the time this key was originally created.',
            readOnly: true,
          })
          .exactOptional(),
        deleteTime: z
          .string()
          .meta({
            description:
              'Output only. A timestamp when this key was deleted. If the resource is not deleted, this must be empty.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Human-readable display name of this key that you can modify. The maximum length is 63 characters.',
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'Output only. A checksum computed by the server based on the current value of the Key resource. This may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding. See https://google.aip.dev/154.',
            readOnly: true,
          })
          .exactOptional(),
        keyString: z
          .string()
          .meta({
            description:
              'Output only. An encrypted and signed value held by this key. This field can be accessed only through the `GetKeyString` method.',
            readOnly: true,
          })
          .exactOptional(),
        restrictions: V2RestrictionsSchema.exactOptional(),
        uid: z
          .string()
          .meta({ description: 'Output only. Unique id in UUID4 format.', readOnly: true })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. A timestamp identifying the time this key was last updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
  getV2NameKeyString: oc
    .route({
      method: 'GET',
      path: '/v2/{name}/keyString',
      tags: ['projects'],
      description:
        'Get the key string for an API key. NOTE: Key is a global resource; hence the only supported value for location is `global`.',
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
    .output(V2GetKeyStringResponseSchema),
  postV2NameUndelete: oc
    .route({
      method: 'POST',
      path: '/v2/{name}:undelete',
      tags: ['projects'],
      description:
        'Undeletes an API key which was deleted within 30 days. NOTE: Key is a global resource; hence the only supported value for location is `global`.',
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
  getV2ParentKeys: oc
    .route({
      method: 'GET',
      path: '/v2/{parent}/keys',
      tags: ['projects'],
      description:
        "Lists the API keys owned by a project. The key string of the API key isn't included in the response. NOTE: Key is a global resource; hence the only supported value for location is `global`.",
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
        showDeleted: z.stringbool().exactOptional(),
      }),
    )
    .output(V2ListKeysResponseSchema),
  postV2ParentKeys: oc
    .route({
      method: 'POST',
      path: '/v2/{parent}/keys',
      tags: ['projects'],
      description:
        'Creates a new API key. NOTE: Key is a global resource; hence the only supported value for location is `global`.',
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
        keyId: z.string().exactOptional(),
        annotations: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Annotations is an unstructured key-value map stored with a policy that may be set by external tools to store and retrieve arbitrary metadata. They are not queryable and should be preserved when modifying objects.',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'Output only. A timestamp identifying the time this key was originally created.',
            readOnly: true,
          })
          .exactOptional(),
        deleteTime: z
          .string()
          .meta({
            description:
              'Output only. A timestamp when this key was deleted. If the resource is not deleted, this must be empty.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Human-readable display name of this key that you can modify. The maximum length is 63 characters.',
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'Output only. A checksum computed by the server based on the current value of the Key resource. This may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding. See https://google.aip.dev/154.',
            readOnly: true,
          })
          .exactOptional(),
        keyString: z
          .string()
          .meta({
            description:
              'Output only. An encrypted and signed value held by this key. This field can be accessed only through the `GetKeyString` method.',
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The resource name of the key. The `name` has the form: `projects//locations/global/keys/`. For example: `projects/123456867718/locations/global/keys/b7ff1f9f-8275-410a-94dd-3855ee9b5dd2` NOTE: Key is a global resource; hence the only supported value for location is `global`.',
            readOnly: true,
          })
          .exactOptional(),
        restrictions: V2RestrictionsSchema.exactOptional(),
        uid: z
          .string()
          .meta({ description: 'Output only. Unique id in UUID4 format.', readOnly: true })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. A timestamp identifying the time this key was last updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema),
}
