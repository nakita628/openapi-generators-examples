import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AttachmentSchema,
  BatchCreatePermissionsResponseSchema,
  CreatePermissionRequestSchema,
  EmptySchema,
  ListNotesResponseSchema,
  NoteSchema,
  PermissionSchema,
  SectionSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Notes: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListNotesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Notes: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        attachments: z
          .array(AttachmentSchema)
          .meta({
            description: 'Output only. The attachments attached to this note.',
            readOnly: true,
          })
          .exactOptional(),
        body: SectionSchema.meta({ description: 'The body of the note.' }).exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. When this note was created.', readOnly: true })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The resource name of this note. See general note on identifiers in KeepService.',
            readOnly: true,
          })
          .exactOptional(),
        permissions: z
          .array(PermissionSchema)
          .meta({
            description:
              'Output only. The list of permissions set on the note. Contains at least one entry for the note owner.',
            readOnly: true,
          })
          .exactOptional(),
        title: z
          .string()
          .meta({
            description: 'The title of the note. Length must be less than 1,000 characters.',
          })
          .exactOptional(),
        trashTime: z
          .string()
          .meta({
            description:
              'Output only. When this note was trashed. If `trashed`, the note is eventually deleted. If the note is not trashed, this field is not set (and the trashed field is `false`).',
            readOnly: true,
          })
          .exactOptional(),
        trashed: z
          .boolean()
          .meta({
            description:
              'Output only. `true` if this note has been trashed. If trashed, the note is eventually deleted.',
            readOnly: true,
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Output only. When this note was last modified.', readOnly: true })
          .exactOptional(),
      }),
    )
    .output(NoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        mimeType: z.string().exactOptional(),
      }),
    )
    .output(NoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentPermissionsBatchCreate: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        requests: z
          .array(CreatePermissionRequestSchema)
          .meta({ description: 'The request message specifying the resources to create.' })
          .exactOptional(),
      }),
    )
    .output(BatchCreatePermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentPermissionsBatchDelete: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        names: z
          .array(z.string())
          .meta({
            description:
              'Required. The names of the permissions to delete. Format: `notes/{note}/permissions/{permission}`',
          })
          .exactOptional(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
