import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ChannelSchema,
  CommentListSchema,
  CommentSchema,
  ContentRestrictionSchema,
  FileListSchema,
  FileSchema,
  GeneratedIdsSchema,
  LabelListSchema,
  LabelModificationSchema,
  LabelSchema,
  ModifyLabelsResponseSchema,
  PermissionListSchema,
  PermissionSchema,
  ReplyListSchema,
  ReplySchema,
  RevisionListSchema,
  RevisionSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const filesRouter = t.router({
  getFiles: t.procedure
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
        corpora: z.string().exactOptional(),
        corpus: z.enum(['domain', 'user']).exactOptional(),
        driveId: z.string().exactOptional(),
        includeItemsFromAllDrives: z.boolean().exactOptional(),
        includeLabels: z.string().exactOptional(),
        includePermissionsForView: z.string().exactOptional(),
        includeTeamDriveItems: z.boolean().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().min(1).max(1000).exactOptional(),
        pageToken: z.string().exactOptional(),
        q: z.string().exactOptional(),
        spaces: z.string().exactOptional(),
        supportsAllDrives: z.boolean().exactOptional(),
        supportsTeamDrives: z.boolean().exactOptional(),
        teamDriveId: z.string().exactOptional(),
      }),
    )
    .output(FileListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFiles: t.procedure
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
        enforceSingleParent: z.boolean().exactOptional(),
        ignoreDefaultVisibility: z.boolean().exactOptional(),
        includeLabels: z.string().exactOptional(),
        includePermissionsForView: z.string().exactOptional(),
        keepRevisionForever: z.boolean().exactOptional(),
        ocrLanguage: z.string().exactOptional(),
        supportsAllDrives: z.boolean().exactOptional(),
        supportsTeamDrives: z.boolean().exactOptional(),
        useContentAsIndexableText: z.boolean().exactOptional(),
      }),
    )
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesGenerateIds: t.procedure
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
        count: z.int().min(1).max(1000).exactOptional(),
        space: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(GeneratedIdsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesTrash: t.procedure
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
        driveId: z.string().exactOptional(),
        enforceSingleParent: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileId: t.procedure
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
        fileId: z.string(),
        acknowledgeAbuse: z.boolean().exactOptional(),
        includeLabels: z.string().exactOptional(),
        includePermissionsForView: z.string().exactOptional(),
        supportsAllDrives: z.boolean().exactOptional(),
        supportsTeamDrives: z.boolean().exactOptional(),
      }),
    )
    .output(FileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileId: t.procedure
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
        fileId: z.string(),
        enforceSingleParent: z.boolean().exactOptional(),
        supportsAllDrives: z.boolean().exactOptional(),
        supportsTeamDrives: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFilesFileId: t.procedure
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
        fileId: z.string(),
        addParents: z.string().exactOptional(),
        enforceSingleParent: z.boolean().exactOptional(),
        includeLabels: z.string().exactOptional(),
        includePermissionsForView: z.string().exactOptional(),
        keepRevisionForever: z.boolean().exactOptional(),
        ocrLanguage: z.string().exactOptional(),
        removeParents: z.string().exactOptional(),
        supportsAllDrives: z.boolean().exactOptional(),
        supportsTeamDrives: z.boolean().exactOptional(),
        useContentAsIndexableText: z.boolean().exactOptional(),
      }),
    )
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdComments: t.procedure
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
        fileId: z.string(),
        includeDeleted: z.boolean().exactOptional(),
        pageSize: z.int().min(1).max(100).exactOptional(),
        pageToken: z.string().exactOptional(),
        startModifiedTime: z.string().exactOptional(),
      }),
    )
    .output(CommentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdComments: t.procedure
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
        fileId: z.string(),
        anchor: z
          .string()
          .meta({
            description:
              'A region of the document represented as a JSON string. For details on defining anchor properties, refer to [Manage comments and replies](https://developers.google.com/drive/api/v3/manage-comments).',
          })
          .exactOptional(),
        author: UserSchema.meta({
          description:
            "Output only. The author of the comment. The author's email address and permission ID will not be populated.",
        }).exactOptional(),
        content: z
          .string()
          .meta({
            description:
              'The plain text content of the comment. This field is used for setting the content, while `htmlContent` should be displayed.',
          })
          .exactOptional(),
        createdTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The time at which the comment was created (RFC 3339 date-time).' })
          .exactOptional(),
        deleted: z
          .boolean()
          .meta({
            description:
              'Output only. Whether the comment has been deleted. A deleted comment has no content.',
          })
          .exactOptional(),
        htmlContent: z
          .string()
          .meta({ description: 'Output only. The content of the comment with HTML formatting.' })
          .exactOptional(),
        id: z.string().meta({ description: 'Output only. The ID of the comment.' }).exactOptional(),
        kind: z
          .string()
          .default('drive#comment')
          .meta({
            description:
              'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#comment"`.',
          })
          .exactOptional(),
        modifiedTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The last time the comment or any of its replies was modified (RFC 3339 date-time).',
          })
          .exactOptional(),
        quotedFileContent: z
          .object({
            mimeType: z
              .string()
              .meta({ description: 'The MIME type of the quoted content.' })
              .exactOptional(),
            value: z
              .string()
              .meta({
                description:
                  'The quoted content itself. This is interpreted as plain text if set through the API.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'The file content to which the comment refers, typically within the anchor region. For a text file, for example, this would be the text at the location of the comment.',
          })
          .exactOptional(),
        replies: z
          .array(ReplySchema)
          .meta({
            description:
              'Output only. The full list of replies to the comment in chronological order.',
          })
          .exactOptional(),
        resolved: z
          .boolean()
          .meta({
            description:
              'Output only. Whether the comment has been resolved by one of its replies.',
          })
          .exactOptional(),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdCommentsCommentId: t.procedure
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
        fileId: z.string(),
        commentId: z.string(),
        includeDeleted: z.boolean().exactOptional(),
      }),
    )
    .output(CommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdCommentsCommentId: t.procedure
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
        fileId: z.string(),
        commentId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFilesFileIdCommentsCommentId: t.procedure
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
        fileId: z.string(),
        commentId: z.string(),
        anchor: z
          .string()
          .meta({
            description:
              'A region of the document represented as a JSON string. For details on defining anchor properties, refer to [Manage comments and replies](https://developers.google.com/drive/api/v3/manage-comments).',
          })
          .exactOptional(),
        author: UserSchema.meta({
          description:
            "Output only. The author of the comment. The author's email address and permission ID will not be populated.",
        }).exactOptional(),
        content: z
          .string()
          .meta({
            description:
              'The plain text content of the comment. This field is used for setting the content, while `htmlContent` should be displayed.',
          })
          .exactOptional(),
        createdTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The time at which the comment was created (RFC 3339 date-time).' })
          .exactOptional(),
        deleted: z
          .boolean()
          .meta({
            description:
              'Output only. Whether the comment has been deleted. A deleted comment has no content.',
          })
          .exactOptional(),
        htmlContent: z
          .string()
          .meta({ description: 'Output only. The content of the comment with HTML formatting.' })
          .exactOptional(),
        id: z.string().meta({ description: 'Output only. The ID of the comment.' }).exactOptional(),
        kind: z
          .string()
          .default('drive#comment')
          .meta({
            description:
              'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#comment"`.',
          })
          .exactOptional(),
        modifiedTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The last time the comment or any of its replies was modified (RFC 3339 date-time).',
          })
          .exactOptional(),
        quotedFileContent: z
          .object({
            mimeType: z
              .string()
              .meta({ description: 'The MIME type of the quoted content.' })
              .exactOptional(),
            value: z
              .string()
              .meta({
                description:
                  'The quoted content itself. This is interpreted as plain text if set through the API.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'The file content to which the comment refers, typically within the anchor region. For a text file, for example, this would be the text at the location of the comment.',
          })
          .exactOptional(),
        replies: z
          .array(ReplySchema)
          .meta({
            description:
              'Output only. The full list of replies to the comment in chronological order.',
          })
          .exactOptional(),
        resolved: z
          .boolean()
          .meta({
            description:
              'Output only. Whether the comment has been resolved by one of its replies.',
          })
          .exactOptional(),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdCommentsCommentIdReplies: t.procedure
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
        fileId: z.string(),
        commentId: z.string(),
        includeDeleted: z.boolean().exactOptional(),
        pageSize: z.int().min(1).max(100).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ReplyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdCommentsCommentIdReplies: t.procedure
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
        fileId: z.string(),
        commentId: z.string(),
        action: z
          .string()
          .meta({
            description:
              'The action the reply performed to the parent comment. Valid values are: * `resolve` * `reopen`',
          })
          .exactOptional(),
        author: UserSchema.meta({
          description:
            "Output only. The author of the reply. The author's email address and permission ID will not be populated.",
        }).exactOptional(),
        content: z
          .string()
          .meta({
            description:
              'The plain text content of the reply. This field is used for setting the content, while `htmlContent` should be displayed. This is required on creates if no `action` is specified.',
          })
          .exactOptional(),
        createdTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The time at which the reply was created (RFC 3339 date-time).' })
          .exactOptional(),
        deleted: z
          .boolean()
          .meta({
            description:
              'Output only. Whether the reply has been deleted. A deleted reply has no content.',
          })
          .exactOptional(),
        htmlContent: z
          .string()
          .meta({ description: 'Output only. The content of the reply with HTML formatting.' })
          .exactOptional(),
        id: z.string().meta({ description: 'Output only. The ID of the reply.' }).exactOptional(),
        kind: z
          .string()
          .default('drive#reply')
          .meta({
            description:
              'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#reply"`.',
          })
          .exactOptional(),
        modifiedTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The last time the reply was modified (RFC 3339 date-time).' })
          .exactOptional(),
      }),
    )
    .output(ReplySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdCommentsCommentIdRepliesReplyId: t.procedure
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
        fileId: z.string(),
        commentId: z.string(),
        replyId: z.string(),
        includeDeleted: z.boolean().exactOptional(),
      }),
    )
    .output(ReplySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdCommentsCommentIdRepliesReplyId: t.procedure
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
        fileId: z.string(),
        commentId: z.string(),
        replyId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFilesFileIdCommentsCommentIdRepliesReplyId: t.procedure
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
        fileId: z.string(),
        commentId: z.string(),
        replyId: z.string(),
        action: z
          .string()
          .meta({
            description:
              'The action the reply performed to the parent comment. Valid values are: * `resolve` * `reopen`',
          })
          .exactOptional(),
        author: UserSchema.meta({
          description:
            "Output only. The author of the reply. The author's email address and permission ID will not be populated.",
        }).exactOptional(),
        content: z
          .string()
          .meta({
            description:
              'The plain text content of the reply. This field is used for setting the content, while `htmlContent` should be displayed. This is required on creates if no `action` is specified.',
          })
          .exactOptional(),
        createdTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The time at which the reply was created (RFC 3339 date-time).' })
          .exactOptional(),
        deleted: z
          .boolean()
          .meta({
            description:
              'Output only. Whether the reply has been deleted. A deleted reply has no content.',
          })
          .exactOptional(),
        htmlContent: z
          .string()
          .meta({ description: 'Output only. The content of the reply with HTML formatting.' })
          .exactOptional(),
        id: z.string().meta({ description: 'Output only. The ID of the reply.' }).exactOptional(),
        kind: z
          .string()
          .default('drive#reply')
          .meta({
            description:
              'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#reply"`.',
          })
          .exactOptional(),
        modifiedTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The last time the reply was modified (RFC 3339 date-time).' })
          .exactOptional(),
      }),
    )
    .output(ReplySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdCopy: t.procedure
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
        fileId: z.string(),
        enforceSingleParent: z.boolean().exactOptional(),
        ignoreDefaultVisibility: z.boolean().exactOptional(),
        includeLabels: z.string().exactOptional(),
        includePermissionsForView: z.string().exactOptional(),
        keepRevisionForever: z.boolean().exactOptional(),
        ocrLanguage: z.string().exactOptional(),
        supportsAllDrives: z.boolean().exactOptional(),
        supportsTeamDrives: z.boolean().exactOptional(),
        appProperties: z
          .record(z.string(), z.string())
          .meta({
            description:
              'A collection of arbitrary key-value pairs which are private to the requesting app.\nEntries with null values are cleared in update and copy requests. These properties can only be retrieved using an authenticated request. An authenticated request uses an access token obtained with a OAuth 2 client ID. You cannot use an API key to retrieve private properties.',
          })
          .exactOptional(),
        capabilities: z
          .object({
            canAcceptOwnership: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user is the pending owner of the file. Not populated for shared drive files.',
              })
              .exactOptional(),
            canAddChildren: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can add children to this folder. This is always false when the item is not a folder.',
              })
              .exactOptional(),
            canAddFolderFromAnotherDrive: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can add a folder from another drive (different shared drive or My Drive) to this folder. This is false when the item is not a folder. Only populated for items in shared drives.',
              })
              .exactOptional(),
            canAddMyDriveParent: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can add a parent for the item without removing an existing parent in the same request. Not populated for shared drive files.',
              })
              .exactOptional(),
            canChangeCopyRequiresWriterPermission: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can change the `copyRequiresWriterPermission` restriction of this file.',
              })
              .exactOptional(),
            canChangeSecurityUpdateEnabled: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can change the securityUpdateEnabled field on link share metadata.',
              })
              .exactOptional(),
            canChangeViewersCanCopyContent: z
              .boolean()
              .meta({ description: 'Deprecated: Output only.', deprecated: true })
              .exactOptional(),
            canComment: z
              .boolean()
              .meta({
                description: 'Output only. Whether the current user can comment on this file.',
              })
              .exactOptional(),
            canCopy: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can copy this file. For an item in a shared drive, whether the current user can copy non-folder descendants of this item, or this item itself if it is not a folder.',
              })
              .exactOptional(),
            canDelete: z
              .boolean()
              .meta({ description: 'Output only. Whether the current user can delete this file.' })
              .exactOptional(),
            canDeleteChildren: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can delete children of this folder. This is false when the item is not a folder. Only populated for items in shared drives.',
              })
              .exactOptional(),
            canDownload: z
              .boolean()
              .meta({
                description: 'Output only. Whether the current user can download this file.',
              })
              .exactOptional(),
            canEdit: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can edit this file. Other factors may limit the type of changes a user can make to a file. For example, see `canChangeCopyRequiresWriterPermission` or `canModifyContent`.',
              })
              .exactOptional(),
            canListChildren: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can list the children of this folder. This is always false when the item is not a folder.',
              })
              .exactOptional(),
            canModifyContent: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can modify the content of this file.',
              })
              .exactOptional(),
            canModifyContentRestriction: z
              .boolean()
              .meta({
                description:
                  'Deprecated: Output only. Use one of `canModifyEditorContentRestriction`, `canModifyOwnerContentRestriction` or `canRemoveContentRestriction`.',
                deprecated: true,
              })
              .exactOptional(),
            canModifyEditorContentRestriction: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can add or modify content restrictions on the file which are editor restricted.',
              })
              .exactOptional(),
            canModifyLabels: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can modify the labels on the file.',
              })
              .exactOptional(),
            canModifyOwnerContentRestriction: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can add or modify content restrictions which are owner restricted.',
              })
              .exactOptional(),
            canMoveChildrenOutOfDrive: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can move children of this folder outside of the shared drive. This is false when the item is not a folder. Only populated for items in shared drives.',
              })
              .exactOptional(),
            canMoveChildrenOutOfTeamDrive: z
              .boolean()
              .meta({
                description: 'Deprecated: Output only. Use `canMoveChildrenOutOfDrive` instead.',
                deprecated: true,
              })
              .exactOptional(),
            canMoveChildrenWithinDrive: z
              .boolean()
              .meta({
                description:
                  "Output only. Whether the current user can move children of this folder within this drive. This is false when the item is not a folder. Note that a request to move the child may still fail depending on the current user's access to the child and to the destination folder.",
              })
              .exactOptional(),
            canMoveChildrenWithinTeamDrive: z
              .boolean()
              .meta({
                description: 'Deprecated: Output only. Use `canMoveChildrenWithinDrive` instead.',
                deprecated: true,
              })
              .exactOptional(),
            canMoveItemIntoTeamDrive: z
              .boolean()
              .meta({
                description: 'Deprecated: Output only. Use `canMoveItemOutOfDrive` instead.',
                deprecated: true,
              })
              .exactOptional(),
            canMoveItemOutOfDrive: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can move this item outside of this drive by changing its parent. Note that a request to change the parent of the item may still fail depending on the new parent that is being added.',
              })
              .exactOptional(),
            canMoveItemOutOfTeamDrive: z
              .boolean()
              .meta({
                description: 'Deprecated: Output only. Use `canMoveItemOutOfDrive` instead.',
                deprecated: true,
              })
              .exactOptional(),
            canMoveItemWithinDrive: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can move this item within this drive. Note that a request to change the parent of the item may still fail depending on the new parent that is being added and the parent that is being removed.',
              })
              .exactOptional(),
            canMoveItemWithinTeamDrive: z
              .boolean()
              .meta({
                description: 'Deprecated: Output only. Use `canMoveItemWithinDrive` instead.',
                deprecated: true,
              })
              .exactOptional(),
            canMoveTeamDriveItem: z
              .boolean()
              .meta({
                description:
                  'Deprecated: Output only. Use `canMoveItemWithinDrive` or `canMoveItemOutOfDrive` instead.',
                deprecated: true,
              })
              .exactOptional(),
            canReadDrive: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can read the shared drive to which this file belongs. Only populated for items in shared drives.',
              })
              .exactOptional(),
            canReadLabels: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can read the labels on the file.',
              })
              .exactOptional(),
            canReadRevisions: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can read the revisions resource of this file. For a shared drive item, whether revisions of non-folder descendants of this item, or this item itself if it is not a folder, can be read.',
              })
              .exactOptional(),
            canReadTeamDrive: z
              .boolean()
              .meta({
                description: 'Deprecated: Output only. Use `canReadDrive` instead.',
                deprecated: true,
              })
              .exactOptional(),
            canRemoveChildren: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can remove children from this folder. This is always false when the item is not a folder. For a folder in a shared drive, use `canDeleteChildren` or `canTrashChildren` instead.',
              })
              .exactOptional(),
            canRemoveContentRestriction: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether there is a content restriction on the file that can be removed by the current user.',
              })
              .exactOptional(),
            canRemoveMyDriveParent: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can remove a parent from the item without adding another parent in the same request. Not populated for shared drive files.',
              })
              .exactOptional(),
            canRename: z
              .boolean()
              .meta({ description: 'Output only. Whether the current user can rename this file.' })
              .exactOptional(),
            canShare: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can modify the sharing settings for this file.',
              })
              .exactOptional(),
            canTrash: z
              .boolean()
              .meta({
                description: 'Output only. Whether the current user can move this file to trash.',
              })
              .exactOptional(),
            canTrashChildren: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can trash children of this folder. This is false when the item is not a folder. Only populated for items in shared drives.',
              })
              .exactOptional(),
            canUntrash: z
              .boolean()
              .meta({
                description:
                  'Output only. Whether the current user can restore this file from trash.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Output only. Capabilities the current user has on this file. Each capability corresponds to a fine-grained action that a user may take.',
          })
          .exactOptional(),
        contentHints: z
          .object({
            indexableText: z
              .string()
              .meta({
                description:
                  'Text to be indexed for the file to improve fullText queries. This is limited to 128KB in length and may contain HTML elements.',
              })
              .exactOptional(),
            thumbnail: z
              .object({
                image: z
                  .string()
                  .meta({
                    description:
                      'The thumbnail data encoded with URL-safe Base64 (RFC 4648 section 5).',
                  })
                  .exactOptional(),
                mimeType: z
                  .string()
                  .meta({ description: 'The MIME type of the thumbnail.' })
                  .exactOptional(),
              })
              .meta({
                description:
                  'A thumbnail for the file. This will only be used if Google Drive cannot generate a standard thumbnail.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Additional information about the content of the file. These fields are never populated in responses.',
          })
          .exactOptional(),
        contentRestrictions: z
          .array(ContentRestrictionSchema)
          .meta({
            description:
              'Restrictions for accessing the content of the file. Only populated if such a restriction exists.',
          })
          .exactOptional(),
        copyRequiresWriterPermission: z
          .boolean()
          .meta({
            description:
              'Whether the options to copy, print, or download this file, should be disabled for readers and commenters.',
          })
          .exactOptional(),
        createdTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The time at which the file was created (RFC 3339 date-time).' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A short description of the file.' })
          .exactOptional(),
        driveId: z
          .string()
          .meta({
            description:
              'Output only. ID of the shared drive the file resides in. Only populated for items in shared drives.',
          })
          .exactOptional(),
        explicitlyTrashed: z
          .boolean()
          .meta({
            description:
              'Output only. Whether the file has been explicitly trashed, as opposed to recursively trashed from a parent folder.',
          })
          .exactOptional(),
        exportLinks: z
          .record(z.string(), z.string())
          .meta({
            description: 'Output only. Links for exporting Docs Editors files to specific formats.',
            readOnly: true,
          })
          .exactOptional(),
        fileExtension: z
          .string()
          .meta({
            description:
              'Output only. The final component of `fullFileExtension`. This is only available for files with binary content in Google Drive.',
          })
          .exactOptional(),
        folderColorRgb: z
          .string()
          .meta({
            description:
              'The color for a folder or a shortcut to a folder as an RGB hex string. The supported colors are published in the `folderColorPalette` field of the About resource. If an unsupported color is specified, the closest color in the palette is used instead.',
          })
          .exactOptional(),
        fullFileExtension: z
          .string()
          .meta({
            description:
              'Output only. The full file extension extracted from the `name` field. May contain multiple concatenated extensions, such as "tar.gz". This is only available for files with binary content in Google Drive. This is automatically updated when the `name` field changes, however it is not cleared if the new name does not contain a valid extension.',
          })
          .exactOptional(),
        hasAugmentedPermissions: z
          .boolean()
          .meta({
            description:
              'Output only. Whether there are permissions directly on this file. This field is only populated for items in shared drives.',
          })
          .exactOptional(),
        hasThumbnail: z
          .boolean()
          .meta({
            description:
              'Output only. Whether this file has a thumbnail. This does not indicate whether the requesting app has access to the thumbnail. To check access, look for the presence of the thumbnailLink field.',
          })
          .exactOptional(),
        headRevisionId: z
          .string()
          .meta({
            description:
              "Output only. The ID of the file's head revision. This is currently only available for files with binary content in Google Drive.",
          })
          .exactOptional(),
        iconLink: z
          .string()
          .meta({ description: "Output only. A static, unauthenticated link to the file's icon." })
          .exactOptional(),
        id: z.string().meta({ description: 'The ID of the file.' }).exactOptional(),
        imageMediaMetadata: z
          .object({
            aperture: z
              .float32()
              .meta({
                description: 'Output only. The aperture used to create the photo (f-number).',
              })
              .exactOptional(),
            cameraMake: z
              .string()
              .meta({
                description: 'Output only. The make of the camera used to create the photo.',
              })
              .exactOptional(),
            cameraModel: z
              .string()
              .meta({
                description: 'Output only. The model of the camera used to create the photo.',
              })
              .exactOptional(),
            colorSpace: z
              .string()
              .meta({ description: 'Output only. The color space of the photo.' })
              .exactOptional(),
            exposureBias: z
              .float32()
              .meta({ description: 'Output only. The exposure bias of the photo (APEX value).' })
              .exactOptional(),
            exposureMode: z
              .string()
              .meta({ description: 'Output only. The exposure mode used to create the photo.' })
              .exactOptional(),
            exposureTime: z
              .float32()
              .meta({ description: 'Output only. The length of the exposure, in seconds.' })
              .exactOptional(),
            flashUsed: z
              .boolean()
              .meta({ description: 'Output only. Whether a flash was used to create the photo.' })
              .exactOptional(),
            focalLength: z
              .float32()
              .meta({
                description:
                  'Output only. The focal length used to create the photo, in millimeters.',
              })
              .exactOptional(),
            height: z
              .int32()
              .meta({ description: 'Output only. The height of the image in pixels.' })
              .exactOptional(),
            isoSpeed: z
              .int32()
              .meta({ description: 'Output only. The ISO speed used to create the photo.' })
              .exactOptional(),
            lens: z
              .string()
              .meta({ description: 'Output only. The lens used to create the photo.' })
              .exactOptional(),
            location: z
              .object({
                altitude: z
                  .number()
                  .meta({ description: 'Output only. The altitude stored in the image.' })
                  .exactOptional(),
                latitude: z
                  .number()
                  .meta({ description: 'Output only. The latitude stored in the image.' })
                  .exactOptional(),
                longitude: z
                  .number()
                  .meta({ description: 'Output only. The longitude stored in the image.' })
                  .exactOptional(),
              })
              .meta({
                description: 'Output only. Geographic location information stored in the image.',
              })
              .exactOptional(),
            maxApertureValue: z
              .float32()
              .meta({
                description:
                  'Output only. The smallest f-number of the lens at the focal length used to create the photo (APEX value).',
              })
              .exactOptional(),
            meteringMode: z
              .string()
              .meta({ description: 'Output only. The metering mode used to create the photo.' })
              .exactOptional(),
            rotation: z
              .int32()
              .meta({
                description:
                  "Output only. The number of clockwise 90 degree rotations applied from the image's original orientation.",
              })
              .exactOptional(),
            sensor: z
              .string()
              .meta({ description: 'Output only. The type of sensor used to create the photo.' })
              .exactOptional(),
            subjectDistance: z
              .int32()
              .meta({
                description: 'Output only. The distance to the subject of the photo, in meters.',
              })
              .exactOptional(),
            time: z
              .string()
              .meta({
                description: 'Output only. The date and time the photo was taken (EXIF DateTime).',
              })
              .exactOptional(),
            whiteBalance: z
              .string()
              .meta({
                description: 'Output only. The white balance mode used to create the photo.',
              })
              .exactOptional(),
            width: z
              .int32()
              .meta({ description: 'Output only. The width of the image in pixels.' })
              .exactOptional(),
          })
          .meta({
            description: 'Output only. Additional metadata about image media, if available.',
          })
          .exactOptional(),
        isAppAuthorized: z
          .boolean()
          .meta({
            description:
              'Output only. Whether the file was created or opened by the requesting app.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('drive#file')
          .meta({
            description:
              'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#file"`.',
          })
          .exactOptional(),
        labelInfo: z
          .object({
            labels: z
              .array(LabelSchema)
              .meta({
                description:
                  'Output only. The set of labels on the file as requested by the label IDs in the `includeLabels` parameter. By default, no labels are returned.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Output only. An overview of the labels on the file.' })
          .exactOptional(),
        lastModifyingUser: UserSchema.meta({
          description: 'Output only. The last user to modify the file.',
        }).exactOptional(),
        linkShareMetadata: z
          .object({
            securityUpdateEligible: z
              .boolean()
              .meta({
                description: 'Output only. Whether the file is eligible for security update.',
              })
              .exactOptional(),
            securityUpdateEnabled: z
              .boolean()
              .meta({
                description: 'Output only. Whether the security update is enabled for this file.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Contains details about the link URLs that clients are using to refer to this item.',
          })
          .exactOptional(),
        md5Checksum: z
          .string()
          .meta({
            description:
              'Output only. The MD5 checksum for the content of the file. This is only applicable to files with binary content in Google Drive.',
          })
          .exactOptional(),
        mimeType: z
          .string()
          .meta({
            description:
              'The MIME type of the file. Google Drive attempts to automatically detect an appropriate value from uploaded content, if no value is provided. The value cannot be changed unless a new revision is uploaded. If a file is created with a Google Doc MIME type, the uploaded content is imported, if possible. The supported import formats are published in the About resource.',
          })
          .exactOptional(),
        modifiedByMe: z
          .boolean()
          .meta({ description: 'Output only. Whether the file has been modified by this user.' })
          .exactOptional(),
        modifiedByMeTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The last time the file was modified by the user (RFC 3339 date-time).',
          })
          .exactOptional(),
        modifiedTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'he last time the file was modified by anyone (RFC 3339 date-time). Note that setting modifiedTime will also update modifiedByMeTime for the user.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the file. This is not necessarily unique within a folder. Note that for immutable items such as the top level folders of shared drives, My Drive root folder, and Application Data folder the name is constant.',
          })
          .exactOptional(),
        originalFilename: z
          .string()
          .meta({
            description:
              'The original filename of the uploaded content if available, or else the original value of the `name` field. This is only available for files with binary content in Google Drive.',
          })
          .exactOptional(),
        ownedByMe: z
          .boolean()
          .meta({
            description:
              'Output only. Whether the user owns the file. Not populated for items in shared drives.',
          })
          .exactOptional(),
        owners: z
          .array(UserSchema)
          .meta({
            description:
              "Output only. The owner of this file. Only certain legacy files may have more than one owner. This field isn't populated for items in shared drives.",
          })
          .exactOptional(),
        parents: z
          .array(z.string())
          .meta({
            description:
              "The IDs of the parent folders which contain the file. If not specified as part of a create request, the file is placed directly in the user's My Drive folder. If not specified as part of a copy request, the file inherits any discoverable parents of the source file. Update requests must use the `addParents` and `removeParents` parameters to modify the parents list.",
          })
          .exactOptional(),
        permissionIds: z
          .array(z.string())
          .meta({
            description: 'Output only. List of permission IDs for users with access to this file.',
          })
          .exactOptional(),
        permissions: z
          .array(PermissionSchema)
          .meta({
            description:
              'Output only. The full list of permissions for the file. This is only available if the requesting user can share the file. Not populated for items in shared drives.',
          })
          .exactOptional(),
        properties: z
          .record(z.string(), z.string())
          .meta({
            description:
              'A collection of arbitrary key-value pairs which are visible to all apps.\nEntries with null values are cleared in update and copy requests.',
          })
          .exactOptional(),
        quotaBytesUsed: z
          .string()
          .meta({
            description:
              'Output only. The number of storage quota bytes used by the file. This includes the head revision as well as previous revisions with `keepForever` enabled.',
          })
          .exactOptional(),
        resourceKey: z
          .string()
          .meta({ description: 'Output only. A key needed to access the item via a shared link.' })
          .exactOptional(),
        sha1Checksum: z
          .string()
          .meta({
            description:
              'Output only. The SHA1 checksum associated with this file, if available. This field is only populated for files with content stored in Google Drive; it is not populated for Docs Editors or shortcut files.',
          })
          .exactOptional(),
        sha256Checksum: z
          .string()
          .meta({
            description:
              'Output only. The SHA256 checksum associated with this file, if available. This field is only populated for files with content stored in Google Drive; it is not populated for Docs Editors or shortcut files.',
          })
          .exactOptional(),
        shared: z
          .boolean()
          .meta({
            description:
              'Output only. Whether the file has been shared. Not populated for items in shared drives.',
          })
          .exactOptional(),
        sharedWithMeTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The time at which the file was shared with the user, if applicable (RFC 3339 date-time).',
          })
          .exactOptional(),
        sharingUser: UserSchema.meta({
          description:
            'Output only. The user who shared the file with the requesting user, if applicable.',
        }).exactOptional(),
        shortcutDetails: z
          .object({
            targetId: z
              .string()
              .meta({ description: 'The ID of the file that this shortcut points to.' })
              .exactOptional(),
            targetMimeType: z
              .string()
              .meta({
                description:
                  "Output only. The MIME type of the file that this shortcut points to. The value of this field is a snapshot of the target's MIME type, captured when the shortcut is created.",
              })
              .exactOptional(),
            targetResourceKey: z
              .string()
              .meta({ description: 'Output only. The ResourceKey for the target file.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Shortcut file details. Only populated for shortcut files, which have the mimeType field set to `application/vnd.google-apps.shortcut`.',
          })
          .exactOptional(),
        size: z
          .string()
          .meta({
            description:
              "Output only. Size in bytes of blobs and first party editor files. Won't be populated for files that have no size, like shortcuts and folders.",
          })
          .exactOptional(),
        spaces: z
          .array(z.string())
          .meta({
            description:
              "Output only. The list of spaces which contain the file. The currently supported values are 'drive', 'appDataFolder' and 'photos'.",
          })
          .exactOptional(),
        starred: z
          .boolean()
          .meta({ description: 'Whether the user has starred the file.' })
          .exactOptional(),
        teamDriveId: z
          .string()
          .meta({
            description: 'Deprecated: Output only. Use `driveId` instead.',
            deprecated: true,
          })
          .exactOptional(),
        thumbnailLink: z
          .string()
          .meta({
            description:
              "Output only. A short-lived link to the file's thumbnail, if available. Typically lasts on the order of hours. Only populated when the requesting app can access the file's content. If the file isn't shared publicly, the URL returned in `Files.thumbnailLink` must be fetched using a credentialed request.",
          })
          .exactOptional(),
        thumbnailVersion: z
          .string()
          .meta({
            description:
              'Output only. The thumbnail version for use in thumbnail cache invalidation.',
          })
          .exactOptional(),
        trashed: z
          .boolean()
          .meta({
            description:
              "Whether the file has been trashed, either explicitly or from a trashed parent folder. Only the owner may trash a file, and other users cannot see files in the owner's trash.",
          })
          .exactOptional(),
        trashedTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The time that the item was trashed (RFC 3339 date-time). Only populated for items in shared drives.',
          })
          .exactOptional(),
        trashingUser: UserSchema.meta({
          description:
            'Output only. If the file has been explicitly trashed, the user who trashed it. Only populated for items in shared drives.',
        }).exactOptional(),
        version: z
          .string()
          .meta({
            description:
              'Output only. A monotonically increasing version number for the file. This reflects every change made to the file on the server, even those not visible to the user.',
          })
          .exactOptional(),
        videoMediaMetadata: z
          .object({
            durationMillis: z
              .string()
              .meta({ description: 'Output only. The duration of the video in milliseconds.' })
              .exactOptional(),
            height: z
              .int32()
              .meta({ description: 'Output only. The height of the video in pixels.' })
              .exactOptional(),
            width: z
              .int32()
              .meta({ description: 'Output only. The width of the video in pixels.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Output only. Additional metadata about video media. This may not be available immediately upon upload.',
          })
          .exactOptional(),
        viewedByMe: z
          .boolean()
          .meta({ description: 'Output only. Whether the file has been viewed by this user.' })
          .exactOptional(),
        viewedByMeTime: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The last time the file was viewed by the user (RFC 3339 date-time).',
          })
          .exactOptional(),
        viewersCanCopyContent: z
          .boolean()
          .meta({
            description: 'Deprecated: Use `copyRequiresWriterPermission` instead.',
            deprecated: true,
          })
          .exactOptional(),
        webContentLink: z
          .string()
          .meta({
            description:
              'Output only. A link for downloading the content of the file in a browser. This is only available for files with binary content in Google Drive.',
          })
          .exactOptional(),
        webViewLink: z
          .string()
          .meta({
            description:
              'Output only. A link for opening the file in a relevant Google editor or viewer in a browser.',
          })
          .exactOptional(),
        writersCanShare: z
          .boolean()
          .meta({
            description:
              "Whether users with only `writer` permission can modify the file's permissions. Not populated for items in shared drives.",
          })
          .exactOptional(),
      }),
    )
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdExport: t.procedure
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
        fileId: z.string(),
        mimeType: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdListLabels: t.procedure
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
        fileId: z.string(),
        maxResults: z.int().min(1).max(100).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(LabelListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdModifyLabels: t.procedure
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
        fileId: z.string(),
        kind: z
          .string()
          .meta({ description: 'This is always drive#modifyLabelsRequest.' })
          .exactOptional(),
        labelModifications: z
          .array(LabelModificationSchema)
          .meta({ description: 'The list of modifications to apply to the labels on the file.' })
          .exactOptional(),
      }),
    )
    .output(ModifyLabelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdPermissions: t.procedure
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
        fileId: z.string(),
        includePermissionsForView: z.string().exactOptional(),
        pageSize: z.int().min(1).max(100).exactOptional(),
        pageToken: z.string().exactOptional(),
        supportsAllDrives: z.boolean().exactOptional(),
        supportsTeamDrives: z.boolean().exactOptional(),
        useDomainAdminAccess: z.boolean().exactOptional(),
      }),
    )
    .output(PermissionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdPermissions: t.procedure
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
        fileId: z.string(),
        emailMessage: z.string().exactOptional(),
        enforceSingleParent: z.boolean().exactOptional(),
        moveToNewOwnersRoot: z.boolean().exactOptional(),
        sendNotificationEmail: z.boolean().exactOptional(),
        supportsAllDrives: z.boolean().exactOptional(),
        supportsTeamDrives: z.boolean().exactOptional(),
        transferOwnership: z.boolean().exactOptional(),
        useDomainAdminAccess: z.boolean().exactOptional(),
        allowFileDiscovery: z
          .boolean()
          .meta({
            description:
              'Whether the permission allows the file to be discovered through search. This is only applicable for permissions of type `domain` or `anyone`.',
          })
          .exactOptional(),
        deleted: z
          .boolean()
          .meta({
            description:
              'Output only. Whether the account associated with this permission has been deleted. This field only pertains to user and group permissions.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Output only. The "pretty" name of the value of the permission. The following is a list of examples for each type of permission: * `user` - User\'s full name, as defined for their Google account, such as "Joe Smith." * `group` - Name of the Google Group, such as "The Company Administrators." * `domain` - String domain name, such as "thecompany.com." * `anyone` - No `displayName` is present.',
          })
          .exactOptional(),
        domain: z
          .string()
          .meta({ description: 'The domain to which this permission refers.' })
          .exactOptional(),
        emailAddress: z
          .string()
          .meta({
            description: 'The email address of the user or group to which this permission refers.',
          })
          .exactOptional(),
        expirationTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The time at which this permission will expire (RFC 3339 date-time). Expiration times have the following restrictions: - They can only be set on user and group permissions - The time must be in the future - The time cannot be more than a year in the future',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Output only. The ID of this permission. This is a unique identifier for the grantee, and is published in User resources as `permissionId`. IDs should be treated as opaque values.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('drive#permission')
          .meta({
            description:
              'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#permission"`.',
          })
          .exactOptional(),
        pendingOwner: z
          .boolean()
          .meta({
            description:
              'Whether the account associated with this permission is a pending owner. Only populated for `user` type permissions for files that are not in a shared drive.',
          })
          .exactOptional(),
        permissionDetails: z
          .array(
            z.object({
              inherited: z
                .boolean()
                .meta({
                  description:
                    'Output only. Whether this permission is inherited. This field is always populated. This is an output-only field.',
                })
                .exactOptional(),
              inheritedFrom: z
                .string()
                .meta({
                  description:
                    'Output only. The ID of the item from which this permission is inherited. This is an output-only field.',
                })
                .exactOptional(),
              permissionType: z
                .string()
                .meta({
                  description:
                    'Output only. The permission type for this user. While new values may be added in future, the following are currently possible: * `file` * `member`',
                })
                .exactOptional(),
              role: z
                .string()
                .meta({
                  description:
                    'Output only. The primary role for this user. While new values may be added in the future, the following are currently possible: * `organizer` * `fileOrganizer` * `writer` * `commenter` * `reader`',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Output only. Details of whether the permissions on this shared drive item are inherited or directly on this item. This is an output-only field which is present only for shared drive items.',
            readOnly: true,
          })
          .exactOptional(),
        photoLink: z
          .string()
          .meta({ description: "Output only. A link to the user's profile photo, if available." })
          .exactOptional(),
        role: z
          .string()
          .meta({
            description:
              'The role granted by this permission. While new values may be supported in the future, the following are currently allowed: * `owner` * `organizer` * `fileOrganizer` * `writer` * `commenter` * `reader`',
          })
          .exactOptional(),
        teamDrivePermissionDetails: z
          .array(
            z.object({
              inherited: z
                .boolean()
                .meta({
                  description:
                    'Deprecated: Output only. Use `permissionDetails/inherited` instead.',
                  deprecated: true,
                })
                .exactOptional(),
              inheritedFrom: z
                .string()
                .meta({
                  description:
                    'Deprecated: Output only. Use `permissionDetails/inheritedFrom` instead.',
                  deprecated: true,
                })
                .exactOptional(),
              role: z
                .string()
                .meta({
                  description: 'Deprecated: Output only. Use `permissionDetails/role` instead.',
                  deprecated: true,
                })
                .exactOptional(),
              teamDrivePermissionType: z
                .string()
                .meta({
                  description:
                    'Deprecated: Output only. Use `permissionDetails/permissionType` instead.',
                  deprecated: true,
                })
                .exactOptional(),
            }),
          )
          .meta({
            description: 'Output only. Deprecated: Output only. Use `permissionDetails` instead.',
            deprecated: true,
            readOnly: true,
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              "The type of the grantee. Valid values are: * `user` * `group` * `domain` * `anyone` When creating a permission, if `type` is `user` or `group`, you must provide an `emailAddress` for the user or group. When `type` is `domain`, you must provide a `domain`. There isn't extra information required for an `anyone` type.",
          })
          .exactOptional(),
        view: z
          .string()
          .meta({
            description:
              "Indicates the view for this permission. Only populated for permissions that belong to a view. 'published' is the only supported value.",
          })
          .exactOptional(),
      }),
    )
    .output(PermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdPermissionsPermissionId: t.procedure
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
        fileId: z.string(),
        permissionId: z.string(),
        supportsAllDrives: z.boolean().exactOptional(),
        supportsTeamDrives: z.boolean().exactOptional(),
        useDomainAdminAccess: z.boolean().exactOptional(),
      }),
    )
    .output(PermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdPermissionsPermissionId: t.procedure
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
        fileId: z.string(),
        permissionId: z.string(),
        supportsAllDrives: z.boolean().exactOptional(),
        supportsTeamDrives: z.boolean().exactOptional(),
        useDomainAdminAccess: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFilesFileIdPermissionsPermissionId: t.procedure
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
        fileId: z.string(),
        permissionId: z.string(),
        removeExpiration: z.boolean().exactOptional(),
        supportsAllDrives: z.boolean().exactOptional(),
        supportsTeamDrives: z.boolean().exactOptional(),
        transferOwnership: z.boolean().exactOptional(),
        useDomainAdminAccess: z.boolean().exactOptional(),
        allowFileDiscovery: z
          .boolean()
          .meta({
            description:
              'Whether the permission allows the file to be discovered through search. This is only applicable for permissions of type `domain` or `anyone`.',
          })
          .exactOptional(),
        deleted: z
          .boolean()
          .meta({
            description:
              'Output only. Whether the account associated with this permission has been deleted. This field only pertains to user and group permissions.',
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Output only. The "pretty" name of the value of the permission. The following is a list of examples for each type of permission: * `user` - User\'s full name, as defined for their Google account, such as "Joe Smith." * `group` - Name of the Google Group, such as "The Company Administrators." * `domain` - String domain name, such as "thecompany.com." * `anyone` - No `displayName` is present.',
          })
          .exactOptional(),
        domain: z
          .string()
          .meta({ description: 'The domain to which this permission refers.' })
          .exactOptional(),
        emailAddress: z
          .string()
          .meta({
            description: 'The email address of the user or group to which this permission refers.',
          })
          .exactOptional(),
        expirationTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The time at which this permission will expire (RFC 3339 date-time). Expiration times have the following restrictions: - They can only be set on user and group permissions - The time must be in the future - The time cannot be more than a year in the future',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Output only. The ID of this permission. This is a unique identifier for the grantee, and is published in User resources as `permissionId`. IDs should be treated as opaque values.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('drive#permission')
          .meta({
            description:
              'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#permission"`.',
          })
          .exactOptional(),
        pendingOwner: z
          .boolean()
          .meta({
            description:
              'Whether the account associated with this permission is a pending owner. Only populated for `user` type permissions for files that are not in a shared drive.',
          })
          .exactOptional(),
        permissionDetails: z
          .array(
            z.object({
              inherited: z
                .boolean()
                .meta({
                  description:
                    'Output only. Whether this permission is inherited. This field is always populated. This is an output-only field.',
                })
                .exactOptional(),
              inheritedFrom: z
                .string()
                .meta({
                  description:
                    'Output only. The ID of the item from which this permission is inherited. This is an output-only field.',
                })
                .exactOptional(),
              permissionType: z
                .string()
                .meta({
                  description:
                    'Output only. The permission type for this user. While new values may be added in future, the following are currently possible: * `file` * `member`',
                })
                .exactOptional(),
              role: z
                .string()
                .meta({
                  description:
                    'Output only. The primary role for this user. While new values may be added in the future, the following are currently possible: * `organizer` * `fileOrganizer` * `writer` * `commenter` * `reader`',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Output only. Details of whether the permissions on this shared drive item are inherited or directly on this item. This is an output-only field which is present only for shared drive items.',
            readOnly: true,
          })
          .exactOptional(),
        photoLink: z
          .string()
          .meta({ description: "Output only. A link to the user's profile photo, if available." })
          .exactOptional(),
        role: z
          .string()
          .meta({
            description:
              'The role granted by this permission. While new values may be supported in the future, the following are currently allowed: * `owner` * `organizer` * `fileOrganizer` * `writer` * `commenter` * `reader`',
          })
          .exactOptional(),
        teamDrivePermissionDetails: z
          .array(
            z.object({
              inherited: z
                .boolean()
                .meta({
                  description:
                    'Deprecated: Output only. Use `permissionDetails/inherited` instead.',
                  deprecated: true,
                })
                .exactOptional(),
              inheritedFrom: z
                .string()
                .meta({
                  description:
                    'Deprecated: Output only. Use `permissionDetails/inheritedFrom` instead.',
                  deprecated: true,
                })
                .exactOptional(),
              role: z
                .string()
                .meta({
                  description: 'Deprecated: Output only. Use `permissionDetails/role` instead.',
                  deprecated: true,
                })
                .exactOptional(),
              teamDrivePermissionType: z
                .string()
                .meta({
                  description:
                    'Deprecated: Output only. Use `permissionDetails/permissionType` instead.',
                  deprecated: true,
                })
                .exactOptional(),
            }),
          )
          .meta({
            description: 'Output only. Deprecated: Output only. Use `permissionDetails` instead.',
            deprecated: true,
            readOnly: true,
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              "The type of the grantee. Valid values are: * `user` * `group` * `domain` * `anyone` When creating a permission, if `type` is `user` or `group`, you must provide an `emailAddress` for the user or group. When `type` is `domain`, you must provide a `domain`. There isn't extra information required for an `anyone` type.",
          })
          .exactOptional(),
        view: z
          .string()
          .meta({
            description:
              "Indicates the view for this permission. Only populated for permissions that belong to a view. 'published' is the only supported value.",
          })
          .exactOptional(),
      }),
    )
    .output(PermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdRevisions: t.procedure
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
        fileId: z.string(),
        pageSize: z.int().min(1).max(1000).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(RevisionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdRevisionsRevisionId: t.procedure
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
        fileId: z.string(),
        revisionId: z.string(),
        acknowledgeAbuse: z.boolean().exactOptional(),
      }),
    )
    .output(RevisionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdRevisionsRevisionId: t.procedure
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
        fileId: z.string(),
        revisionId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFilesFileIdRevisionsRevisionId: t.procedure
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
        fileId: z.string(),
        revisionId: z.string(),
        exportLinks: z
          .record(z.string(), z.string())
          .meta({
            description: 'Output only. Links for exporting Docs Editors files to specific formats.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'Output only. The ID of the revision.' })
          .exactOptional(),
        keepForever: z
          .boolean()
          .meta({
            description:
              'Whether to keep this revision forever, even if it is no longer the head revision. If not set, the revision will be automatically purged 30 days after newer content is uploaded. This can be set on a maximum of 200 revisions for a file. This field is only applicable to files with binary content in Drive.',
          })
          .exactOptional(),
        kind: z
          .string()
          .default('drive#revision')
          .meta({
            description:
              'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#revision"`.',
          })
          .exactOptional(),
        lastModifyingUser: UserSchema.meta({
          description: 'Output only. The last user to modify this revision.',
        }).exactOptional(),
        md5Checksum: z
          .string()
          .meta({
            description:
              "Output only. The MD5 checksum of the revision's content. This is only applicable to files with binary content in Drive.",
          })
          .exactOptional(),
        mimeType: z
          .string()
          .meta({ description: 'Output only. The MIME type of the revision.' })
          .exactOptional(),
        modifiedTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The last time the revision was modified (RFC 3339 date-time).' })
          .exactOptional(),
        originalFilename: z
          .string()
          .meta({
            description:
              'Output only. The original filename used to create this revision. This is only applicable to files with binary content in Drive.',
          })
          .exactOptional(),
        publishAuto: z
          .boolean()
          .meta({
            description:
              'Whether subsequent revisions will be automatically republished. This is only applicable to Docs Editors files.',
          })
          .exactOptional(),
        published: z
          .boolean()
          .meta({
            description:
              'Whether this revision is published. This is only applicable to Docs Editors files.',
          })
          .exactOptional(),
        publishedLink: z
          .string()
          .meta({
            description:
              'Output only. A link to the published revision. This is only populated for Google Sites files.',
          })
          .exactOptional(),
        publishedOutsideDomain: z
          .boolean()
          .meta({
            description:
              'Whether this revision is published outside the domain. This is only applicable to Docs Editors files.',
          })
          .exactOptional(),
        size: z
          .string()
          .meta({
            description:
              "Output only. The size of the revision's content in bytes. This is only applicable to files with binary content in Drive.",
          })
          .exactOptional(),
      }),
    )
    .output(RevisionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdWatch: t.procedure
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
        fileId: z.string(),
        acknowledgeAbuse: z.boolean().exactOptional(),
        includeLabels: z.string().exactOptional(),
        includePermissionsForView: z.string().exactOptional(),
        supportsAllDrives: z.boolean().exactOptional(),
        supportsTeamDrives: z.boolean().exactOptional(),
        address: z
          .string()
          .meta({ description: 'The address where notifications are delivered for this channel.' })
          .exactOptional(),
        expiration: z
          .string()
          .meta({
            description:
              'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'A UUID or similar unique string that identifies this channel.' })
          .exactOptional(),
        kind: z
          .string()
          .default('api#channel')
          .meta({
            description:
              'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
          })
          .exactOptional(),
        params: z
          .record(z.string(), z.string())
          .meta({
            description: 'Additional parameters controlling delivery channel behavior. Optional.',
          })
          .exactOptional(),
        payload: z
          .boolean()
          .meta({ description: 'A Boolean value to indicate whether payload is wanted. Optional.' })
          .exactOptional(),
        resourceId: z
          .string()
          .meta({
            description:
              'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
          })
          .exactOptional(),
        resourceUri: z
          .string()
          .meta({ description: 'A version-specific identifier for the watched resource.' })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description:
              'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'The type of delivery mechanism used for this channel. Valid values are "web_hook" or "webhook".',
          })
          .exactOptional(),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
