import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        shared_with_me: z.string().default('false').exactOptional(),
        reshares: z.string().default('false').exactOptional(),
        subfiles: z.string().default('false').exactOptional(),
        path: z.string().default('').exactOptional(),
        include_tags: z.string().default('false').exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ShareSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesSharingApiV1Shares: t.procedure
    .input(
      z.object({
        path: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Path of the share' })
          .exactOptional(),
        permissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .default(null)
          .meta({ description: 'Permissions for the share' })
          .exactOptional(),
        shareType: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(-1n)
          .meta({ description: 'Type of the share' })
          .exactOptional(),
        shareWith: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'The entity this should be shared with' })
          .exactOptional(),
        publicUpload: z
          .enum(['true', 'false'])
          .nullable()
          .default(null)
          .meta({ description: 'If public uploading is allowed (deprecated)' })
          .exactOptional(),
        password: z
          .string()
          .default('')
          .meta({ description: 'Password for the share' })
          .exactOptional(),
        sendPasswordByTalk: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Send the password for the share over Talk' })
          .exactOptional(),
        expireDate: z
          .string()
          .nullable()
          .default(null)
          .meta({
            description:
              "The expiry date of the share in the user's timezone at 00:00. If $expireDate is not supplied or set to `null`, the system default will be used.",
          })
          .exactOptional(),
        note: z.string().default('').meta({ description: 'Note for the share' }).exactOptional(),
        label: z
          .string()
          .default('')
          .meta({ description: 'Label for the share (only used in link and email)' })
          .exactOptional(),
        attributes: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Additional attributes for the share' })
          .exactOptional(),
        sendMail: z
          .enum(['false', 'true'])
          .nullable()
          .default(null)
          .meta({ description: 'Send a mail to the recipient' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesSharingApiV1SharesInherited: t.procedure
    .input(z.object({ path: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ShareSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesSharingApiV1SharesPending: t.procedure
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ShareSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesSharingApiV1SharesId: t.procedure
    .input(z.object({ id: z.string(), include_tags: z.boolean().default(false).exactOptional() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ShareSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsFilesSharingApiV1SharesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        permissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .default(null)
          .meta({ description: 'New permissions' })
          .exactOptional(),
        password: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New password' })
          .exactOptional(),
        sendPasswordByTalk: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New condition if the password should be send over Talk' })
          .exactOptional(),
        publicUpload: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New condition if public uploading is allowed' })
          .exactOptional(),
        expireDate: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New expiry date' })
          .exactOptional(),
        note: z.string().nullable().default(null).meta({ description: 'New note' }).exactOptional(),
        label: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New label' })
          .exactOptional(),
        hideDownload: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New condition if the download should be hidden' })
          .exactOptional(),
        attributes: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New additional attributes' })
          .exactOptional(),
        sendMail: z
          .string()
          .nullable()
          .default(null)
          .meta({
            description:
              'if the share should be send by mail. Considering the share already exists, no mail will be send after the share is updated. You will have to use the sendMail action to send the mail.',
          })
          .exactOptional(),
        token: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New token' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsFilesSharingApiV1SharesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesSharingApiV1SharesIdSendEmail: t.procedure
    .input(
      z.object({
        id: z.string(),
        password: z
          .string()
          .default('')
          .meta({
            description: 'the password to check against. Necessary for password protected shares.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesSharingApiV1SharesPendingId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesSharingApiV1Deletedshares: t.procedure
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(DeletedShareSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesSharingApiV1DeletedsharesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesSharingApiV1Sharees: t.procedure
    .input(
      z.object({
        search: z.string().default('').exactOptional(),
        itemType: z.string().nullable().default(null).exactOptional(),
        page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(1n)
          .exactOptional(),
        perPage: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(200n)
          .exactOptional(),
        shareType: z
          .xor([
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
            z.array(
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
            ),
          ])
          .nullable()
          .default(null)
          .exactOptional(),
        lookup: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareesSearchResultSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesSharingApiV1ShareesRecommended: t.procedure
    .input(
      z.object({
        itemType: z.string(),
        shareType: z
          .xor([
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
            z.array(
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
            ),
          ])
          .nullable()
          .default(null)
          .exactOptional(),
      }),
    )
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareesRecommendedResultSchema }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesSharingApiV1RemoteShares: t.procedure
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(RemoteShareSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesSharingApiV1RemoteSharesPending: t.procedure
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(RemoteShareSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsFilesSharingApiV1RemoteSharesPendingId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesSharingApiV1RemoteSharesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RemoteShareSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsFilesSharingApiV1RemoteSharesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesSharingApiV1Token: t.procedure
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({ token: z.string() }) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
