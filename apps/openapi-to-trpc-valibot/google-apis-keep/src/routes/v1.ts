import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          filter: v.string(),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
        }),
      ),
    )
    .output(ListNotesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Notes: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          attachments: v.pipe(
            v.array(AttachmentSchema),
            v.description('Output only. The attachments attached to this note.'),
            v.metadata({ readOnly: true }),
          ),
          body: v.pipe(SectionSchema, v.description('The body of the note.')),
          createTime: v.pipe(
            v.string(),
            v.description('Output only. When this note was created.'),
            v.metadata({ readOnly: true }),
          ),
          name: v.pipe(
            v.string(),
            v.description(
              'Output only. The resource name of this note. See general note on identifiers in KeepService.',
            ),
            v.metadata({ readOnly: true }),
          ),
          permissions: v.pipe(
            v.array(PermissionSchema),
            v.description(
              'Output only. The list of permissions set on the note. Contains at least one entry for the note owner.',
            ),
            v.metadata({ readOnly: true }),
          ),
          title: v.pipe(
            v.string(),
            v.description('The title of the note. Length must be less than 1,000 characters.'),
          ),
          trashTime: v.pipe(
            v.string(),
            v.description(
              'Output only. When this note was trashed. If `trashed`, the note is eventually deleted. If the note is not trashed, this field is not set (and the trashed field is `false`).',
            ),
            v.metadata({ readOnly: true }),
          ),
          trashed: v.pipe(
            v.boolean(),
            v.description(
              'Output only. `true` if this note has been trashed. If trashed, the note is eventually deleted.',
            ),
            v.metadata({ readOnly: true }),
          ),
          updateTime: v.pipe(
            v.string(),
            v.description('Output only. When this note was last modified.'),
            v.metadata({ readOnly: true }),
          ),
        }),
      ),
    )
    .output(NoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        mimeType: v.optional(v.string()),
      }),
    )
    .output(NoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentPermissionsBatchCreate: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        requests: v.optional(
          v.pipe(
            v.array(CreatePermissionRequestSchema),
            v.description('The request message specifying the resources to create.'),
          ),
        ),
      }),
    )
    .output(BatchCreatePermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentPermissionsBatchDelete: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        names: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Required. The names of the permissions to delete. Format: `notes/{note}/permissions/{permission}`',
            ),
          ),
        ),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
