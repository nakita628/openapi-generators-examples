import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
          corpora: v.string(),
          corpus: v.picklist(['domain', 'user']),
          driveId: v.string(),
          includeItemsFromAllDrives: v.boolean(),
          includeLabels: v.string(),
          includePermissionsForView: v.string(),
          includeTeamDriveItems: v.boolean(),
          orderBy: v.string(),
          pageSize: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          pageToken: v.string(),
          q: v.string(),
          spaces: v.string(),
          supportsAllDrives: v.boolean(),
          supportsTeamDrives: v.boolean(),
          teamDriveId: v.string(),
        }),
      ),
    )
    .output(FileListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFiles: t.procedure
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
          enforceSingleParent: v.boolean(),
          ignoreDefaultVisibility: v.boolean(),
          includeLabels: v.string(),
          includePermissionsForView: v.string(),
          keepRevisionForever: v.boolean(),
          ocrLanguage: v.string(),
          supportsAllDrives: v.boolean(),
          supportsTeamDrives: v.boolean(),
          useContentAsIndexableText: v.boolean(),
        }),
      ),
    )
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesGenerateIds: t.procedure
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
          count: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          space: v.string(),
          type: v.string(),
        }),
      ),
    )
    .output(GeneratedIdsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesTrash: t.procedure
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
          driveId: v.string(),
          enforceSingleParent: v.boolean(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileId: t.procedure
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
        fileId: v.string(),
        acknowledgeAbuse: v.optional(v.boolean()),
        includeLabels: v.optional(v.string()),
        includePermissionsForView: v.optional(v.string()),
        supportsAllDrives: v.optional(v.boolean()),
        supportsTeamDrives: v.optional(v.boolean()),
      }),
    )
    .output(FileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileId: t.procedure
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
        fileId: v.string(),
        enforceSingleParent: v.optional(v.boolean()),
        supportsAllDrives: v.optional(v.boolean()),
        supportsTeamDrives: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFilesFileId: t.procedure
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
        fileId: v.string(),
        addParents: v.optional(v.string()),
        enforceSingleParent: v.optional(v.boolean()),
        includeLabels: v.optional(v.string()),
        includePermissionsForView: v.optional(v.string()),
        keepRevisionForever: v.optional(v.boolean()),
        ocrLanguage: v.optional(v.string()),
        removeParents: v.optional(v.string()),
        supportsAllDrives: v.optional(v.boolean()),
        supportsTeamDrives: v.optional(v.boolean()),
        useContentAsIndexableText: v.optional(v.boolean()),
      }),
    )
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdComments: t.procedure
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
        fileId: v.string(),
        includeDeleted: v.optional(v.boolean()),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        pageToken: v.optional(v.string()),
        startModifiedTime: v.optional(v.string()),
      }),
    )
    .output(CommentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdComments: t.procedure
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
        fileId: v.string(),
        anchor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A region of the document represented as a JSON string. For details on defining anchor properties, refer to [Manage comments and replies](https://developers.google.com/drive/api/v3/manage-comments).',
            ),
          ),
        ),
        author: v.optional(
          v.pipe(
            UserSchema,
            v.description(
              "Output only. The author of the comment. The author's email address and permission ID will not be populated.",
            ),
          ),
        ),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The plain text content of the comment. This field is used for setting the content, while `htmlContent` should be displayed.',
            ),
          ),
        ),
        createdTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The time at which the comment was created (RFC 3339 date-time).'),
          ),
        ),
        deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Whether the comment has been deleted. A deleted comment has no content.',
            ),
          ),
        ),
        htmlContent: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The content of the comment with HTML formatting.'),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('Output only. The ID of the comment.'))),
        kind: v.pipe(
          v.optional(v.string(), 'drive#comment'),
          v.description(
            'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#comment"`.',
          ),
        ),
        modifiedTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The last time the comment or any of its replies was modified (RFC 3339 date-time).',
            ),
          ),
        ),
        quotedFileContent: v.optional(
          v.pipe(
            v.partial(
              v.object({
                mimeType: v.pipe(v.string(), v.description('The MIME type of the quoted content.')),
                value: v.pipe(
                  v.string(),
                  v.description(
                    'The quoted content itself. This is interpreted as plain text if set through the API.',
                  ),
                ),
              }),
            ),
            v.description(
              'The file content to which the comment refers, typically within the anchor region. For a text file, for example, this would be the text at the location of the comment.',
            ),
          ),
        ),
        replies: v.optional(
          v.pipe(
            v.array(ReplySchema),
            v.description(
              'Output only. The full list of replies to the comment in chronological order.',
            ),
          ),
        ),
        resolved: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Whether the comment has been resolved by one of its replies.',
            ),
          ),
        ),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdCommentsCommentId: t.procedure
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
        fileId: v.string(),
        commentId: v.string(),
        includeDeleted: v.optional(v.boolean()),
      }),
    )
    .output(CommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdCommentsCommentId: t.procedure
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
        fileId: v.string(),
        commentId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFilesFileIdCommentsCommentId: t.procedure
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
        fileId: v.string(),
        commentId: v.string(),
        anchor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A region of the document represented as a JSON string. For details on defining anchor properties, refer to [Manage comments and replies](https://developers.google.com/drive/api/v3/manage-comments).',
            ),
          ),
        ),
        author: v.optional(
          v.pipe(
            UserSchema,
            v.description(
              "Output only. The author of the comment. The author's email address and permission ID will not be populated.",
            ),
          ),
        ),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The plain text content of the comment. This field is used for setting the content, while `htmlContent` should be displayed.',
            ),
          ),
        ),
        createdTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The time at which the comment was created (RFC 3339 date-time).'),
          ),
        ),
        deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Whether the comment has been deleted. A deleted comment has no content.',
            ),
          ),
        ),
        htmlContent: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The content of the comment with HTML formatting.'),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('Output only. The ID of the comment.'))),
        kind: v.pipe(
          v.optional(v.string(), 'drive#comment'),
          v.description(
            'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#comment"`.',
          ),
        ),
        modifiedTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The last time the comment or any of its replies was modified (RFC 3339 date-time).',
            ),
          ),
        ),
        quotedFileContent: v.optional(
          v.pipe(
            v.partial(
              v.object({
                mimeType: v.pipe(v.string(), v.description('The MIME type of the quoted content.')),
                value: v.pipe(
                  v.string(),
                  v.description(
                    'The quoted content itself. This is interpreted as plain text if set through the API.',
                  ),
                ),
              }),
            ),
            v.description(
              'The file content to which the comment refers, typically within the anchor region. For a text file, for example, this would be the text at the location of the comment.',
            ),
          ),
        ),
        replies: v.optional(
          v.pipe(
            v.array(ReplySchema),
            v.description(
              'Output only. The full list of replies to the comment in chronological order.',
            ),
          ),
        ),
        resolved: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Whether the comment has been resolved by one of its replies.',
            ),
          ),
        ),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdCommentsCommentIdReplies: t.procedure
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
        fileId: v.string(),
        commentId: v.string(),
        includeDeleted: v.optional(v.boolean()),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ReplyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdCommentsCommentIdReplies: t.procedure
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
        fileId: v.string(),
        commentId: v.string(),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The action the reply performed to the parent comment. Valid values are: * `resolve` * `reopen`',
            ),
          ),
        ),
        author: v.optional(
          v.pipe(
            UserSchema,
            v.description(
              "Output only. The author of the reply. The author's email address and permission ID will not be populated.",
            ),
          ),
        ),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The plain text content of the reply. This field is used for setting the content, while `htmlContent` should be displayed. This is required on creates if no `action` is specified.',
            ),
          ),
        ),
        createdTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The time at which the reply was created (RFC 3339 date-time).'),
          ),
        ),
        deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Whether the reply has been deleted. A deleted reply has no content.',
            ),
          ),
        ),
        htmlContent: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The content of the reply with HTML formatting.'),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('Output only. The ID of the reply.'))),
        kind: v.pipe(
          v.optional(v.string(), 'drive#reply'),
          v.description(
            'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#reply"`.',
          ),
        ),
        modifiedTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The last time the reply was modified (RFC 3339 date-time).'),
          ),
        ),
      }),
    )
    .output(ReplySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdCommentsCommentIdRepliesReplyId: t.procedure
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
        fileId: v.string(),
        commentId: v.string(),
        replyId: v.string(),
        includeDeleted: v.optional(v.boolean()),
      }),
    )
    .output(ReplySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdCommentsCommentIdRepliesReplyId: t.procedure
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
        fileId: v.string(),
        commentId: v.string(),
        replyId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFilesFileIdCommentsCommentIdRepliesReplyId: t.procedure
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
        fileId: v.string(),
        commentId: v.string(),
        replyId: v.string(),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The action the reply performed to the parent comment. Valid values are: * `resolve` * `reopen`',
            ),
          ),
        ),
        author: v.optional(
          v.pipe(
            UserSchema,
            v.description(
              "Output only. The author of the reply. The author's email address and permission ID will not be populated.",
            ),
          ),
        ),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The plain text content of the reply. This field is used for setting the content, while `htmlContent` should be displayed. This is required on creates if no `action` is specified.',
            ),
          ),
        ),
        createdTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The time at which the reply was created (RFC 3339 date-time).'),
          ),
        ),
        deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Whether the reply has been deleted. A deleted reply has no content.',
            ),
          ),
        ),
        htmlContent: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The content of the reply with HTML formatting.'),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('Output only. The ID of the reply.'))),
        kind: v.pipe(
          v.optional(v.string(), 'drive#reply'),
          v.description(
            'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#reply"`.',
          ),
        ),
        modifiedTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The last time the reply was modified (RFC 3339 date-time).'),
          ),
        ),
      }),
    )
    .output(ReplySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdCopy: t.procedure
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
        fileId: v.string(),
        enforceSingleParent: v.optional(v.boolean()),
        ignoreDefaultVisibility: v.optional(v.boolean()),
        includeLabels: v.optional(v.string()),
        includePermissionsForView: v.optional(v.string()),
        keepRevisionForever: v.optional(v.boolean()),
        ocrLanguage: v.optional(v.string()),
        supportsAllDrives: v.optional(v.boolean()),
        supportsTeamDrives: v.optional(v.boolean()),
        appProperties: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'A collection of arbitrary key-value pairs which are private to the requesting app.\nEntries with null values are cleared in update and copy requests. These properties can only be retrieved using an authenticated request. An authenticated request uses an access token obtained with a OAuth 2 client ID. You cannot use an API key to retrieve private properties.',
            ),
          ),
        ),
        capabilities: v.optional(
          v.pipe(
            v.partial(
              v.object({
                canAcceptOwnership: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user is the pending owner of the file. Not populated for shared drive files.',
                  ),
                ),
                canAddChildren: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can add children to this folder. This is always false when the item is not a folder.',
                  ),
                ),
                canAddFolderFromAnotherDrive: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can add a folder from another drive (different shared drive or My Drive) to this folder. This is false when the item is not a folder. Only populated for items in shared drives.',
                  ),
                ),
                canAddMyDriveParent: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can add a parent for the item without removing an existing parent in the same request. Not populated for shared drive files.',
                  ),
                ),
                canChangeCopyRequiresWriterPermission: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can change the `copyRequiresWriterPermission` restriction of this file.',
                  ),
                ),
                canChangeSecurityUpdateEnabled: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can change the securityUpdateEnabled field on link share metadata.',
                  ),
                ),
                canChangeViewersCanCopyContent: v.pipe(
                  v.boolean(),
                  v.description('Deprecated: Output only.'),
                  v.metadata({ deprecated: true }),
                ),
                canComment: v.pipe(
                  v.boolean(),
                  v.description('Output only. Whether the current user can comment on this file.'),
                ),
                canCopy: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can copy this file. For an item in a shared drive, whether the current user can copy non-folder descendants of this item, or this item itself if it is not a folder.',
                  ),
                ),
                canDelete: v.pipe(
                  v.boolean(),
                  v.description('Output only. Whether the current user can delete this file.'),
                ),
                canDeleteChildren: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can delete children of this folder. This is false when the item is not a folder. Only populated for items in shared drives.',
                  ),
                ),
                canDownload: v.pipe(
                  v.boolean(),
                  v.description('Output only. Whether the current user can download this file.'),
                ),
                canEdit: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can edit this file. Other factors may limit the type of changes a user can make to a file. For example, see `canChangeCopyRequiresWriterPermission` or `canModifyContent`.',
                  ),
                ),
                canListChildren: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can list the children of this folder. This is always false when the item is not a folder.',
                  ),
                ),
                canModifyContent: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can modify the content of this file.',
                  ),
                ),
                canModifyContentRestriction: v.pipe(
                  v.boolean(),
                  v.description(
                    'Deprecated: Output only. Use one of `canModifyEditorContentRestriction`, `canModifyOwnerContentRestriction` or `canRemoveContentRestriction`.',
                  ),
                  v.metadata({ deprecated: true }),
                ),
                canModifyEditorContentRestriction: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can add or modify content restrictions on the file which are editor restricted.',
                  ),
                ),
                canModifyLabels: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can modify the labels on the file.',
                  ),
                ),
                canModifyOwnerContentRestriction: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can add or modify content restrictions which are owner restricted.',
                  ),
                ),
                canMoveChildrenOutOfDrive: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can move children of this folder outside of the shared drive. This is false when the item is not a folder. Only populated for items in shared drives.',
                  ),
                ),
                canMoveChildrenOutOfTeamDrive: v.pipe(
                  v.boolean(),
                  v.description(
                    'Deprecated: Output only. Use `canMoveChildrenOutOfDrive` instead.',
                  ),
                  v.metadata({ deprecated: true }),
                ),
                canMoveChildrenWithinDrive: v.pipe(
                  v.boolean(),
                  v.description(
                    "Output only. Whether the current user can move children of this folder within this drive. This is false when the item is not a folder. Note that a request to move the child may still fail depending on the current user's access to the child and to the destination folder.",
                  ),
                ),
                canMoveChildrenWithinTeamDrive: v.pipe(
                  v.boolean(),
                  v.description(
                    'Deprecated: Output only. Use `canMoveChildrenWithinDrive` instead.',
                  ),
                  v.metadata({ deprecated: true }),
                ),
                canMoveItemIntoTeamDrive: v.pipe(
                  v.boolean(),
                  v.description('Deprecated: Output only. Use `canMoveItemOutOfDrive` instead.'),
                  v.metadata({ deprecated: true }),
                ),
                canMoveItemOutOfDrive: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can move this item outside of this drive by changing its parent. Note that a request to change the parent of the item may still fail depending on the new parent that is being added.',
                  ),
                ),
                canMoveItemOutOfTeamDrive: v.pipe(
                  v.boolean(),
                  v.description('Deprecated: Output only. Use `canMoveItemOutOfDrive` instead.'),
                  v.metadata({ deprecated: true }),
                ),
                canMoveItemWithinDrive: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can move this item within this drive. Note that a request to change the parent of the item may still fail depending on the new parent that is being added and the parent that is being removed.',
                  ),
                ),
                canMoveItemWithinTeamDrive: v.pipe(
                  v.boolean(),
                  v.description('Deprecated: Output only. Use `canMoveItemWithinDrive` instead.'),
                  v.metadata({ deprecated: true }),
                ),
                canMoveTeamDriveItem: v.pipe(
                  v.boolean(),
                  v.description(
                    'Deprecated: Output only. Use `canMoveItemWithinDrive` or `canMoveItemOutOfDrive` instead.',
                  ),
                  v.metadata({ deprecated: true }),
                ),
                canReadDrive: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can read the shared drive to which this file belongs. Only populated for items in shared drives.',
                  ),
                ),
                canReadLabels: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can read the labels on the file.',
                  ),
                ),
                canReadRevisions: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can read the revisions resource of this file. For a shared drive item, whether revisions of non-folder descendants of this item, or this item itself if it is not a folder, can be read.',
                  ),
                ),
                canReadTeamDrive: v.pipe(
                  v.boolean(),
                  v.description('Deprecated: Output only. Use `canReadDrive` instead.'),
                  v.metadata({ deprecated: true }),
                ),
                canRemoveChildren: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can remove children from this folder. This is always false when the item is not a folder. For a folder in a shared drive, use `canDeleteChildren` or `canTrashChildren` instead.',
                  ),
                ),
                canRemoveContentRestriction: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether there is a content restriction on the file that can be removed by the current user.',
                  ),
                ),
                canRemoveMyDriveParent: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can remove a parent from the item without adding another parent in the same request. Not populated for shared drive files.',
                  ),
                ),
                canRename: v.pipe(
                  v.boolean(),
                  v.description('Output only. Whether the current user can rename this file.'),
                ),
                canShare: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can modify the sharing settings for this file.',
                  ),
                ),
                canTrash: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can move this file to trash.',
                  ),
                ),
                canTrashChildren: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can trash children of this folder. This is false when the item is not a folder. Only populated for items in shared drives.',
                  ),
                ),
                canUntrash: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the current user can restore this file from trash.',
                  ),
                ),
              }),
            ),
            v.description(
              'Output only. Capabilities the current user has on this file. Each capability corresponds to a fine-grained action that a user may take.',
            ),
          ),
        ),
        contentHints: v.optional(
          v.pipe(
            v.partial(
              v.object({
                indexableText: v.pipe(
                  v.string(),
                  v.description(
                    'Text to be indexed for the file to improve fullText queries. This is limited to 128KB in length and may contain HTML elements.',
                  ),
                ),
                thumbnail: v.pipe(
                  v.partial(
                    v.object({
                      image: v.pipe(
                        v.string(),
                        v.description(
                          'The thumbnail data encoded with URL-safe Base64 (RFC 4648 section 5).',
                        ),
                      ),
                      mimeType: v.pipe(
                        v.string(),
                        v.description('The MIME type of the thumbnail.'),
                      ),
                    }),
                  ),
                  v.description(
                    'A thumbnail for the file. This will only be used if Google Drive cannot generate a standard thumbnail.',
                  ),
                ),
              }),
            ),
            v.description(
              'Additional information about the content of the file. These fields are never populated in responses.',
            ),
          ),
        ),
        contentRestrictions: v.optional(
          v.pipe(
            v.array(ContentRestrictionSchema),
            v.description(
              'Restrictions for accessing the content of the file. Only populated if such a restriction exists.',
            ),
          ),
        ),
        copyRequiresWriterPermission: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the options to copy, print, or download this file, should be disabled for readers and commenters.',
            ),
          ),
        ),
        createdTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The time at which the file was created (RFC 3339 date-time).'),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A short description of the file.')),
        ),
        driveId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. ID of the shared drive the file resides in. Only populated for items in shared drives.',
            ),
          ),
        ),
        explicitlyTrashed: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Whether the file has been explicitly trashed, as opposed to recursively trashed from a parent folder.',
            ),
          ),
        ),
        exportLinks: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Output only. Links for exporting Docs Editors files to specific formats.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        fileExtension: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The final component of `fullFileExtension`. This is only available for files with binary content in Google Drive.',
            ),
          ),
        ),
        folderColorRgb: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The color for a folder or a shortcut to a folder as an RGB hex string. The supported colors are published in the `folderColorPalette` field of the About resource. If an unsupported color is specified, the closest color in the palette is used instead.',
            ),
          ),
        ),
        fullFileExtension: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The full file extension extracted from the `name` field. May contain multiple concatenated extensions, such as "tar.gz". This is only available for files with binary content in Google Drive. This is automatically updated when the `name` field changes, however it is not cleared if the new name does not contain a valid extension.',
            ),
          ),
        ),
        hasAugmentedPermissions: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Whether there are permissions directly on this file. This field is only populated for items in shared drives.',
            ),
          ),
        ),
        hasThumbnail: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Whether this file has a thumbnail. This does not indicate whether the requesting app has access to the thumbnail. To check access, look for the presence of the thumbnailLink field.',
            ),
          ),
        ),
        headRevisionId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. The ID of the file's head revision. This is currently only available for files with binary content in Google Drive.",
            ),
          ),
        ),
        iconLink: v.optional(
          v.pipe(
            v.string(),
            v.description("Output only. A static, unauthenticated link to the file's icon."),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('The ID of the file.'))),
        imageMediaMetadata: v.optional(
          v.pipe(
            v.partial(
              v.object({
                aperture: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('Output only. The aperture used to create the photo (f-number).'),
                ),
                cameraMake: v.pipe(
                  v.string(),
                  v.description('Output only. The make of the camera used to create the photo.'),
                ),
                cameraModel: v.pipe(
                  v.string(),
                  v.description('Output only. The model of the camera used to create the photo.'),
                ),
                colorSpace: v.pipe(
                  v.string(),
                  v.description('Output only. The color space of the photo.'),
                ),
                exposureBias: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('Output only. The exposure bias of the photo (APEX value).'),
                ),
                exposureMode: v.pipe(
                  v.string(),
                  v.description('Output only. The exposure mode used to create the photo.'),
                ),
                exposureTime: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('Output only. The length of the exposure, in seconds.'),
                ),
                flashUsed: v.pipe(
                  v.boolean(),
                  v.description('Output only. Whether a flash was used to create the photo.'),
                ),
                focalLength: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description(
                    'Output only. The focal length used to create the photo, in millimeters.',
                  ),
                ),
                height: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description('Output only. The height of the image in pixels.'),
                ),
                isoSpeed: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description('Output only. The ISO speed used to create the photo.'),
                ),
                lens: v.pipe(
                  v.string(),
                  v.description('Output only. The lens used to create the photo.'),
                ),
                location: v.pipe(
                  v.partial(
                    v.object({
                      altitude: v.pipe(
                        v.number(),
                        v.description('Output only. The altitude stored in the image.'),
                      ),
                      latitude: v.pipe(
                        v.number(),
                        v.description('Output only. The latitude stored in the image.'),
                      ),
                      longitude: v.pipe(
                        v.number(),
                        v.description('Output only. The longitude stored in the image.'),
                      ),
                    }),
                  ),
                  v.description(
                    'Output only. Geographic location information stored in the image.',
                  ),
                ),
                maxApertureValue: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description(
                    'Output only. The smallest f-number of the lens at the focal length used to create the photo (APEX value).',
                  ),
                ),
                meteringMode: v.pipe(
                  v.string(),
                  v.description('Output only. The metering mode used to create the photo.'),
                ),
                rotation: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    "Output only. The number of clockwise 90 degree rotations applied from the image's original orientation.",
                  ),
                ),
                sensor: v.pipe(
                  v.string(),
                  v.description('Output only. The type of sensor used to create the photo.'),
                ),
                subjectDistance: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description(
                    'Output only. The distance to the subject of the photo, in meters.',
                  ),
                ),
                time: v.pipe(
                  v.string(),
                  v.description(
                    'Output only. The date and time the photo was taken (EXIF DateTime).',
                  ),
                ),
                whiteBalance: v.pipe(
                  v.string(),
                  v.description('Output only. The white balance mode used to create the photo.'),
                ),
                width: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description('Output only. The width of the image in pixels.'),
                ),
              }),
            ),
            v.description('Output only. Additional metadata about image media, if available.'),
          ),
        ),
        isAppAuthorized: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Whether the file was created or opened by the requesting app.',
            ),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'drive#file'),
          v.description(
            'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#file"`.',
          ),
        ),
        labelInfo: v.optional(
          v.pipe(
            v.partial(
              v.object({
                labels: v.pipe(
                  v.array(LabelSchema),
                  v.description(
                    'Output only. The set of labels on the file as requested by the label IDs in the `includeLabels` parameter. By default, no labels are returned.',
                  ),
                ),
              }),
            ),
            v.description('Output only. An overview of the labels on the file.'),
          ),
        ),
        lastModifyingUser: v.optional(
          v.pipe(UserSchema, v.description('Output only. The last user to modify the file.')),
        ),
        linkShareMetadata: v.optional(
          v.pipe(
            v.partial(
              v.object({
                securityUpdateEligible: v.pipe(
                  v.boolean(),
                  v.description('Output only. Whether the file is eligible for security update.'),
                ),
                securityUpdateEnabled: v.pipe(
                  v.boolean(),
                  v.description(
                    'Output only. Whether the security update is enabled for this file.',
                  ),
                ),
              }),
            ),
            v.description(
              'Contains details about the link URLs that clients are using to refer to this item.',
            ),
          ),
        ),
        md5Checksum: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The MD5 checksum for the content of the file. This is only applicable to files with binary content in Google Drive.',
            ),
          ),
        ),
        mimeType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The MIME type of the file. Google Drive attempts to automatically detect an appropriate value from uploaded content, if no value is provided. The value cannot be changed unless a new revision is uploaded. If a file is created with a Google Doc MIME type, the uploaded content is imported, if possible. The supported import formats are published in the About resource.',
            ),
          ),
        ),
        modifiedByMe: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Output only. Whether the file has been modified by this user.'),
          ),
        ),
        modifiedByMeTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The last time the file was modified by the user (RFC 3339 date-time).'),
          ),
        ),
        modifiedTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'he last time the file was modified by anyone (RFC 3339 date-time). Note that setting modifiedTime will also update modifiedByMeTime for the user.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the file. This is not necessarily unique within a folder. Note that for immutable items such as the top level folders of shared drives, My Drive root folder, and Application Data folder the name is constant.',
            ),
          ),
        ),
        originalFilename: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The original filename of the uploaded content if available, or else the original value of the `name` field. This is only available for files with binary content in Google Drive.',
            ),
          ),
        ),
        ownedByMe: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Whether the user owns the file. Not populated for items in shared drives.',
            ),
          ),
        ),
        owners: v.optional(
          v.pipe(
            v.array(UserSchema),
            v.description(
              "Output only. The owner of this file. Only certain legacy files may have more than one owner. This field isn't populated for items in shared drives.",
            ),
          ),
        ),
        parents: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "The IDs of the parent folders which contain the file. If not specified as part of a create request, the file is placed directly in the user's My Drive folder. If not specified as part of a copy request, the file inherits any discoverable parents of the source file. Update requests must use the `addParents` and `removeParents` parameters to modify the parents list.",
            ),
          ),
        ),
        permissionIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Output only. List of permission IDs for users with access to this file.',
            ),
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.array(PermissionSchema),
            v.description(
              'Output only. The full list of permissions for the file. This is only available if the requesting user can share the file. Not populated for items in shared drives.',
            ),
          ),
        ),
        properties: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'A collection of arbitrary key-value pairs which are visible to all apps.\nEntries with null values are cleared in update and copy requests.',
            ),
          ),
        ),
        quotaBytesUsed: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The number of storage quota bytes used by the file. This includes the head revision as well as previous revisions with `keepForever` enabled.',
            ),
          ),
        ),
        resourceKey: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. A key needed to access the item via a shared link.'),
          ),
        ),
        sha1Checksum: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The SHA1 checksum associated with this file, if available. This field is only populated for files with content stored in Google Drive; it is not populated for Docs Editors or shortcut files.',
            ),
          ),
        ),
        sha256Checksum: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The SHA256 checksum associated with this file, if available. This field is only populated for files with content stored in Google Drive; it is not populated for Docs Editors or shortcut files.',
            ),
          ),
        ),
        shared: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Whether the file has been shared. Not populated for items in shared drives.',
            ),
          ),
        ),
        sharedWithMeTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The time at which the file was shared with the user, if applicable (RFC 3339 date-time).',
            ),
          ),
        ),
        sharingUser: v.optional(
          v.pipe(
            UserSchema,
            v.description(
              'Output only. The user who shared the file with the requesting user, if applicable.',
            ),
          ),
        ),
        shortcutDetails: v.optional(
          v.pipe(
            v.partial(
              v.object({
                targetId: v.pipe(
                  v.string(),
                  v.description('The ID of the file that this shortcut points to.'),
                ),
                targetMimeType: v.pipe(
                  v.string(),
                  v.description(
                    "Output only. The MIME type of the file that this shortcut points to. The value of this field is a snapshot of the target's MIME type, captured when the shortcut is created.",
                  ),
                ),
                targetResourceKey: v.pipe(
                  v.string(),
                  v.description('Output only. The ResourceKey for the target file.'),
                ),
              }),
            ),
            v.description(
              'Shortcut file details. Only populated for shortcut files, which have the mimeType field set to `application/vnd.google-apps.shortcut`.',
            ),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. Size in bytes of blobs and first party editor files. Won't be populated for files that have no size, like shortcuts and folders.",
            ),
          ),
        ),
        spaces: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Output only. The list of spaces which contain the file. The currently supported values are 'drive', 'appDataFolder' and 'photos'.",
            ),
          ),
        ),
        starred: v.optional(
          v.pipe(v.boolean(), v.description('Whether the user has starred the file.')),
        ),
        teamDriveId: v.optional(
          v.pipe(
            v.string(),
            v.description('Deprecated: Output only. Use `driveId` instead.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        thumbnailLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. A short-lived link to the file's thumbnail, if available. Typically lasts on the order of hours. Only populated when the requesting app can access the file's content. If the file isn't shared publicly, the URL returned in `Files.thumbnailLink` must be fetched using a credentialed request.",
            ),
          ),
        ),
        thumbnailVersion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The thumbnail version for use in thumbnail cache invalidation.',
            ),
          ),
        ),
        trashed: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether the file has been trashed, either explicitly or from a trashed parent folder. Only the owner may trash a file, and other users cannot see files in the owner's trash.",
            ),
          ),
        ),
        trashedTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The time that the item was trashed (RFC 3339 date-time). Only populated for items in shared drives.',
            ),
          ),
        ),
        trashingUser: v.optional(
          v.pipe(
            UserSchema,
            v.description(
              'Output only. If the file has been explicitly trashed, the user who trashed it. Only populated for items in shared drives.',
            ),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. A monotonically increasing version number for the file. This reflects every change made to the file on the server, even those not visible to the user.',
            ),
          ),
        ),
        videoMediaMetadata: v.optional(
          v.pipe(
            v.partial(
              v.object({
                durationMillis: v.pipe(
                  v.string(),
                  v.description('Output only. The duration of the video in milliseconds.'),
                ),
                height: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description('Output only. The height of the video in pixels.'),
                ),
                width: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description('Output only. The width of the video in pixels.'),
                ),
              }),
            ),
            v.description(
              'Output only. Additional metadata about video media. This may not be available immediately upon upload.',
            ),
          ),
        ),
        viewedByMe: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Output only. Whether the file has been viewed by this user.'),
          ),
        ),
        viewedByMeTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The last time the file was viewed by the user (RFC 3339 date-time).'),
          ),
        ),
        viewersCanCopyContent: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Deprecated: Use `copyRequiresWriterPermission` instead.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        webContentLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. A link for downloading the content of the file in a browser. This is only available for files with binary content in Google Drive.',
            ),
          ),
        ),
        webViewLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. A link for opening the file in a relevant Google editor or viewer in a browser.',
            ),
          ),
        ),
        writersCanShare: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether users with only `writer` permission can modify the file's permissions. Not populated for items in shared drives.",
            ),
          ),
        ),
      }),
    )
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdExport: t.procedure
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
        fileId: v.string(),
        mimeType: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdListLabels: t.procedure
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
        fileId: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(LabelListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdModifyLabels: t.procedure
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
        fileId: v.string(),
        kind: v.optional(
          v.pipe(v.string(), v.description('This is always drive#modifyLabelsRequest.')),
        ),
        labelModifications: v.optional(
          v.pipe(
            v.array(LabelModificationSchema),
            v.description('The list of modifications to apply to the labels on the file.'),
          ),
        ),
      }),
    )
    .output(ModifyLabelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdPermissions: t.procedure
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
        fileId: v.string(),
        includePermissionsForView: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        pageToken: v.optional(v.string()),
        supportsAllDrives: v.optional(v.boolean()),
        supportsTeamDrives: v.optional(v.boolean()),
        useDomainAdminAccess: v.optional(v.boolean()),
      }),
    )
    .output(PermissionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdPermissions: t.procedure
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
        fileId: v.string(),
        emailMessage: v.optional(v.string()),
        enforceSingleParent: v.optional(v.boolean()),
        moveToNewOwnersRoot: v.optional(v.boolean()),
        sendNotificationEmail: v.optional(v.boolean()),
        supportsAllDrives: v.optional(v.boolean()),
        supportsTeamDrives: v.optional(v.boolean()),
        transferOwnership: v.optional(v.boolean()),
        useDomainAdminAccess: v.optional(v.boolean()),
        allowFileDiscovery: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the permission allows the file to be discovered through search. This is only applicable for permissions of type `domain` or `anyone`.',
            ),
          ),
        ),
        deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Whether the account associated with this permission has been deleted. This field only pertains to user and group permissions.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The "pretty" name of the value of the permission. The following is a list of examples for each type of permission: * `user` - User\'s full name, as defined for their Google account, such as "Joe Smith." * `group` - Name of the Google Group, such as "The Company Administrators." * `domain` - String domain name, such as "thecompany.com." * `anyone` - No `displayName` is present.',
            ),
          ),
        ),
        domain: v.optional(
          v.pipe(v.string(), v.description('The domain to which this permission refers.')),
        ),
        emailAddress: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The email address of the user or group to which this permission refers.',
            ),
          ),
        ),
        expirationTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The time at which this permission will expire (RFC 3339 date-time). Expiration times have the following restrictions: - They can only be set on user and group permissions - The time must be in the future - The time cannot be more than a year in the future',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The ID of this permission. This is a unique identifier for the grantee, and is published in User resources as `permissionId`. IDs should be treated as opaque values.',
            ),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'drive#permission'),
          v.description(
            'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#permission"`.',
          ),
        ),
        pendingOwner: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the account associated with this permission is a pending owner. Only populated for `user` type permissions for files that are not in a shared drive.',
            ),
          ),
        ),
        permissionDetails: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  inherited: v.pipe(
                    v.boolean(),
                    v.description(
                      'Output only. Whether this permission is inherited. This field is always populated. This is an output-only field.',
                    ),
                  ),
                  inheritedFrom: v.pipe(
                    v.string(),
                    v.description(
                      'Output only. The ID of the item from which this permission is inherited. This is an output-only field.',
                    ),
                  ),
                  permissionType: v.pipe(
                    v.string(),
                    v.description(
                      'Output only. The permission type for this user. While new values may be added in future, the following are currently possible: * `file` * `member`',
                    ),
                  ),
                  role: v.pipe(
                    v.string(),
                    v.description(
                      'Output only. The primary role for this user. While new values may be added in the future, the following are currently possible: * `organizer` * `fileOrganizer` * `writer` * `commenter` * `reader`',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'Output only. Details of whether the permissions on this shared drive item are inherited or directly on this item. This is an output-only field which is present only for shared drive items.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        photoLink: v.optional(
          v.pipe(
            v.string(),
            v.description("Output only. A link to the user's profile photo, if available."),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The role granted by this permission. While new values may be supported in the future, the following are currently allowed: * `owner` * `organizer` * `fileOrganizer` * `writer` * `commenter` * `reader`',
            ),
          ),
        ),
        teamDrivePermissionDetails: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  inherited: v.pipe(
                    v.boolean(),
                    v.description(
                      'Deprecated: Output only. Use `permissionDetails/inherited` instead.',
                    ),
                    v.metadata({ deprecated: true }),
                  ),
                  inheritedFrom: v.pipe(
                    v.string(),
                    v.description(
                      'Deprecated: Output only. Use `permissionDetails/inheritedFrom` instead.',
                    ),
                    v.metadata({ deprecated: true }),
                  ),
                  role: v.pipe(
                    v.string(),
                    v.description('Deprecated: Output only. Use `permissionDetails/role` instead.'),
                    v.metadata({ deprecated: true }),
                  ),
                  teamDrivePermissionType: v.pipe(
                    v.string(),
                    v.description(
                      'Deprecated: Output only. Use `permissionDetails/permissionType` instead.',
                    ),
                    v.metadata({ deprecated: true }),
                  ),
                }),
              ),
            ),
            v.description('Output only. Deprecated: Output only. Use `permissionDetails` instead.'),
            v.metadata({ deprecated: true, readOnly: true }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The type of the grantee. Valid values are: * `user` * `group` * `domain` * `anyone` When creating a permission, if `type` is `user` or `group`, you must provide an `emailAddress` for the user or group. When `type` is `domain`, you must provide a `domain`. There isn't extra information required for an `anyone` type.",
            ),
          ),
        ),
        view: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Indicates the view for this permission. Only populated for permissions that belong to a view. 'published' is the only supported value.",
            ),
          ),
        ),
      }),
    )
    .output(PermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdPermissionsPermissionId: t.procedure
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
        fileId: v.string(),
        permissionId: v.string(),
        supportsAllDrives: v.optional(v.boolean()),
        supportsTeamDrives: v.optional(v.boolean()),
        useDomainAdminAccess: v.optional(v.boolean()),
      }),
    )
    .output(PermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdPermissionsPermissionId: t.procedure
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
        fileId: v.string(),
        permissionId: v.string(),
        supportsAllDrives: v.optional(v.boolean()),
        supportsTeamDrives: v.optional(v.boolean()),
        useDomainAdminAccess: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFilesFileIdPermissionsPermissionId: t.procedure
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
        fileId: v.string(),
        permissionId: v.string(),
        removeExpiration: v.optional(v.boolean()),
        supportsAllDrives: v.optional(v.boolean()),
        supportsTeamDrives: v.optional(v.boolean()),
        transferOwnership: v.optional(v.boolean()),
        useDomainAdminAccess: v.optional(v.boolean()),
        allowFileDiscovery: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the permission allows the file to be discovered through search. This is only applicable for permissions of type `domain` or `anyone`.',
            ),
          ),
        ),
        deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Whether the account associated with this permission has been deleted. This field only pertains to user and group permissions.',
            ),
          ),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The "pretty" name of the value of the permission. The following is a list of examples for each type of permission: * `user` - User\'s full name, as defined for their Google account, such as "Joe Smith." * `group` - Name of the Google Group, such as "The Company Administrators." * `domain` - String domain name, such as "thecompany.com." * `anyone` - No `displayName` is present.',
            ),
          ),
        ),
        domain: v.optional(
          v.pipe(v.string(), v.description('The domain to which this permission refers.')),
        ),
        emailAddress: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The email address of the user or group to which this permission refers.',
            ),
          ),
        ),
        expirationTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The time at which this permission will expire (RFC 3339 date-time). Expiration times have the following restrictions: - They can only be set on user and group permissions - The time must be in the future - The time cannot be more than a year in the future',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The ID of this permission. This is a unique identifier for the grantee, and is published in User resources as `permissionId`. IDs should be treated as opaque values.',
            ),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'drive#permission'),
          v.description(
            'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#permission"`.',
          ),
        ),
        pendingOwner: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the account associated with this permission is a pending owner. Only populated for `user` type permissions for files that are not in a shared drive.',
            ),
          ),
        ),
        permissionDetails: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  inherited: v.pipe(
                    v.boolean(),
                    v.description(
                      'Output only. Whether this permission is inherited. This field is always populated. This is an output-only field.',
                    ),
                  ),
                  inheritedFrom: v.pipe(
                    v.string(),
                    v.description(
                      'Output only. The ID of the item from which this permission is inherited. This is an output-only field.',
                    ),
                  ),
                  permissionType: v.pipe(
                    v.string(),
                    v.description(
                      'Output only. The permission type for this user. While new values may be added in future, the following are currently possible: * `file` * `member`',
                    ),
                  ),
                  role: v.pipe(
                    v.string(),
                    v.description(
                      'Output only. The primary role for this user. While new values may be added in the future, the following are currently possible: * `organizer` * `fileOrganizer` * `writer` * `commenter` * `reader`',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'Output only. Details of whether the permissions on this shared drive item are inherited or directly on this item. This is an output-only field which is present only for shared drive items.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        photoLink: v.optional(
          v.pipe(
            v.string(),
            v.description("Output only. A link to the user's profile photo, if available."),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The role granted by this permission. While new values may be supported in the future, the following are currently allowed: * `owner` * `organizer` * `fileOrganizer` * `writer` * `commenter` * `reader`',
            ),
          ),
        ),
        teamDrivePermissionDetails: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  inherited: v.pipe(
                    v.boolean(),
                    v.description(
                      'Deprecated: Output only. Use `permissionDetails/inherited` instead.',
                    ),
                    v.metadata({ deprecated: true }),
                  ),
                  inheritedFrom: v.pipe(
                    v.string(),
                    v.description(
                      'Deprecated: Output only. Use `permissionDetails/inheritedFrom` instead.',
                    ),
                    v.metadata({ deprecated: true }),
                  ),
                  role: v.pipe(
                    v.string(),
                    v.description('Deprecated: Output only. Use `permissionDetails/role` instead.'),
                    v.metadata({ deprecated: true }),
                  ),
                  teamDrivePermissionType: v.pipe(
                    v.string(),
                    v.description(
                      'Deprecated: Output only. Use `permissionDetails/permissionType` instead.',
                    ),
                    v.metadata({ deprecated: true }),
                  ),
                }),
              ),
            ),
            v.description('Output only. Deprecated: Output only. Use `permissionDetails` instead.'),
            v.metadata({ deprecated: true, readOnly: true }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The type of the grantee. Valid values are: * `user` * `group` * `domain` * `anyone` When creating a permission, if `type` is `user` or `group`, you must provide an `emailAddress` for the user or group. When `type` is `domain`, you must provide a `domain`. There isn't extra information required for an `anyone` type.",
            ),
          ),
        ),
        view: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Indicates the view for this permission. Only populated for permissions that belong to a view. 'published' is the only supported value.",
            ),
          ),
        ),
      }),
    )
    .output(PermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdRevisions: t.procedure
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
        fileId: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(RevisionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesFileIdRevisionsRevisionId: t.procedure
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
        fileId: v.string(),
        revisionId: v.string(),
        acknowledgeAbuse: v.optional(v.boolean()),
      }),
    )
    .output(RevisionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesFileIdRevisionsRevisionId: t.procedure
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
        fileId: v.string(),
        revisionId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFilesFileIdRevisionsRevisionId: t.procedure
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
        fileId: v.string(),
        revisionId: v.string(),
        exportLinks: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Output only. Links for exporting Docs Editors files to specific formats.',
            ),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('Output only. The ID of the revision.'))),
        keepForever: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to keep this revision forever, even if it is no longer the head revision. If not set, the revision will be automatically purged 30 days after newer content is uploaded. This can be set on a maximum of 200 revisions for a file. This field is only applicable to files with binary content in Drive.',
            ),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'drive#revision'),
          v.description(
            'Output only. Identifies what kind of resource this is. Value: the fixed string `"drive#revision"`.',
          ),
        ),
        lastModifyingUser: v.optional(
          v.pipe(UserSchema, v.description('Output only. The last user to modify this revision.')),
        ),
        md5Checksum: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. The MD5 checksum of the revision's content. This is only applicable to files with binary content in Drive.",
            ),
          ),
        ),
        mimeType: v.optional(
          v.pipe(v.string(), v.description('Output only. The MIME type of the revision.')),
        ),
        modifiedTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The last time the revision was modified (RFC 3339 date-time).'),
          ),
        ),
        originalFilename: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The original filename used to create this revision. This is only applicable to files with binary content in Drive.',
            ),
          ),
        ),
        publishAuto: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether subsequent revisions will be automatically republished. This is only applicable to Docs Editors files.',
            ),
          ),
        ),
        published: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether this revision is published. This is only applicable to Docs Editors files.',
            ),
          ),
        ),
        publishedLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. A link to the published revision. This is only populated for Google Sites files.',
            ),
          ),
        ),
        publishedOutsideDomain: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether this revision is published outside the domain. This is only applicable to Docs Editors files.',
            ),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. The size of the revision's content in bytes. This is only applicable to files with binary content in Drive.",
            ),
          ),
        ),
      }),
    )
    .output(RevisionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilesFileIdWatch: t.procedure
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
        fileId: v.string(),
        acknowledgeAbuse: v.optional(v.boolean()),
        includeLabels: v.optional(v.string()),
        includePermissionsForView: v.optional(v.string()),
        supportsAllDrives: v.optional(v.boolean()),
        supportsTeamDrives: v.optional(v.boolean()),
        address: v.optional(
          v.pipe(
            v.string(),
            v.description('The address where notifications are delivered for this channel.'),
          ),
        ),
        expiration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('A UUID or similar unique string that identifies this channel.'),
          ),
        ),
        kind: v.pipe(
          v.optional(v.string(), 'api#channel'),
          v.description(
            'Identifies this as a notification channel used to watch for changes to a resource, which is `api#channel`.',
          ),
        ),
        params: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Additional parameters controlling delivery channel behavior. Optional.'),
          ),
        ),
        payload: v.optional(
          v.pipe(
            v.boolean(),
            v.description('A Boolean value to indicate whether payload is wanted. Optional.'),
          ),
        ),
        resourceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
            ),
          ),
        ),
        resourceUri: v.optional(
          v.pipe(
            v.string(),
            v.description('A version-specific identifier for the watched resource.'),
          ),
        ),
        token: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The type of delivery mechanism used for this channel. Valid values are "web_hook" or "webhook".',
            ),
          ),
        ),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
