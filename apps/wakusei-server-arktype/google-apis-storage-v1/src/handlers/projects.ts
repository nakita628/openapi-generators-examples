import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  HmacKeyMetadataSchema,
  HmacKeySchema,
  HmacKeysMetadataSchema,
  ServiceAccountSchema,
} from '../components'

export const getProjectsProjectIdHmacKeys = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/hmacKeys',
    tags: ['projects'],
    description: 'Retrieves a list of HMAC keys matching the criteria.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'uploadType?': type('string'),
      'userIp?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'pageToken?': type('string'),
      'serviceAccountEmail?': type('string'),
      'showDeletedKeys?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'userProject?': type('string'),
    }),
  )
  .output(HmacKeysMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdHmacKeys = os
  .route({
    method: 'POST',
    path: '/projects/{projectId}/hmacKeys',
    tags: ['projects'],
    description: 'Creates a new HMAC key for the specified service account.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'uploadType?': type('string'),
      'userIp?': type('string'),
      serviceAccountEmail: type('string'),
      'userProject?': type('string'),
    }),
  )
  .output(HmacKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdHmacKeysAccessId = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/hmacKeys/{accessId}',
    tags: ['projects'],
    description: "Retrieves an HMAC key's metadata",
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      accessId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'uploadType?': type('string'),
      'userIp?': type('string'),
      'userProject?': type('string'),
    }),
  )
  .output(HmacKeyMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectsProjectIdHmacKeysAccessId = os
  .route({
    method: 'PUT',
    path: '/projects/{projectId}/hmacKeys/{accessId}',
    tags: ['projects'],
    description:
      'Updates the state of an HMAC key. See the HMAC Key resource descriptor for valid states.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      accessId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'uploadType?': type('string'),
      'userIp?': type('string'),
      'userProject?': type('string'),
      'etag?': type('string').describe('HTTP 1.1 Entity tag for the HMAC key.'),
      'id?': type('string').describe(
        'The ID of the HMAC key, including the Project ID and the Access ID.',
      ),
      'kind?': type('string').describe(
        'The kind of item this is. For HMAC Key metadata, this is always storage#hmacKeyMetadata.',
      ),
      'selfLink?': type('string').describe('The link to this resource.'),
      'serviceAccountEmail?': type('string').describe(
        "The email address of the key's associated service account.",
      ),
      'state?': type('string').describe(
        'The state of the key. Can be one of ACTIVE, INACTIVE, or DELETED.',
      ),
      'timeCreated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The creation time of the HMAC key in RFC 3339 format.'),
      'updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The last modification time of the HMAC key metadata in RFC 3339 format.'),
    }),
  )
  .output(HmacKeyMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsProjectIdHmacKeysAccessId = os
  .route({
    method: 'DELETE',
    path: '/projects/{projectId}/hmacKeys/{accessId}',
    tags: ['projects'],
    description: 'Deletes an HMAC key.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      accessId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'uploadType?': type('string'),
      'userIp?': type('string'),
      'userProject?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdServiceAccount = os
  .route({
    method: 'GET',
    path: '/projects/{projectId}/serviceAccount',
    tags: ['projects'],
    description: "Get the email address of this project's Google Cloud Storage service account.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      projectId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'uploadType?': type('string'),
      'userIp?': type('string'),
      'userProject?': type('string'),
    }),
  )
  .output(ServiceAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
