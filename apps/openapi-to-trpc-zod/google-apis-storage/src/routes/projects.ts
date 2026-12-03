import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        projectId: z.string(),
        maxResults: z.int().min(0).exactOptional(),
        pageToken: z.string().exactOptional(),
        serviceAccountEmail: z.string().exactOptional(),
        showDeletedKeys: z.boolean().exactOptional(),
        userProject: z.string().exactOptional(),
      }),
    )
    .output(HmacKeysMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdHmacKeys: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        projectId: z.string(),
        serviceAccountEmail: z.string(),
        userProject: z.string().exactOptional(),
      }),
    )
    .output(HmacKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdHmacKeysAccessId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        projectId: z.string(),
        accessId: z.string(),
        userProject: z.string().exactOptional(),
      }),
    )
    .output(HmacKeyMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsProjectIdHmacKeysAccessId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        projectId: z.string(),
        accessId: z.string(),
        userProject: z.string().exactOptional(),
        etag: z
          .string()
          .meta({ description: 'HTTP 1.1 Entity tag for the HMAC key.' })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'The ID of the HMAC key, including the Project ID and the Access ID.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('storage#hmacKeyMetadata')
          .meta({
            description:
              'The kind of item this is. For HMAC Key metadata, this is always storage#hmacKeyMetadata.',
          })
          .exactOptional(),
        selfLink: z.string().meta({ description: 'The link to this resource.' }).exactOptional(),
        serviceAccountEmail: z
          .string()
          .meta({ description: "The email address of the key's associated service account." })
          .exactOptional(),
        state: z
          .string()
          .meta({
            description: 'The state of the key. Can be one of ACTIVE, INACTIVE, or DELETED.',
          })
          .exactOptional(),
        timeCreated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The creation time of the HMAC key in RFC 3339 format.' })
          .exactOptional(),
        updated: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The last modification time of the HMAC key metadata in RFC 3339 format.',
          })
          .exactOptional(),
      }),
    )
    .output(HmacKeyMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdHmacKeysAccessId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        projectId: z.string(),
        accessId: z.string(),
        userProject: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdServiceAccount: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        projectId: z.string(),
        userProject: z.string().exactOptional(),
      }),
    )
    .output(ServiceAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
