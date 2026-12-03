import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  HmacKeyMetadataSchema,
  HmacKeySchema,
  HmacKeysMetadataSchema,
  ServiceAccountSchema,
} from '../components'

const t = initTRPC.create()

export const projectsRouter = t.router({
  getProjectsProjectIdHmacKeys: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        projectId: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        pageToken: v.optional(v.string()),
        serviceAccountEmail: v.optional(v.string()),
        showDeletedKeys: v.optional(v.boolean()),
        userProject: v.optional(v.string()),
      }),
    )
    .output(HmacKeysMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdHmacKeys: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        projectId: v.string(),
        serviceAccountEmail: v.string(),
        userProject: v.optional(v.string()),
      }),
    )
    .output(HmacKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdHmacKeysAccessId: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        projectId: v.string(),
        accessId: v.string(),
        userProject: v.optional(v.string()),
      }),
    )
    .output(HmacKeyMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsProjectIdHmacKeysAccessId: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        projectId: v.string(),
        accessId: v.string(),
        userProject: v.optional(v.string()),
        etag: v.optional(
          v.pipe(v.string(), v.description('HTTP 1.1 Entity tag for the HMAC key.')),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the HMAC key, including the Project ID and the Access ID.'),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'storage#hmacKeyMetadata'),
          v.description(
            'The kind of item this is. For HMAC Key metadata, this is always storage#hmacKeyMetadata.',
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
            v.description(
              'The last modification time of the HMAC key metadata in RFC 3339 format.',
            ),
          ),
        ),
      }),
    )
    .output(HmacKeyMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdHmacKeysAccessId: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        projectId: v.string(),
        accessId: v.string(),
        userProject: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdServiceAccount: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userIp: v.optional(v.string()),
        projectId: v.string(),
        userProject: v.optional(v.string()),
      }),
    )
    .output(ServiceAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
