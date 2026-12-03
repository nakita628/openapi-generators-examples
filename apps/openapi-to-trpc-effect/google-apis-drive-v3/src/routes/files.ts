import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          corpora: Schema.optionalKey(Schema.String),
          corpus: Schema.optionalKey(Schema.Literals(['domain', 'user'])),
          driveId: Schema.optionalKey(Schema.String),
          includeItemsFromAllDrives: Schema.optionalKey(Schema.Boolean),
          includeLabels: Schema.optionalKey(Schema.String),
          includePermissionsForView: Schema.optionalKey(Schema.String),
          includeTeamDriveItems: Schema.optionalKey(Schema.Boolean),
          orderBy: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          spaces: Schema.optionalKey(Schema.String),
          supportsAllDrives: Schema.optionalKey(Schema.Boolean),
          supportsTeamDrives: Schema.optionalKey(Schema.Boolean),
          teamDriveId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          enforceSingleParent: Schema.optionalKey(Schema.Boolean),
          ignoreDefaultVisibility: Schema.optionalKey(Schema.Boolean),
          includeLabels: Schema.optionalKey(Schema.String),
          includePermissionsForView: Schema.optionalKey(Schema.String),
          keepRevisionForever: Schema.optionalKey(Schema.Boolean),
          ocrLanguage: Schema.optionalKey(Schema.String),
          supportsAllDrives: Schema.optionalKey(Schema.Boolean),
          supportsTeamDrives: Schema.optionalKey(Schema.Boolean),
          useContentAsIndexableText: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesGenerateIds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          count: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          space: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GeneratedIdsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesTrash: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          driveId: Schema.optionalKey(Schema.String),
          enforceSingleParent: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          fileId: Schema.String,
          acknowledgeAbuse: Schema.optionalKey(Schema.Boolean),
          includeLabels: Schema.optionalKey(Schema.String),
          includePermissionsForView: Schema.optionalKey(Schema.String),
          supportsAllDrives: Schema.optionalKey(Schema.Boolean),
          supportsTeamDrives: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          fileId: Schema.String,
          enforceSingleParent: Schema.optionalKey(Schema.Boolean),
          supportsAllDrives: Schema.optionalKey(Schema.Boolean),
          supportsTeamDrives: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFilesFileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          fileId: Schema.String,
          addParents: Schema.optionalKey(Schema.String),
          enforceSingleParent: Schema.optionalKey(Schema.Boolean),
          includeLabels: Schema.optionalKey(Schema.String),
          includePermissionsForView: Schema.optionalKey(Schema.String),
          keepRevisionForever: Schema.optionalKey(Schema.Boolean),
          ocrLanguage: Schema.optionalKey(Schema.String),
          removeParents: Schema.optionalKey(Schema.String),
          supportsAllDrives: Schema.optionalKey(Schema.Boolean),
          supportsTeamDrives: Schema.optionalKey(Schema.Boolean),
          useContentAsIndexableText: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          fileId: Schema.String,
          includeDeleted: Schema.optionalKey(Schema.Boolean),
          pageSize: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          startModifiedTime: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          fileId: Schema.String,
          anchor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A region of the document represented as a JSON string. For details on defining anchor properties, refer to [Manage comments and replies](https://developers.google.com/drive/api/v3/manage-comments).',
            }),
          ),
          author: Schema.optionalKey(
            UserSchema.annotate({
              description:
                "Output only. The author of the comment. The author's email address and permission ID will not be populated.",
            }),
          ),
          content: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The plain text content of the comment. This field is used for setting the content, while `htmlContent` should be displayed.',
            }),
          ),
          createdTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The time at which the comment was created (RFC 3339 date-time).',
            }),
          ),
          deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. Whether the comment has been deleted. A deleted comment has no content.',
            }),
          ),
          htmlContent: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The content of the comment with HTML formatting.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Output only. The ID of the comment.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('drive#comment')),
          ).annotate({
            description:
              'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#comment"`.',
          }),
          modifiedTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The last time the comment or any of its replies was modified (RFC 3339 date-time).',
            }),
          ),
          quotedFileContent: Schema.optionalKey(
            Schema.Struct({
              mimeType: Schema.optionalKey(
                Schema.String.annotate({ description: 'The MIME type of the quoted content.' }),
              ),
              value: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The quoted content itself. This is interpreted as plain text if set through the API.',
                }),
              ),
            }).annotate({
              description:
                'The file content to which the comment refers, typically within the anchor region. For a text file, for example, this would be the text at the location of the comment.',
            }),
          ),
          replies: Schema.optionalKey(
            Schema.Array(ReplySchema).annotate({
              description:
                'Output only. The full list of replies to the comment in chronological order.',
            }),
          ),
          resolved: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. Whether the comment has been resolved by one of its replies.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          fileId: Schema.String,
          commentId: Schema.String,
          includeDeleted: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          fileId: Schema.String,
          commentId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFilesFileIdCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          fileId: Schema.String,
          commentId: Schema.String,
          anchor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A region of the document represented as a JSON string. For details on defining anchor properties, refer to [Manage comments and replies](https://developers.google.com/drive/api/v3/manage-comments).',
            }),
          ),
          author: Schema.optionalKey(
            UserSchema.annotate({
              description:
                "Output only. The author of the comment. The author's email address and permission ID will not be populated.",
            }),
          ),
          content: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The plain text content of the comment. This field is used for setting the content, while `htmlContent` should be displayed.',
            }),
          ),
          createdTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The time at which the comment was created (RFC 3339 date-time).',
            }),
          ),
          deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. Whether the comment has been deleted. A deleted comment has no content.',
            }),
          ),
          htmlContent: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The content of the comment with HTML formatting.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Output only. The ID of the comment.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('drive#comment')),
          ).annotate({
            description:
              'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#comment"`.',
          }),
          modifiedTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The last time the comment or any of its replies was modified (RFC 3339 date-time).',
            }),
          ),
          quotedFileContent: Schema.optionalKey(
            Schema.Struct({
              mimeType: Schema.optionalKey(
                Schema.String.annotate({ description: 'The MIME type of the quoted content.' }),
              ),
              value: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The quoted content itself. This is interpreted as plain text if set through the API.',
                }),
              ),
            }).annotate({
              description:
                'The file content to which the comment refers, typically within the anchor region. For a text file, for example, this would be the text at the location of the comment.',
            }),
          ),
          replies: Schema.optionalKey(
            Schema.Array(ReplySchema).annotate({
              description:
                'Output only. The full list of replies to the comment in chronological order.',
            }),
          ),
          resolved: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. Whether the comment has been resolved by one of its replies.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdCommentsCommentIdReplies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          fileId: Schema.String,
          commentId: Schema.String,
          includeDeleted: Schema.optionalKey(Schema.Boolean),
          pageSize: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReplyListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdCommentsCommentIdReplies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          fileId: Schema.String,
          commentId: Schema.String,
          action: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The action the reply performed to the parent comment. Valid values are: * `resolve` * `reopen`',
            }),
          ),
          author: Schema.optionalKey(
            UserSchema.annotate({
              description:
                "Output only. The author of the reply. The author's email address and permission ID will not be populated.",
            }),
          ),
          content: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The plain text content of the reply. This field is used for setting the content, while `htmlContent` should be displayed. This is required on creates if no `action` is specified.',
            }),
          ),
          createdTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The time at which the reply was created (RFC 3339 date-time).',
            }),
          ),
          deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. Whether the reply has been deleted. A deleted reply has no content.',
            }),
          ),
          htmlContent: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The content of the reply with HTML formatting.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Output only. The ID of the reply.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('drive#reply')),
          ).annotate({
            description:
              'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#reply"`.',
          }),
          modifiedTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The last time the reply was modified (RFC 3339 date-time).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReplySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdCommentsCommentIdRepliesReplyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          fileId: Schema.String,
          commentId: Schema.String,
          replyId: Schema.String,
          includeDeleted: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReplySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdCommentsCommentIdRepliesReplyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          fileId: Schema.String,
          commentId: Schema.String,
          replyId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFilesFileIdCommentsCommentIdRepliesReplyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          fileId: Schema.String,
          commentId: Schema.String,
          replyId: Schema.String,
          action: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The action the reply performed to the parent comment. Valid values are: * `resolve` * `reopen`',
            }),
          ),
          author: Schema.optionalKey(
            UserSchema.annotate({
              description:
                "Output only. The author of the reply. The author's email address and permission ID will not be populated.",
            }),
          ),
          content: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The plain text content of the reply. This field is used for setting the content, while `htmlContent` should be displayed. This is required on creates if no `action` is specified.',
            }),
          ),
          createdTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The time at which the reply was created (RFC 3339 date-time).',
            }),
          ),
          deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. Whether the reply has been deleted. A deleted reply has no content.',
            }),
          ),
          htmlContent: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The content of the reply with HTML formatting.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Output only. The ID of the reply.' }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('drive#reply')),
          ).annotate({
            description:
              'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#reply"`.',
          }),
          modifiedTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The last time the reply was modified (RFC 3339 date-time).',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReplySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdCopy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          fileId: Schema.String,
          enforceSingleParent: Schema.optionalKey(Schema.Boolean),
          ignoreDefaultVisibility: Schema.optionalKey(Schema.Boolean),
          includeLabels: Schema.optionalKey(Schema.String),
          includePermissionsForView: Schema.optionalKey(Schema.String),
          keepRevisionForever: Schema.optionalKey(Schema.Boolean),
          ocrLanguage: Schema.optionalKey(Schema.String),
          supportsAllDrives: Schema.optionalKey(Schema.Boolean),
          supportsTeamDrives: Schema.optionalKey(Schema.Boolean),
          appProperties: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'A collection of arbitrary key-value pairs which are private to the requesting app.\nEntries with null values are cleared in update and copy requests. These properties can only be retrieved using an authenticated request. An authenticated request uses an access token obtained with a OAuth 2 client ID. You cannot use an API key to retrieve private properties.',
            }),
          ),
          capabilities: Schema.optionalKey(
            Schema.Struct({
              canAcceptOwnership: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user is the pending owner of the file. Not populated for shared drive files.',
                }),
              ),
              canAddChildren: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can add children to this folder. This is always false when the item is not a folder.',
                }),
              ),
              canAddFolderFromAnotherDrive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can add a folder from another drive (different shared drive or My Drive) to this folder. This is false when the item is not a folder. Only populated for items in shared drives.',
                }),
              ),
              canAddMyDriveParent: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can add a parent for the item without removing an existing parent in the same request. Not populated for shared drive files.',
                }),
              ),
              canChangeCopyRequiresWriterPermission: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can change the `copyRequiresWriterPermission` restriction of this file.',
                }),
              ),
              canChangeSecurityUpdateEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can change the securityUpdateEnabled field on link share metadata.',
                }),
              ),
              canChangeViewersCanCopyContent: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Deprecated: Output only.',
                  jsonSchemaDeprecated: true,
                }),
              ),
              canComment: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Output only. Whether the current user can comment on this file.',
                }),
              ),
              canCopy: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can copy this file. For an item in a shared drive, whether the current user can copy non-folder descendants of this item, or this item itself if it is not a folder.',
                }),
              ),
              canDelete: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Output only. Whether the current user can delete this file.',
                }),
              ),
              canDeleteChildren: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can delete children of this folder. This is false when the item is not a folder. Only populated for items in shared drives.',
                }),
              ),
              canDownload: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Output only. Whether the current user can download this file.',
                }),
              ),
              canEdit: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can edit this file. Other factors may limit the type of changes a user can make to a file. For example, see `canChangeCopyRequiresWriterPermission` or `canModifyContent`.',
                }),
              ),
              canListChildren: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can list the children of this folder. This is always false when the item is not a folder.',
                }),
              ),
              canModifyContent: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can modify the content of this file.',
                }),
              ),
              canModifyContentRestriction: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Deprecated: Output only. Use one of `canModifyEditorContentRestriction`, `canModifyOwnerContentRestriction` or `canRemoveContentRestriction`.',
                  jsonSchemaDeprecated: true,
                }),
              ),
              canModifyEditorContentRestriction: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can add or modify content restrictions on the file which are editor restricted.',
                }),
              ),
              canModifyLabels: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can modify the labels on the file.',
                }),
              ),
              canModifyOwnerContentRestriction: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can add or modify content restrictions which are owner restricted.',
                }),
              ),
              canMoveChildrenOutOfDrive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can move children of this folder outside of the shared drive. This is false when the item is not a folder. Only populated for items in shared drives.',
                }),
              ),
              canMoveChildrenOutOfTeamDrive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Deprecated: Output only. Use `canMoveChildrenOutOfDrive` instead.',
                  jsonSchemaDeprecated: true,
                }),
              ),
              canMoveChildrenWithinDrive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "Output only. Whether the current user can move children of this folder within this drive. This is false when the item is not a folder. Note that a request to move the child may still fail depending on the current user's access to the child and to the destination folder.",
                }),
              ),
              canMoveChildrenWithinTeamDrive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Deprecated: Output only. Use `canMoveChildrenWithinDrive` instead.',
                  jsonSchemaDeprecated: true,
                }),
              ),
              canMoveItemIntoTeamDrive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Deprecated: Output only. Use `canMoveItemOutOfDrive` instead.',
                  jsonSchemaDeprecated: true,
                }),
              ),
              canMoveItemOutOfDrive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can move this item outside of this drive by changing its parent. Note that a request to change the parent of the item may still fail depending on the new parent that is being added.',
                }),
              ),
              canMoveItemOutOfTeamDrive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Deprecated: Output only. Use `canMoveItemOutOfDrive` instead.',
                  jsonSchemaDeprecated: true,
                }),
              ),
              canMoveItemWithinDrive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can move this item within this drive. Note that a request to change the parent of the item may still fail depending on the new parent that is being added and the parent that is being removed.',
                }),
              ),
              canMoveItemWithinTeamDrive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Deprecated: Output only. Use `canMoveItemWithinDrive` instead.',
                  jsonSchemaDeprecated: true,
                }),
              ),
              canMoveTeamDriveItem: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Deprecated: Output only. Use `canMoveItemWithinDrive` or `canMoveItemOutOfDrive` instead.',
                  jsonSchemaDeprecated: true,
                }),
              ),
              canReadDrive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can read the shared drive to which this file belongs. Only populated for items in shared drives.',
                }),
              ),
              canReadLabels: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can read the labels on the file.',
                }),
              ),
              canReadRevisions: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can read the revisions resource of this file. For a shared drive item, whether revisions of non-folder descendants of this item, or this item itself if it is not a folder, can be read.',
                }),
              ),
              canReadTeamDrive: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Deprecated: Output only. Use `canReadDrive` instead.',
                  jsonSchemaDeprecated: true,
                }),
              ),
              canRemoveChildren: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can remove children from this folder. This is always false when the item is not a folder. For a folder in a shared drive, use `canDeleteChildren` or `canTrashChildren` instead.',
                }),
              ),
              canRemoveContentRestriction: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether there is a content restriction on the file that can be removed by the current user.',
                }),
              ),
              canRemoveMyDriveParent: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can remove a parent from the item without adding another parent in the same request. Not populated for shared drive files.',
                }),
              ),
              canRename: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Output only. Whether the current user can rename this file.',
                }),
              ),
              canShare: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can modify the sharing settings for this file.',
                }),
              ),
              canTrash: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Output only. Whether the current user can move this file to trash.',
                }),
              ),
              canTrashChildren: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can trash children of this folder. This is false when the item is not a folder. Only populated for items in shared drives.',
                }),
              ),
              canUntrash: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Output only. Whether the current user can restore this file from trash.',
                }),
              ),
            }).annotate({
              description:
                'Output only. Capabilities the current user has on this file. Each capability corresponds to a fine-grained action that a user may take.',
            }),
          ),
          contentHints: Schema.optionalKey(
            Schema.Struct({
              indexableText: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Text to be indexed for the file to improve fullText queries. This is limited to 128KB in length and may contain HTML elements.',
                }),
              ),
              thumbnail: Schema.optionalKey(
                Schema.Struct({
                  image: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The thumbnail data encoded with URL-safe Base64 (RFC 4648 section 5).',
                    }),
                  ),
                  mimeType: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The MIME type of the thumbnail.' }),
                  ),
                }).annotate({
                  description:
                    'A thumbnail for the file. This will only be used if Google Drive cannot generate a standard thumbnail.',
                }),
              ),
            }).annotate({
              description:
                'Additional information about the content of the file. These fields are never populated in responses.',
            }),
          ),
          contentRestrictions: Schema.optionalKey(
            Schema.Array(ContentRestrictionSchema).annotate({
              description:
                'Restrictions for accessing the content of the file. Only populated if such a restriction exists.',
            }),
          ),
          copyRequiresWriterPermission: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the options to copy, print, or download this file, should be disabled for readers and commenters.',
            }),
          ),
          createdTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The time at which the file was created (RFC 3339 date-time).',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A short description of the file.' }),
          ),
          driveId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. ID of the shared drive the file resides in. Only populated for items in shared drives.',
            }),
          ),
          explicitlyTrashed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. Whether the file has been explicitly trashed, as opposed to recursively trashed from a parent folder.',
            }),
          ),
          exportLinks: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Output only. Links for exporting Docs Editors files to specific formats.',
              readOnly: true,
            }),
          ),
          fileExtension: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The final component of `fullFileExtension`. This is only available for files with binary content in Google Drive.',
            }),
          ),
          folderColorRgb: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The color for a folder or a shortcut to a folder as an RGB hex string. The supported colors are published in the `folderColorPalette` field of the About resource. If an unsupported color is specified, the closest color in the palette is used instead.',
            }),
          ),
          fullFileExtension: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The full file extension extracted from the `name` field. May contain multiple concatenated extensions, such as "tar.gz". This is only available for files with binary content in Google Drive. This is automatically updated when the `name` field changes, however it is not cleared if the new name does not contain a valid extension.',
            }),
          ),
          hasAugmentedPermissions: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. Whether there are permissions directly on this file. This field is only populated for items in shared drives.',
            }),
          ),
          hasThumbnail: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. Whether this file has a thumbnail. This does not indicate whether the requesting app has access to the thumbnail. To check access, look for the presence of the thumbnailLink field.',
            }),
          ),
          headRevisionId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Output only. The ID of the file's head revision. This is currently only available for files with binary content in Google Drive.",
            }),
          ),
          iconLink: Schema.optionalKey(
            Schema.String.annotate({
              description: "Output only. A static, unauthenticated link to the file's icon.",
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the file.' })),
          imageMediaMetadata: Schema.optionalKey(
            Schema.Struct({
              aperture: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description: 'Output only. The aperture used to create the photo (f-number).',
                }),
              ),
              cameraMake: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Output only. The make of the camera used to create the photo.',
                }),
              ),
              cameraModel: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Output only. The model of the camera used to create the photo.',
                }),
              ),
              colorSpace: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Output only. The color space of the photo.',
                }),
              ),
              exposureBias: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description: 'Output only. The exposure bias of the photo (APEX value).',
                }),
              ),
              exposureMode: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Output only. The exposure mode used to create the photo.',
                }),
              ),
              exposureTime: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ description: 'Output only. The length of the exposure, in seconds.' }),
              ),
              flashUsed: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Output only. Whether a flash was used to create the photo.',
                }),
              ),
              focalLength: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Output only. The focal length used to create the photo, in millimeters.',
                }),
              ),
              height: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: 'Output only. The height of the image in pixels.',
                }),
              ),
              isoSpeed: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: 'Output only. The ISO speed used to create the photo.',
                }),
              ),
              lens: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Output only. The lens used to create the photo.',
                }),
              ),
              location: Schema.optionalKey(
                Schema.Struct({
                  altitude: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'Output only. The altitude stored in the image.',
                    }),
                  ),
                  latitude: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'Output only. The latitude stored in the image.',
                    }),
                  ),
                  longitude: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'Output only. The longitude stored in the image.',
                    }),
                  ),
                }).annotate({
                  description: 'Output only. Geographic location information stored in the image.',
                }),
              ),
              maxApertureValue: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'Output only. The smallest f-number of the lens at the focal length used to create the photo (APEX value).',
                }),
              ),
              meteringMode: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Output only. The metering mode used to create the photo.',
                }),
              ),
              rotation: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description:
                    "Output only. The number of clockwise 90 degree rotations applied from the image's original orientation.",
                }),
              ),
              sensor: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Output only. The type of sensor used to create the photo.',
                }),
              ),
              subjectDistance: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: 'Output only. The distance to the subject of the photo, in meters.',
                }),
              ),
              time: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Output only. The date and time the photo was taken (EXIF DateTime).',
                }),
              ),
              whiteBalance: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Output only. The white balance mode used to create the photo.',
                }),
              ),
              width: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: 'Output only. The width of the image in pixels.',
                }),
              ),
            }).annotate({
              description: 'Output only. Additional metadata about image media, if available.',
            }),
          ),
          isAppAuthorized: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. Whether the file was created or opened by the requesting app.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('drive#file')),
          ).annotate({
            description:
              'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#file"`.',
          }),
          labelInfo: Schema.optionalKey(
            Schema.Struct({
              labels: Schema.optionalKey(
                Schema.Array(LabelSchema).annotate({
                  description:
                    'Output only. The set of labels on the file as requested by the label IDs in the `includeLabels` parameter. By default, no labels are returned.',
                }),
              ),
            }).annotate({ description: 'Output only. An overview of the labels on the file.' }),
          ),
          lastModifyingUser: Schema.optionalKey(
            UserSchema.annotate({ description: 'Output only. The last user to modify the file.' }),
          ),
          linkShareMetadata: Schema.optionalKey(
            Schema.Struct({
              securityUpdateEligible: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Output only. Whether the file is eligible for security update.',
                }),
              ),
              securityUpdateEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Output only. Whether the security update is enabled for this file.',
                }),
              ),
            }).annotate({
              description:
                'Contains details about the link URLs that clients are using to refer to this item.',
            }),
          ),
          md5Checksum: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The MD5 checksum for the content of the file. This is only applicable to files with binary content in Google Drive.',
            }),
          ),
          mimeType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The MIME type of the file. Google Drive attempts to automatically detect an appropriate value from uploaded content, if no value is provided. The value cannot be changed unless a new revision is uploaded. If a file is created with a Google Doc MIME type, the uploaded content is imported, if possible. The supported import formats are published in the About resource.',
            }),
          ),
          modifiedByMe: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Output only. Whether the file has been modified by this user.',
            }),
          ),
          modifiedByMeTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The last time the file was modified by the user (RFC 3339 date-time).',
            }),
          ),
          modifiedTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'he last time the file was modified by anyone (RFC 3339 date-time). Note that setting modifiedTime will also update modifiedByMeTime for the user.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the file. This is not necessarily unique within a folder. Note that for immutable items such as the top level folders of shared drives, My Drive root folder, and Application Data folder the name is constant.',
            }),
          ),
          originalFilename: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The original filename of the uploaded content if available, or else the original value of the `name` field. This is only available for files with binary content in Google Drive.',
            }),
          ),
          ownedByMe: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. Whether the user owns the file. Not populated for items in shared drives.',
            }),
          ),
          owners: Schema.optionalKey(
            Schema.Array(UserSchema).annotate({
              description:
                "Output only. The owner of this file. Only certain legacy files may have more than one owner. This field isn't populated for items in shared drives.",
            }),
          ),
          parents: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "The IDs of the parent folders which contain the file. If not specified as part of a create request, the file is placed directly in the user's My Drive folder. If not specified as part of a copy request, the file inherits any discoverable parents of the source file. Update requests must use the `addParents` and `removeParents` parameters to modify the parents list.",
            }),
          ),
          permissionIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Output only. List of permission IDs for users with access to this file.',
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(PermissionSchema).annotate({
              description:
                'Output only. The full list of permissions for the file. This is only available if the requesting user can share the file. Not populated for items in shared drives.',
            }),
          ),
          properties: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'A collection of arbitrary key-value pairs which are visible to all apps.\nEntries with null values are cleared in update and copy requests.',
            }),
          ),
          quotaBytesUsed: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The number of storage quota bytes used by the file. This includes the head revision as well as previous revisions with `keepForever` enabled.',
            }),
          ),
          resourceKey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. A key needed to access the item via a shared link.',
            }),
          ),
          sha1Checksum: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The SHA1 checksum associated with this file, if available. This field is only populated for files with content stored in Google Drive; it is not populated for Docs Editors or shortcut files.',
            }),
          ),
          sha256Checksum: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The SHA256 checksum associated with this file, if available. This field is only populated for files with content stored in Google Drive; it is not populated for Docs Editors or shortcut files.',
            }),
          ),
          shared: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. Whether the file has been shared. Not populated for items in shared drives.',
            }),
          ),
          sharedWithMeTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The time at which the file was shared with the user, if applicable (RFC 3339 date-time).',
            }),
          ),
          sharingUser: Schema.optionalKey(
            UserSchema.annotate({
              description:
                'Output only. The user who shared the file with the requesting user, if applicable.',
            }),
          ),
          shortcutDetails: Schema.optionalKey(
            Schema.Struct({
              targetId: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The ID of the file that this shortcut points to.',
                }),
              ),
              targetMimeType: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Output only. The MIME type of the file that this shortcut points to. The value of this field is a snapshot of the target's MIME type, captured when the shortcut is created.",
                }),
              ),
              targetResourceKey: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Output only. The ResourceKey for the target file.',
                }),
              ),
            }).annotate({
              description:
                'Shortcut file details. Only populated for shortcut files, which have the mimeType field set to `application/vnd.google-apps.shortcut`.',
            }),
          ),
          size: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Output only. Size in bytes of blobs and first party editor files. Won't be populated for files that have no size, like shortcuts and folders.",
            }),
          ),
          spaces: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Output only. The list of spaces which contain the file. The currently supported values are 'drive', 'appDataFolder' and 'photos'.",
            }),
          ),
          starred: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the user has starred the file.' }),
          ),
          teamDriveId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Deprecated: Output only. Use `driveId` instead.',
              jsonSchemaDeprecated: true,
            }),
          ),
          thumbnailLink: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Output only. A short-lived link to the file's thumbnail, if available. Typically lasts on the order of hours. Only populated when the requesting app can access the file's content. If the file isn't shared publicly, the URL returned in `Files.thumbnailLink` must be fetched using a credentialed request.",
            }),
          ),
          thumbnailVersion: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The thumbnail version for use in thumbnail cache invalidation.',
            }),
          ),
          trashed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether the file has been trashed, either explicitly or from a trashed parent folder. Only the owner may trash a file, and other users cannot see files in the owner's trash.",
            }),
          ),
          trashedTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The time that the item was trashed (RFC 3339 date-time). Only populated for items in shared drives.',
            }),
          ),
          trashingUser: Schema.optionalKey(
            UserSchema.annotate({
              description:
                'Output only. If the file has been explicitly trashed, the user who trashed it. Only populated for items in shared drives.',
            }),
          ),
          version: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. A monotonically increasing version number for the file. This reflects every change made to the file on the server, even those not visible to the user.',
            }),
          ),
          videoMediaMetadata: Schema.optionalKey(
            Schema.Struct({
              durationMillis: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Output only. The duration of the video in milliseconds.',
                }),
              ),
              height: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: 'Output only. The height of the video in pixels.',
                }),
              ),
              width: Schema.optionalKey(
                Schema.Number.check(Schema.isInt32()).annotate({
                  description: 'Output only. The width of the video in pixels.',
                }),
              ),
            }).annotate({
              description:
                'Output only. Additional metadata about video media. This may not be available immediately upon upload.',
            }),
          ),
          viewedByMe: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Output only. Whether the file has been viewed by this user.',
            }),
          ),
          viewedByMeTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The last time the file was viewed by the user (RFC 3339 date-time).',
            }),
          ),
          viewersCanCopyContent: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Deprecated: Use `copyRequiresWriterPermission` instead.',
              jsonSchemaDeprecated: true,
            }),
          ),
          webContentLink: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. A link for downloading the content of the file in a browser. This is only available for files with binary content in Google Drive.',
            }),
          ),
          webViewLink: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. A link for opening the file in a relevant Google editor or viewer in a browser.',
            }),
          ),
          writersCanShare: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether users with only `writer` permission can modify the file's permissions. Not populated for items in shared drives.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          fileId: Schema.String,
          mimeType: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdListLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          fileId: Schema.String,
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabelListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdModifyLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          fileId: Schema.String,
          kind: Schema.optionalKey(
            Schema.String.annotate({ description: 'This is always drive#modifyLabelsRequest.' }),
          ),
          labelModifications: Schema.optionalKey(
            Schema.Array(LabelModificationSchema).annotate({
              description: 'The list of modifications to apply to the labels on the file.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ModifyLabelsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          fileId: Schema.String,
          includePermissionsForView: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          supportsAllDrives: Schema.optionalKey(Schema.Boolean),
          supportsTeamDrives: Schema.optionalKey(Schema.Boolean),
          useDomainAdminAccess: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PermissionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          fileId: Schema.String,
          emailMessage: Schema.optionalKey(Schema.String),
          enforceSingleParent: Schema.optionalKey(Schema.Boolean),
          moveToNewOwnersRoot: Schema.optionalKey(Schema.Boolean),
          sendNotificationEmail: Schema.optionalKey(Schema.Boolean),
          supportsAllDrives: Schema.optionalKey(Schema.Boolean),
          supportsTeamDrives: Schema.optionalKey(Schema.Boolean),
          transferOwnership: Schema.optionalKey(Schema.Boolean),
          useDomainAdminAccess: Schema.optionalKey(Schema.Boolean),
          allowFileDiscovery: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the permission allows the file to be discovered through search. This is only applicable for permissions of type `domain` or `anyone`.',
            }),
          ),
          deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. Whether the account associated with this permission has been deleted. This field only pertains to user and group permissions.',
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The "pretty" name of the value of the permission. The following is a list of examples for each type of permission: * `user` - User\'s full name, as defined for their Google account, such as "Joe Smith." * `group` - Name of the Google Group, such as "The Company Administrators." * `domain` - String domain name, such as "thecompany.com." * `anyone` - No `displayName` is present.',
            }),
          ),
          domain: Schema.optionalKey(
            Schema.String.annotate({ description: 'The domain to which this permission refers.' }),
          ),
          emailAddress: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The email address of the user or group to which this permission refers.',
            }),
          ),
          expirationTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The time at which this permission will expire (RFC 3339 date-time). Expiration times have the following restrictions: - They can only be set on user and group permissions - The time must be in the future - The time cannot be more than a year in the future',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The ID of this permission. This is a unique identifier for the grantee, and is published in User resources as `permissionId`. IDs should be treated as opaque values.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('drive#permission')),
          ).annotate({
            description:
              'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#permission"`.',
          }),
          pendingOwner: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the account associated with this permission is a pending owner. Only populated for `user` type permissions for files that are not in a shared drive.',
            }),
          ),
          permissionDetails: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                inherited: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Output only. Whether this permission is inherited. This field is always populated. This is an output-only field.',
                  }),
                ),
                inheritedFrom: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Output only. The ID of the item from which this permission is inherited. This is an output-only field.',
                  }),
                ),
                permissionType: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Output only. The permission type for this user. While new values may be added in future, the following are currently possible: * `file` * `member`',
                  }),
                ),
                role: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Output only. The primary role for this user. While new values may be added in the future, the following are currently possible: * `organizer` * `fileOrganizer` * `writer` * `commenter` * `reader`',
                  }),
                ),
              }),
            ).annotate({
              description:
                'Output only. Details of whether the permissions on this shared drive item are inherited or directly on this item. This is an output-only field which is present only for shared drive items.',
              readOnly: true,
            }),
          ),
          photoLink: Schema.optionalKey(
            Schema.String.annotate({
              description: "Output only. A link to the user's profile photo, if available.",
            }),
          ),
          role: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The role granted by this permission. While new values may be supported in the future, the following are currently allowed: * `owner` * `organizer` * `fileOrganizer` * `writer` * `commenter` * `reader`',
            }),
          ),
          teamDrivePermissionDetails: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                inherited: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Deprecated: Output only. Use `permissionDetails/inherited` instead.',
                    jsonSchemaDeprecated: true,
                  }),
                ),
                inheritedFrom: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Deprecated: Output only. Use `permissionDetails/inheritedFrom` instead.',
                    jsonSchemaDeprecated: true,
                  }),
                ),
                role: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Deprecated: Output only. Use `permissionDetails/role` instead.',
                    jsonSchemaDeprecated: true,
                  }),
                ),
                teamDrivePermissionType: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Deprecated: Output only. Use `permissionDetails/permissionType` instead.',
                    jsonSchemaDeprecated: true,
                  }),
                ),
              }),
            ).annotate({
              description: 'Output only. Deprecated: Output only. Use `permissionDetails` instead.',
              jsonSchemaDeprecated: true,
              readOnly: true,
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The type of the grantee. Valid values are: * `user` * `group` * `domain` * `anyone` When creating a permission, if `type` is `user` or `group`, you must provide an `emailAddress` for the user or group. When `type` is `domain`, you must provide a `domain`. There isn't extra information required for an `anyone` type.",
            }),
          ),
          view: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Indicates the view for this permission. Only populated for permissions that belong to a view. 'published' is the only supported value.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PermissionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdPermissionsPermissionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          fileId: Schema.String,
          permissionId: Schema.String,
          supportsAllDrives: Schema.optionalKey(Schema.Boolean),
          supportsTeamDrives: Schema.optionalKey(Schema.Boolean),
          useDomainAdminAccess: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PermissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdPermissionsPermissionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          fileId: Schema.String,
          permissionId: Schema.String,
          supportsAllDrives: Schema.optionalKey(Schema.Boolean),
          supportsTeamDrives: Schema.optionalKey(Schema.Boolean),
          useDomainAdminAccess: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFilesFileIdPermissionsPermissionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          fileId: Schema.String,
          permissionId: Schema.String,
          removeExpiration: Schema.optionalKey(Schema.Boolean),
          supportsAllDrives: Schema.optionalKey(Schema.Boolean),
          supportsTeamDrives: Schema.optionalKey(Schema.Boolean),
          transferOwnership: Schema.optionalKey(Schema.Boolean),
          useDomainAdminAccess: Schema.optionalKey(Schema.Boolean),
          allowFileDiscovery: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the permission allows the file to be discovered through search. This is only applicable for permissions of type `domain` or `anyone`.',
            }),
          ),
          deleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Output only. Whether the account associated with this permission has been deleted. This field only pertains to user and group permissions.',
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The "pretty" name of the value of the permission. The following is a list of examples for each type of permission: * `user` - User\'s full name, as defined for their Google account, such as "Joe Smith." * `group` - Name of the Google Group, such as "The Company Administrators." * `domain` - String domain name, such as "thecompany.com." * `anyone` - No `displayName` is present.',
            }),
          ),
          domain: Schema.optionalKey(
            Schema.String.annotate({ description: 'The domain to which this permission refers.' }),
          ),
          emailAddress: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The email address of the user or group to which this permission refers.',
            }),
          ),
          expirationTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The time at which this permission will expire (RFC 3339 date-time). Expiration times have the following restrictions: - They can only be set on user and group permissions - The time must be in the future - The time cannot be more than a year in the future',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The ID of this permission. This is a unique identifier for the grantee, and is published in User resources as `permissionId`. IDs should be treated as opaque values.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('drive#permission')),
          ).annotate({
            description:
              'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#permission"`.',
          }),
          pendingOwner: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the account associated with this permission is a pending owner. Only populated for `user` type permissions for files that are not in a shared drive.',
            }),
          ),
          permissionDetails: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                inherited: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Output only. Whether this permission is inherited. This field is always populated. This is an output-only field.',
                  }),
                ),
                inheritedFrom: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Output only. The ID of the item from which this permission is inherited. This is an output-only field.',
                  }),
                ),
                permissionType: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Output only. The permission type for this user. While new values may be added in future, the following are currently possible: * `file` * `member`',
                  }),
                ),
                role: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Output only. The primary role for this user. While new values may be added in the future, the following are currently possible: * `organizer` * `fileOrganizer` * `writer` * `commenter` * `reader`',
                  }),
                ),
              }),
            ).annotate({
              description:
                'Output only. Details of whether the permissions on this shared drive item are inherited or directly on this item. This is an output-only field which is present only for shared drive items.',
              readOnly: true,
            }),
          ),
          photoLink: Schema.optionalKey(
            Schema.String.annotate({
              description: "Output only. A link to the user's profile photo, if available.",
            }),
          ),
          role: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The role granted by this permission. While new values may be supported in the future, the following are currently allowed: * `owner` * `organizer` * `fileOrganizer` * `writer` * `commenter` * `reader`',
            }),
          ),
          teamDrivePermissionDetails: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                inherited: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Deprecated: Output only. Use `permissionDetails/inherited` instead.',
                    jsonSchemaDeprecated: true,
                  }),
                ),
                inheritedFrom: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Deprecated: Output only. Use `permissionDetails/inheritedFrom` instead.',
                    jsonSchemaDeprecated: true,
                  }),
                ),
                role: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Deprecated: Output only. Use `permissionDetails/role` instead.',
                    jsonSchemaDeprecated: true,
                  }),
                ),
                teamDrivePermissionType: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Deprecated: Output only. Use `permissionDetails/permissionType` instead.',
                    jsonSchemaDeprecated: true,
                  }),
                ),
              }),
            ).annotate({
              description: 'Output only. Deprecated: Output only. Use `permissionDetails` instead.',
              jsonSchemaDeprecated: true,
              readOnly: true,
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The type of the grantee. Valid values are: * `user` * `group` * `domain` * `anyone` When creating a permission, if `type` is `user` or `group`, you must provide an `emailAddress` for the user or group. When `type` is `domain`, you must provide a `domain`. There isn't extra information required for an `anyone` type.",
            }),
          ),
          view: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Indicates the view for this permission. Only populated for permissions that belong to a view. 'published' is the only supported value.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PermissionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdRevisions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          fileId: Schema.String,
          pageSize: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RevisionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdRevisionsRevisionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          fileId: Schema.String,
          revisionId: Schema.String,
          acknowledgeAbuse: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RevisionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdRevisionsRevisionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          fileId: Schema.String,
          revisionId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFilesFileIdRevisionsRevisionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          fileId: Schema.String,
          revisionId: Schema.String,
          exportLinks: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Output only. Links for exporting Docs Editors files to specific formats.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Output only. The ID of the revision.' }),
          ),
          keepForever: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to keep this revision forever, even if it is no longer the head revision. If not set, the revision will be automatically purged 30 days after newer content is uploaded. This can be set on a maximum of 200 revisions for a file. This field is only applicable to files with binary content in Drive.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('drive#revision')),
          ).annotate({
            description:
              'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#revision"`.',
          }),
          lastModifyingUser: Schema.optionalKey(
            UserSchema.annotate({
              description: 'Output only. The last user to modify this revision.',
            }),
          ),
          md5Checksum: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Output only. The MD5 checksum of the revision's content. This is only applicable to files with binary content in Drive.",
            }),
          ),
          mimeType: Schema.optionalKey(
            Schema.String.annotate({ description: 'Output only. The MIME type of the revision.' }),
          ),
          modifiedTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The last time the revision was modified (RFC 3339 date-time).',
            }),
          ),
          originalFilename: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. The original filename used to create this revision. This is only applicable to files with binary content in Drive.',
            }),
          ),
          publishAuto: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether subsequent revisions will be automatically republished. This is only applicable to Docs Editors files.',
            }),
          ),
          published: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this revision is published. This is only applicable to Docs Editors files.',
            }),
          ),
          publishedLink: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output only. A link to the published revision. This is only populated for Google Sites files.',
            }),
          ),
          publishedOutsideDomain: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this revision is published outside the domain. This is only applicable to Docs Editors files.',
            }),
          ),
          size: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Output only. The size of the revision's content in bytes. This is only applicable to files with binary content in Drive.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RevisionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdWatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          fileId: Schema.String,
          acknowledgeAbuse: Schema.optionalKey(Schema.Boolean),
          includeLabels: Schema.optionalKey(Schema.String),
          includePermissionsForView: Schema.optionalKey(Schema.String),
          supportsAllDrives: Schema.optionalKey(Schema.Boolean),
          supportsTeamDrives: Schema.optionalKey(Schema.Boolean),
          address: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The address where notifications are delivered for this channel.',
            }),
          ),
          expiration: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A UUID or similar unique string that identifies this channel.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('api#channel')),
          ).annotate({
            description:
              'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
          }),
          params: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'Additional parameters controlling delivery channel behavior. Optional.',
            }),
          ),
          payload: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'A Boolean value to indicate whether payload is wanted. Optional.',
            }),
          ),
          resourceId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
            }),
          ),
          resourceUri: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A version-specific identifier for the watched resource.',
            }),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The type of delivery mechanism used for this channel. Valid values are "web_hook" or "webhook".',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
