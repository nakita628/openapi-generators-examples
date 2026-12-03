import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      projectId: v.string(),
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      userIp: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      pageToken: v.optional(v.string()),
      serviceAccountEmail: v.optional(v.string()),
      showDeletedKeys: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      userProject: v.optional(v.string()),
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
    v.object({
      projectId: v.string(),
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      userIp: v.optional(v.string()),
      serviceAccountEmail: v.string(),
      userProject: v.optional(v.string()),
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
    v.object({
      projectId: v.string(),
      accessId: v.string(),
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      userIp: v.optional(v.string()),
      userProject: v.optional(v.string()),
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
    v.object({
      projectId: v.string(),
      accessId: v.string(),
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      userIp: v.optional(v.string()),
      userProject: v.optional(v.string()),
      etag: v.optional(v.pipe(v.string(), v.description('HTTP 1.1 Entity tag for the HMAC key.'))),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description('The ID of the HMAC key, including the Project ID and the Access ID.'),
        ),
      ),
      kind: v.optional(
        v.pipe(
          v.optional(v.string(), 'storage#hmacKeyMetadata'),
          v.description(
            'The kind of item this is. For HMAC Key metadata, this is always storage#hmacKeyMetadata.',
          ),
        ),
      ),
      selfLink: v.optional(v.pipe(v.string(), v.description('The link to this resource.'))),
      serviceAccountEmail: v.optional(
        v.pipe(
          v.string(),
          v.description("The email address of the key's associated service account."),
        ),
      ),
      state: v.optional(
        v.pipe(
          v.string(),
          v.description('The state of the key. Can be one of ACTIVE, INACTIVE, or DELETED.'),
        ),
      ),
      timeCreated: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The creation time of the HMAC key in RFC 3339 format.'),
        ),
      ),
      updated: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The last modification time of the HMAC key metadata in RFC 3339 format.'),
        ),
      ),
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
    v.object({
      projectId: v.string(),
      accessId: v.string(),
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      userIp: v.optional(v.string()),
      userProject: v.optional(v.string()),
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
    v.object({
      projectId: v.string(),
      alt: v.optional(v.literal('json')),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      userIp: v.optional(v.string()),
      userProject: v.optional(v.string()),
    }),
  )
  .output(ServiceAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
