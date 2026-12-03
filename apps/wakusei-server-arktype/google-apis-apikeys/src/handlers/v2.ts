import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  OperationSchema,
  V2GetKeyStringResponseSchema,
  V2KeySchema,
  V2ListKeysResponseSchema,
  V2LookupKeyResponseSchema,
  V2RestrictionsSchema,
} from '../components'

export const getV2KeysLookupKey = os
  .route({
    method: 'GET',
    path: '/v2/keys:lookupKey',
    tags: ['keys'],
    description:
      'Find the parent project and resource name of the API key that matches the key string in the request. If the API key has been purged, resource name will not be set. The service account must have the `apikeys.keys.lookup` permission on the parent project.',
    successDescription: 'Successful response',
  })
  .input(
    type({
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
      'keyString?': type('string'),
    }),
  )
  .output(V2LookupKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2Name = os
  .route({
    method: 'GET',
    path: '/v2/{name}',
    tags: ['projects'],
    description:
      "Gets the metadata for an API key. The key string of the API key isn't included in the response. NOTE: Key is a global resource; hence the only supported value for location is `global`.",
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
  .output(V2KeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV2Name = os
  .route({
    method: 'DELETE',
    path: '/v2/{name}',
    tags: ['projects'],
    description:
      'Deletes an API key. Deleted key can be retrieved within 30 days of deletion. Afterward, key will be purged from the project. NOTE: Key is a global resource; hence the only supported value for location is `global`.',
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
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV2Name = os
  .route({
    method: 'PATCH',
    path: '/v2/{name}',
    tags: ['projects'],
    description:
      "Patches the modifiable fields of an API key. The key string of the API key isn't included in the response. NOTE: Key is a global resource; hence the only supported value for location is `global`.",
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
      'updateMask?': type('string'),
      'annotations?': type({ '[string]': 'string' }).describe(
        'Annotations is an unstructured key-value map stored with a policy that may be set by external tools to store and retrieve arbitrary metadata. They are not queryable and should be preserved when modifying objects.',
      ),
      'createTime?': type('string').describe(
        'Output only. A timestamp identifying the time this key was originally created.',
      ),
      'deleteTime?': type('string').describe(
        'Output only. A timestamp when this key was deleted. If the resource is not deleted, this must be empty.',
      ),
      'displayName?': type('string').describe(
        'Human-readable display name of this key that you can modify. The maximum length is 63 characters.',
      ),
      'etag?': type('string').describe(
        'Output only. A checksum computed by the server based on the current value of the Key resource. This may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding. See https://google.aip.dev/154.',
      ),
      'keyString?': type('string').describe(
        'Output only. An encrypted and signed value held by this key. This field can be accessed only through the `GetKeyString` method.',
      ),
      'restrictions?': V2RestrictionsSchema,
      'uid?': type('string').describe('Output only. Unique id in UUID4 format.'),
      'updateTime?': type('string').describe(
        'Output only. A timestamp identifying the time this key was last updated.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2NameKeyString = os
  .route({
    method: 'GET',
    path: '/v2/{name}/keyString',
    tags: ['projects'],
    description:
      'Get the key string for an API key. NOTE: Key is a global resource; hence the only supported value for location is `global`.',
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
  .output(V2GetKeyStringResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2NameUndelete = os
  .route({
    method: 'POST',
    path: '/v2/{name}:undelete',
    tags: ['projects'],
    description:
      'Undeletes an API key which was deleted within 30 days. NOTE: Key is a global resource; hence the only supported value for location is `global`.',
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
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV2ParentKeys = os
  .route({
    method: 'GET',
    path: '/v2/{parent}/keys',
    tags: ['projects'],
    description:
      "Lists the API keys owned by a project. The key string of the API key isn't included in the response. NOTE: Key is a global resource; hence the only supported value for location is `global`.",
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
      'showDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(V2ListKeysResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV2ParentKeys = os
  .route({
    method: 'POST',
    path: '/v2/{parent}/keys',
    tags: ['projects'],
    description:
      'Creates a new API key. NOTE: Key is a global resource; hence the only supported value for location is `global`.',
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
      'keyId?': type('string'),
      'annotations?': type({ '[string]': 'string' }).describe(
        'Annotations is an unstructured key-value map stored with a policy that may be set by external tools to store and retrieve arbitrary metadata. They are not queryable and should be preserved when modifying objects.',
      ),
      'createTime?': type('string').describe(
        'Output only. A timestamp identifying the time this key was originally created.',
      ),
      'deleteTime?': type('string').describe(
        'Output only. A timestamp when this key was deleted. If the resource is not deleted, this must be empty.',
      ),
      'displayName?': type('string').describe(
        'Human-readable display name of this key that you can modify. The maximum length is 63 characters.',
      ),
      'etag?': type('string').describe(
        'Output only. A checksum computed by the server based on the current value of the Key resource. This may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding. See https://google.aip.dev/154.',
      ),
      'keyString?': type('string').describe(
        'Output only. An encrypted and signed value held by this key. This field can be accessed only through the `GetKeyString` method.',
      ),
      'name?': type('string').describe(
        'Output only. The resource name of the key. The `name` has the form: `projects//locations/global/keys/`. For example: `projects/123456867718/locations/global/keys/b7ff1f9f-8275-410a-94dd-3855ee9b5dd2` NOTE: Key is a global resource; hence the only supported value for location is `global`.',
      ),
      'restrictions?': V2RestrictionsSchema,
      'uid?': type('string').describe('Output only. Unique id in UUID4 format.'),
      'updateTime?': type('string').describe(
        'Output only. A timestamp identifying the time this key was last updated.',
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
