import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DeletedShareSchema,
  OCSMetaSchema,
  RemoteShareSchema,
  ShareSchema,
  ShareesRecommendedResultSchema,
  ShareesSearchResultSchema,
} from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsFilesSharingApiV1Shares: t.procedure
    .input(
      v.object({
        shared_with_me: v.optional(v.string(), 'false'),
        reshares: v.optional(v.string(), 'false'),
        subfiles: v.optional(v.string(), 'false'),
        path: v.optional(v.string(), ''),
        include_tags: v.optional(v.string(), 'false'),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ShareSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesSharingApiV1Shares: t.procedure
    .input(
      v.object({
        path: v.pipe(v.optional(v.nullable(v.string()), null), v.description('Path of the share')),
        permissions: v.pipe(
          v.optional(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            null,
          ),
          v.description('Permissions for the share'),
        ),
        shareType: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            -1n,
          ),
          v.description('Type of the share'),
        ),
        shareWith: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('The entity this should be shared with'),
        ),
        publicUpload: v.pipe(
          v.optional(v.nullable(v.picklist(['true', 'false'])), null),
          v.description('If public uploading is allowed (deprecated)'),
        ),
        password: v.pipe(v.optional(v.string(), ''), v.description('Password for the share')),
        sendPasswordByTalk: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Send the password for the share over Talk'),
        ),
        expireDate: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description(
            "The expiry date of the share in the user's timezone at 00:00. If $expireDate is not supplied or set to `null`, the system default will be used.",
          ),
        ),
        note: v.pipe(v.optional(v.string(), ''), v.description('Note for the share')),
        label: v.pipe(
          v.optional(v.string(), ''),
          v.description('Label for the share (only used in link and email)'),
        ),
        attributes: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Additional attributes for the share'),
        ),
        sendMail: v.pipe(
          v.optional(v.nullable(v.picklist(['false', 'true'])), null),
          v.description('Send a mail to the recipient'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesSharingApiV1SharesInherited: t.procedure
    .input(v.object({ path: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ShareSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesSharingApiV1SharesPending: t.procedure
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ShareSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesSharingApiV1SharesId: t.procedure
    .input(v.object({ id: v.string(), include_tags: v.optional(v.boolean(), false) }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ShareSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsFilesSharingApiV1SharesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        permissions: v.pipe(
          v.optional(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            null,
          ),
          v.description('New permissions'),
        ),
        password: v.pipe(v.optional(v.nullable(v.string()), null), v.description('New password')),
        sendPasswordByTalk: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('New condition if the password should be send over Talk'),
        ),
        publicUpload: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('New condition if public uploading is allowed'),
        ),
        expireDate: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('New expiry date'),
        ),
        note: v.pipe(v.optional(v.nullable(v.string()), null), v.description('New note')),
        label: v.pipe(v.optional(v.nullable(v.string()), null), v.description('New label')),
        hideDownload: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('New condition if the download should be hidden'),
        ),
        attributes: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('New additional attributes'),
        ),
        sendMail: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description(
            'if the share should be send by mail. Considering the share already exists, no mail will be send after the share is updated. You will have to use the sendMail action to send the mail.',
          ),
        ),
        token: v.pipe(v.optional(v.nullable(v.string()), null), v.description('New token')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsFilesSharingApiV1SharesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesSharingApiV1SharesIdSendEmail: t.procedure
    .input(
      v.object({
        id: v.string(),
        password: v.pipe(
          v.optional(v.string(), ''),
          v.description('the password to check against. Necessary for password protected shares.'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesSharingApiV1SharesPendingId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesSharingApiV1Deletedshares: t.procedure
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(DeletedShareSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesSharingApiV1DeletedsharesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesSharingApiV1Sharees: t.procedure
    .input(
      v.object({
        search: v.optional(v.string(), ''),
        itemType: v.optional(v.nullable(v.string()), null),
        page: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          1n,
        ),
        perPage: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          200n,
        ),
        shareType: v.optional(
          v.nullable(
            v.union([
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.array(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ),
            ]),
          ),
          null,
        ),
        lookup: v.optional(v.boolean(), false),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareesSearchResultSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesSharingApiV1ShareesRecommended: t.procedure
    .input(
      v.object({
        itemType: v.string(),
        shareType: v.optional(
          v.nullable(
            v.union([
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.array(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ),
            ]),
          ),
          null,
        ),
      }),
    )
    .output(
      v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareesRecommendedResultSchema }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesSharingApiV1RemoteShares: t.procedure
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(RemoteShareSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesSharingApiV1RemoteSharesPending: t.procedure
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(RemoteShareSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesSharingApiV1RemoteSharesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RemoteShareSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsFilesSharingApiV1RemoteSharesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesSharingApiV1Token: t.procedure
    .output(
      v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.object({ token: v.string() }) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
