import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const getFiles = os
  .route({
    method: 'GET',
    path: '/files',
    tags: ['files'],
    description: 'Lists or searches files.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'corpora?': type('string'),
      'corpus?': type("'domain' | 'user'"),
      'driveId?': type('string'),
      'includeItemsFromAllDrives?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'includeLabels?': type('string'),
      'includePermissionsForView?': type('string'),
      'includeTeamDriveItems?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'orderBy?': type('string'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'pageToken?': type('string'),
      'q?': type('string'),
      'spaces?': type('string'),
      'supportsAllDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'supportsTeamDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'teamDriveId?': type('string'),
    }),
  )
  .output(FileListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFiles = os
  .route({
    method: 'POST',
    path: '/files',
    tags: ['files'],
    description: 'Creates a file.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'enforceSingleParent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ignoreDefaultVisibility?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'includeLabels?': type('string'),
      'includePermissionsForView?': type('string'),
      'keepRevisionForever?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ocrLanguage?': type('string'),
      'supportsAllDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'supportsTeamDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'useContentAsIndexableText?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesGenerateIds = os
  .route({
    method: 'GET',
    path: '/files/generateIds',
    tags: ['files'],
    description: 'Generates a set of file IDs which can be provided in create or copy requests.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'space?': type('string'),
      'type?': type('string'),
    }),
  )
  .output(GeneratedIdsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFilesTrash = os
  .route({
    method: 'DELETE',
    path: '/files/trash',
    tags: ['files'],
    description: "Permanently deletes all of the user's trashed files.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'driveId?': type('string'),
      'enforceSingleParent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesFileId = os
  .route({
    method: 'GET',
    path: '/files/{fileId}',
    tags: ['files'],
    description: "Gets a file's metadata or content by ID.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      fileId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'acknowledgeAbuse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeLabels?': type('string'),
      'includePermissionsForView?': type('string'),
      'supportsAllDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'supportsTeamDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFilesFileId = os
  .route({
    method: 'DELETE',
    path: '/files/{fileId}',
    tags: ['files'],
    description:
      'Permanently deletes a file owned by the user without moving it to the trash. If the file belongs to a shared drive the user must be an organizer on the parent. If the target is a folder, all descendants owned by the user are also deleted.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      fileId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'enforceSingleParent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'supportsAllDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'supportsTeamDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFilesFileId = os
  .route({
    method: 'PATCH',
    path: '/files/{fileId}',
    tags: ['files'],
    description:
      "Updates a file's metadata and/or content. When calling this method, only populate fields in the request that you want to modify. When updating fields, some fields might change automatically, such as modifiedDate. This method supports patch semantics.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      fileId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'addParents?': type('string'),
      'enforceSingleParent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeLabels?': type('string'),
      'includePermissionsForView?': type('string'),
      'keepRevisionForever?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ocrLanguage?': type('string'),
      'removeParents?': type('string'),
      'supportsAllDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'supportsTeamDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'useContentAsIndexableText?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesFileIdComments = os
  .route({
    method: 'GET',
    path: '/files/{fileId}/comments',
    tags: ['comments'],
    description: "Lists a file's comments.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      fileId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'pageToken?': type('string'),
      'startModifiedTime?': type('string'),
    }),
  )
  .output(CommentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFilesFileIdComments = os
  .route({
    method: 'POST',
    path: '/files/{fileId}/comments',
    tags: ['comments'],
    description: 'Creates a comment on a file.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      fileId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'anchor?': type('string').describe(
        'A region of the document represented as a JSON string. For details on defining anchor properties, refer to  Add comments and replies.',
      ),
      'author?': UserSchema,
      'content?': type('string').describe(
        'The plain text content of the comment. This field is used for setting the content, while htmlContent should be displayed.',
      ),
      'createdTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time at which the comment was created (RFC 3339 date-time).'),
      'deleted?': type('boolean').describe(
        'Whether the comment has been deleted. A deleted comment has no content.',
      ),
      'htmlContent?': type('string').describe('The content of the comment with HTML formatting.'),
      'id?': type('string').describe('The ID of the comment.'),
      'kind?': type('string').describe(
        'Identifies what kind of resource this is. Value: the fixed string "drive#comment".',
      ),
      'modifiedTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The last time the comment or any of its replies was modified (RFC 3339 date-time).',
      ),
      'quotedFileContent?': type({
        'mimeType?': type('string').describe('The MIME type of the quoted content.'),
        'value?': type('string').describe(
          'The quoted content itself. This is interpreted as plain text if set through the API.',
        ),
      }).describe(
        'The file content to which the comment refers, typically within the anchor region. For a text file, for example, this would be the text at the location of the comment.',
      ),
      'replies?': type(ReplySchema)
        .array()
        .describe('The full list of replies to the comment in chronological order.'),
      'resolved?': type('boolean').describe(
        'Whether the comment has been resolved by one of its replies.',
      ),
    }),
  )
  .output(CommentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesFileIdCommentsCommentId = os
  .route({
    method: 'GET',
    path: '/files/{fileId}/comments/{commentId}',
    tags: ['comments'],
    description: 'Gets a comment by ID.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      fileId: type('string'),
      commentId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(CommentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFilesFileIdCommentsCommentId = os
  .route({
    method: 'DELETE',
    path: '/files/{fileId}/comments/{commentId}',
    tags: ['comments'],
    description: 'Deletes a comment.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      fileId: type('string'),
      commentId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFilesFileIdCommentsCommentId = os
  .route({
    method: 'PATCH',
    path: '/files/{fileId}/comments/{commentId}',
    tags: ['comments'],
    description: 'Updates a comment with patch semantics.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      fileId: type('string'),
      commentId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'anchor?': type('string').describe(
        'A region of the document represented as a JSON string. For details on defining anchor properties, refer to  Add comments and replies.',
      ),
      'author?': UserSchema,
      'content?': type('string').describe(
        'The plain text content of the comment. This field is used for setting the content, while htmlContent should be displayed.',
      ),
      'createdTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time at which the comment was created (RFC 3339 date-time).'),
      'deleted?': type('boolean').describe(
        'Whether the comment has been deleted. A deleted comment has no content.',
      ),
      'htmlContent?': type('string').describe('The content of the comment with HTML formatting.'),
      'id?': type('string').describe('The ID of the comment.'),
      'kind?': type('string').describe(
        'Identifies what kind of resource this is. Value: the fixed string "drive#comment".',
      ),
      'modifiedTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The last time the comment or any of its replies was modified (RFC 3339 date-time).',
      ),
      'quotedFileContent?': type({
        'mimeType?': type('string').describe('The MIME type of the quoted content.'),
        'value?': type('string').describe(
          'The quoted content itself. This is interpreted as plain text if set through the API.',
        ),
      }).describe(
        'The file content to which the comment refers, typically within the anchor region. For a text file, for example, this would be the text at the location of the comment.',
      ),
      'replies?': type(ReplySchema)
        .array()
        .describe('The full list of replies to the comment in chronological order.'),
      'resolved?': type('boolean').describe(
        'Whether the comment has been resolved by one of its replies.',
      ),
    }),
  )
  .output(CommentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesFileIdCommentsCommentIdReplies = os
  .route({
    method: 'GET',
    path: '/files/{fileId}/comments/{commentId}/replies',
    tags: ['replies'],
    description: "Lists a comment's replies.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      fileId: type('string'),
      commentId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'pageToken?': type('string'),
    }),
  )
  .output(ReplyListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFilesFileIdCommentsCommentIdReplies = os
  .route({
    method: 'POST',
    path: '/files/{fileId}/comments/{commentId}/replies',
    tags: ['replies'],
    description: 'Creates a reply to a comment.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      fileId: type('string'),
      commentId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'action?': type('string').describe(
        'The action the reply performed to the parent comment. Valid values are:  \n- resolve \n- reopen',
      ),
      'author?': UserSchema,
      'content?': type('string').describe(
        'The plain text content of the reply. This field is used for setting the content, while htmlContent should be displayed. This is required on creates if no action is specified.',
      ),
      'createdTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time at which the reply was created (RFC 3339 date-time).'),
      'deleted?': type('boolean').describe(
        'Whether the reply has been deleted. A deleted reply has no content.',
      ),
      'htmlContent?': type('string').describe('The content of the reply with HTML formatting.'),
      'id?': type('string').describe('The ID of the reply.'),
      'kind?': type('string').describe(
        'Identifies what kind of resource this is. Value: the fixed string "drive#reply".',
      ),
      'modifiedTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The last time the reply was modified (RFC 3339 date-time).'),
    }),
  )
  .output(ReplySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesFileIdCommentsCommentIdRepliesReplyId = os
  .route({
    method: 'GET',
    path: '/files/{fileId}/comments/{commentId}/replies/{replyId}',
    tags: ['replies'],
    description: 'Gets a reply by ID.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      fileId: type('string'),
      commentId: type('string'),
      replyId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'includeDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(ReplySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFilesFileIdCommentsCommentIdRepliesReplyId = os
  .route({
    method: 'DELETE',
    path: '/files/{fileId}/comments/{commentId}/replies/{replyId}',
    tags: ['replies'],
    description: 'Deletes a reply.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      fileId: type('string'),
      commentId: type('string'),
      replyId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFilesFileIdCommentsCommentIdRepliesReplyId = os
  .route({
    method: 'PATCH',
    path: '/files/{fileId}/comments/{commentId}/replies/{replyId}',
    tags: ['replies'],
    description: 'Updates a reply with patch semantics.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      fileId: type('string'),
      commentId: type('string'),
      replyId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'action?': type('string').describe(
        'The action the reply performed to the parent comment. Valid values are:  \n- resolve \n- reopen',
      ),
      'author?': UserSchema,
      'content?': type('string').describe(
        'The plain text content of the reply. This field is used for setting the content, while htmlContent should be displayed. This is required on creates if no action is specified.',
      ),
      'createdTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time at which the reply was created (RFC 3339 date-time).'),
      'deleted?': type('boolean').describe(
        'Whether the reply has been deleted. A deleted reply has no content.',
      ),
      'htmlContent?': type('string').describe('The content of the reply with HTML formatting.'),
      'id?': type('string').describe('The ID of the reply.'),
      'kind?': type('string').describe(
        'Identifies what kind of resource this is. Value: the fixed string "drive#reply".',
      ),
      'modifiedTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The last time the reply was modified (RFC 3339 date-time).'),
    }),
  )
  .output(ReplySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFilesFileIdCopy = os
  .route({
    method: 'POST',
    path: '/files/{fileId}/copy',
    tags: ['files'],
    description:
      'Creates a copy of a file and applies any requested updates with patch semantics. Folders cannot be copied.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      fileId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'enforceSingleParent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ignoreDefaultVisibility?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'includeLabels?': type('string'),
      'includePermissionsForView?': type('string'),
      'keepRevisionForever?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ocrLanguage?': type('string'),
      'supportsAllDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'supportsTeamDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'appProperties?': type({ '[string]': 'string' }).describe(
        'A collection of arbitrary key-value pairs that are private to the requesting app.\nEntries with null values are cleared in update and copy requests. These properties can only be retrieved using an authenticated request. An authenticated request uses an access token obtained with an OAuth 2 client ID. You cannot use an API key to retrieve private properties.',
      ),
      'capabilities?': type({
        'canAcceptOwnership?': type('boolean').describe(
          'Whether the current user is the pending owner of the file. Not populated for shared drive files.',
        ),
        'canAddChildren?': type('boolean').describe(
          "Whether the current user can add children to this folder. This is always false when the item isn't a folder.",
        ),
        'canAddFolderFromAnotherDrive?': type('boolean').describe(
          "Whether the current user can add a folder from another drive (different shared drive or My Drive) to this folder. This is false when the item isn't a folder. Only populated for items in shared drives.",
        ),
        'canAddMyDriveParent?': type('boolean').describe(
          'Whether the current user can add a parent for the item without removing an existing parent in the same request. Not populated for shared drive files.',
        ),
        'canChangeCopyRequiresWriterPermission?': type('boolean').describe(
          'Whether the current user can change the copyRequiresWriterPermission restriction of this file.',
        ),
        'canChangeSecurityUpdateEnabled?': type('boolean').describe(
          'Whether the current user can change the securityUpdateEnabled field on link share metadata.',
        ),
        'canChangeViewersCanCopyContent?': type('boolean').describe('Deprecated'),
        'canComment?': type('boolean').describe(
          'Whether the current user can comment on this file.',
        ),
        'canCopy?': type('boolean').describe(
          "Whether the current user can copy this file. For an item in a shared drive, whether the current user can copy non-folder descendants of this item, or this item itself if it's not a folder.",
        ),
        'canDelete?': type('boolean').describe('Whether the current user can delete this file.'),
        'canDeleteChildren?': type('boolean').describe(
          "Whether the current user can delete children of this folder. This is false when the item isn't a folder. Only populated for items in shared drives.",
        ),
        'canDownload?': type('boolean').describe(
          'Whether the current user can download this file.',
        ),
        'canEdit?': type('boolean').describe(
          'Whether the current user can edit this file. Other factors might limit the type of changes a user can make to a file. For example, see canChangeCopyRequiresWriterPermission or canModifyContent.',
        ),
        'canListChildren?': type('boolean').describe(
          "Whether the current user can list the children of this folder. This is always false when the item isn't a folder.",
        ),
        'canModifyContent?': type('boolean').describe(
          'Whether the current user can modify the content of this file.',
        ),
        'canModifyContentRestriction?': type('boolean').describe(
          'Whether the current user can modify restrictions on content of this file.',
        ),
        'canModifyLabels?': type('boolean').describe(
          'Whether the current user can modify the labels on this file.',
        ),
        'canMoveChildrenOutOfDrive?': type('boolean').describe(
          "Whether the current user can move children of this folder outside of the shared drive. This is false when the item isn't a folder. Only populated for items in shared drives.",
        ),
        'canMoveChildrenOutOfTeamDrive?': type('boolean').describe(
          'Deprecated - use canMoveChildrenOutOfDrive instead.',
        ),
        'canMoveChildrenWithinDrive?': type('boolean').describe(
          "Whether the current user can move children of this folder within this shared drive or My Drive. This is false when the item isn't a folder. Note that a request to move the child might still fail depending on the current user's access to the child and to the destination folder.",
        ),
        'canMoveChildrenWithinTeamDrive?': type('boolean').describe(
          'Deprecated - use canMoveChildrenWithinDrive instead.',
        ),
        'canMoveItemIntoTeamDrive?': type('boolean').describe(
          'Deprecated - use canMoveItemOutOfDrive instead.',
        ),
        'canMoveItemOutOfDrive?': type('boolean').describe(
          "Whether the current user can move this item outside of this shared drive or My Drive by changing its parent. Note that a request to change the parent of the item might still fail depending on the new parent that's being added.",
        ),
        'canMoveItemOutOfTeamDrive?': type('boolean').describe(
          'Deprecated - use canMoveItemOutOfDrive instead.',
        ),
        'canMoveItemWithinDrive?': type('boolean').describe(
          "Whether the current user can move this item within this shared drive or My Drive. Note that a request to change the parent of the item might still fail depending on the new parent that's being added and the parent that's being removed.",
        ),
        'canMoveItemWithinTeamDrive?': type('boolean').describe(
          'Deprecated - use canMoveItemWithinDrive instead.',
        ),
        'canMoveTeamDriveItem?': type('boolean').describe(
          'Deprecated - use canMoveItemWithinDrive or canMoveItemOutOfDrive instead.',
        ),
        'canReadDrive?': type('boolean').describe(
          'Whether the current user can read the shared drive to which this file belongs. Only populated for items in shared drives.',
        ),
        'canReadLabels?': type('boolean').describe(
          'Whether the current user can read the labels on this file.',
        ),
        'canReadRevisions?': type('boolean').describe(
          "Whether the current user can read the revisions resource of this file. For a shared drive item, whether revisions of non-folder descendants of this item, or this item itself if it's not a folder, can be read.",
        ),
        'canReadTeamDrive?': type('boolean').describe('Deprecated - use canReadDrive instead.'),
        'canRemoveChildren?': type('boolean').describe(
          "Whether the current user can remove children from this folder. This is always false when the item isn't a folder. For a folder in a shared drive, use canDeleteChildren or canTrashChildren instead.",
        ),
        'canRemoveMyDriveParent?': type('boolean').describe(
          'Whether the current user can remove a parent from the item without adding another parent in the same request. Not populated for shared drive files.',
        ),
        'canRename?': type('boolean').describe('Whether the current user can rename this file.'),
        'canShare?': type('boolean').describe(
          'Whether the current user can modify the sharing settings for this file.',
        ),
        'canTrash?': type('boolean').describe(
          'Whether the current user can move this file to trash.',
        ),
        'canTrashChildren?': type('boolean').describe(
          "Whether the current user can trash children of this folder. This is false when the item isn't a folder. Only populated for items in shared drives.",
        ),
        'canUntrash?': type('boolean').describe(
          'Whether the current user can restore this file from trash.',
        ),
      }).describe(
        'Capabilities the current user has on this file. Each capability corresponds to a fine-grained action that a user can take.',
      ),
      'contentHints?': type({
        'indexableText?': type('string').describe(
          'Text to be indexed for the file to improve fullText queries. This is limited to 128 KB in length and might contain HTML elements. For more information, see Manage file metadata.',
        ),
        'thumbnail?': type({
          'image?': type('string').describe(
            'The thumbnail data encoded with URL-safe Base64 (RFC 4648 section 5).',
          ),
          'mimeType?': type('string').describe('The MIME type of the thumbnail.'),
        }).describe(
          'A thumbnail for the file. This will only be used if Google Drive cannot generate a standard thumbnail.',
        ),
      }).describe(
        'Additional information about the content of the file. These fields are never populated in responses.',
      ),
      'contentRestrictions?': type(ContentRestrictionSchema)
        .array()
        .describe(
          'Restrictions for accessing the content of the file. Only populated if such a restriction exists.',
        ),
      'copyRequiresWriterPermission?': type('boolean').describe(
        'Whether the options to copy, print, or download this file, should be disabled for readers and commenters.',
      ),
      'createdTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time at which the file was created (RFC 3339 date-time).'),
      'description?': type('string').describe('A short description of the file.'),
      'driveId?': type('string').describe(
        'ID of the shared drive the file resides in. Only populated for items in shared drives.',
      ),
      'explicitlyTrashed?': type('boolean').describe(
        'Whether the file has been explicitly trashed, as opposed to recursively trashed from a parent folder.',
      ),
      'exportLinks?': type({
        '[string]': type('string').describe('A mapping from export format to URL'),
      }).describe('Links for exporting Docs Editors files to specific formats.'),
      'fileExtension?': type('string').describe(
        'The final component of fullFileExtension. This is only available for files with binary content in Google Drive.',
      ),
      'folderColorRgb?': type('string').describe(
        'The color for a folder or shortcut to a folder as an RGB hex string. The supported colors are published in the folderColorPalette field of the About resource.\nIf an unsupported color is specified, the closest color in the palette will be used instead.',
      ),
      'fullFileExtension?': type('string').describe(
        'The full file extension extracted from the name field. Can contain multiple concatenated extensions, such as "tar.gz". This is only available for files with binary content in Google Drive.\nThis is automatically updated when the name field changes, however it\'s not cleared if the new name does not contain a valid extension.',
      ),
      'hasAugmentedPermissions?': type('boolean').describe(
        'Whether there are permissions directly on this file. This field is only populated for items in shared drives.',
      ),
      'hasThumbnail?': type('boolean').describe(
        'Whether this file has a thumbnail. This does not indicate whether the requesting app has access to the thumbnail. To check access, look for the presence of the thumbnailLink field.',
      ),
      'headRevisionId?': type('string').describe(
        "The ID of the file's head revision. This is only available for files with binary content in Google Drive.",
      ),
      'iconLink?': type('string').describe("A static, unauthenticated link to the file's icon."),
      'id?': type('string').describe('The ID of the file.'),
      'imageMediaMetadata?': type({
        'aperture?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The aperture used to create the photo (f-number).'),
        'cameraMake?': type('string').describe('The make of the camera used to create the photo.'),
        'cameraModel?': type('string').describe(
          'The model of the camera used to create the photo.',
        ),
        'colorSpace?': type('string').describe('The color space of the photo.'),
        'exposureBias?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The exposure bias of the photo (APEX value).'),
        'exposureMode?': type('string').describe('The exposure mode used to create the photo.'),
        'exposureTime?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The length of the exposure, in seconds.'),
        'flashUsed?': type('boolean').describe('Whether a flash was used to create the photo.'),
        'focalLength?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('The focal length used to create the photo, in millimeters.'),
        'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The height of the image in pixels.',
        ),
        'isoSpeed?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The ISO speed used to create the photo.',
        ),
        'lens?': type('string').describe('The lens used to create the photo.'),
        'location?': type({
          'altitude?': type('number').describe('The altitude stored in the image.'),
          'latitude?': type('number').describe('The latitude stored in the image.'),
          'longitude?': type('number').describe('The longitude stored in the image.'),
        }).describe('Geographic location information stored in the image.'),
        'maxApertureValue?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe(
            'The smallest f-number of the lens at the focal length used to create the photo (APEX value).',
          ),
        'meteringMode?': type('string').describe('The metering mode used to create the photo.'),
        'rotation?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          "The number of clockwise 90-degree rotations applied from the image's original orientation.",
        ),
        'sensor?': type('string').describe('The type of sensor used to create the photo.'),
        'subjectDistance?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The distance to the subject of the photo, in meters.'),
        'time?': type('string').describe('The date and time the photo was taken (EXIF DateTime).'),
        'whiteBalance?': type('string').describe(
          'The white balance mode used to create the photo.',
        ),
        'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The width of the image in pixels.',
        ),
      }).describe('Additional metadata about image media, if available.'),
      'isAppAuthorized?': type('boolean').describe(
        'Whether the requesting app created or opened the file.',
      ),
      'kind?': type('string').describe(
        'Identifies what kind of resource this is. Value: the fixed string "drive#file".',
      ),
      'labelInfo?': type({
        'labels?': type(LabelSchema)
          .array()
          .describe(
            'The set of labels on the file as requested by the label IDs in the includeLabels parameter. By default, no labels are returned.',
          ),
      }).describe('An overview of the labels on the file.'),
      'lastModifyingUser?': UserSchema,
      'linkShareMetadata?': type({
        'securityUpdateEligible?': type('boolean').describe(
          'Whether the file is eligible for security update.',
        ),
        'securityUpdateEnabled?': type('boolean').describe(
          'Whether the security update is enabled for this file.',
        ),
      }).describe(
        'Contains details about the link URLs that clients are using to refer to this item.',
      ),
      'md5Checksum?': type('string').describe(
        'The MD5 checksum for the content of the file. This is only applicable to files with binary content in Google Drive.',
      ),
      'mimeType?': type('string').describe(
        'The MIME type of the file.\nGoogle Drive will attempt to automatically detect an appropriate value from uploaded content if no value is provided. The value cannot be changed unless a new revision is uploaded.\nIf a file is created with a Google Doc MIME type, the uploaded content will be imported if possible. The supported import formats are published in the About resource.',
      ),
      'modifiedByMe?': type('boolean').describe('Whether this user has modified the file.'),
      'modifiedByMeTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The last time the user modified the file (RFC 3339 date-time).'),
      'modifiedTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The last time anyone modified the file (RFC 3339 date-time).\nNote that setting modifiedTime will also update modifiedByMeTime for the user.',
      ),
      'name?': type('string').describe(
        "The name of the file. This isn't necessarily unique within a folder. Note that for immutable items such as the top-level folders of shared drives, My Drive root folder, and Application Data folder the name is constant.",
      ),
      'originalFilename?': type('string').describe(
        'The original filename of the uploaded content if available, or else the original value of the name field. This is only available for files with binary content in Google Drive.',
      ),
      'ownedByMe?': type('boolean').describe(
        'Whether the user owns the file. Not populated for items in shared drives.',
      ),
      'owners?': type(UserSchema)
        .array()
        .describe(
          "The owner of this file. Only certain legacy files might have more than one owner. This field isn't populated for items in shared drives.",
        ),
      'parents?': type('string[]').describe(
        "The IDs of the parent folders that contain the file.\nIf not specified as part of a create request, the file will be placed directly in the user's My Drive folder. If not specified as part of a copy request, the file will inherit any discoverable parents of the source file. Update requests must use the addParents and removeParents parameters to modify the parents list.",
      ),
      'permissionIds?': type('string[]').describe(
        'List of permission IDs for users with access to this file.',
      ),
      'permissions?': type(PermissionSchema)
        .array()
        .describe(
          'The full list of permissions for the file. This is only available if the requesting user can share the file. Not populated for items in shared drives.',
        ),
      'properties?': type({ '[string]': 'string' }).describe(
        'A collection of arbitrary key-value pairs that are visible to all apps.\nEntries with null values are cleared in update and copy requests.',
      ),
      'quotaBytesUsed?': type('string').describe(
        'The number of storage quota bytes used by the file. This includes the head revision as well as previous revisions with keepForever enabled.',
      ),
      'resourceKey?': type('string').describe('A key needed to access the item via a shared link.'),
      'sha1Checksum?': type('string').describe(
        "The SHA1 checksum associated with this file, if available. This field is only populated for files with content stored in Google Drive; it's not populated for Docs Editors or shortcut files.",
      ),
      'sha256Checksum?': type('string').describe(
        "The SHA256 checksum associated with this file, if available. This field is only populated for files with content stored in Google Drive; it's not populated for Docs Editors or shortcut files.",
      ),
      'shared?': type('boolean').describe(
        'Whether the file has been shared. Not populated for items in shared drives.',
      ),
      'sharedWithMeTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The time at which the file was shared with the user, if applicable (RFC 3339 date-time).',
      ),
      'sharingUser?': UserSchema,
      'shortcutDetails?': type({
        'targetId?': type('string').describe('The ID of the file that this shortcut points to.'),
        'targetMimeType?': type('string').describe(
          "The MIME type of the file that this shortcut points to. The value of this field is a snapshot of the target's MIME type, captured when the shortcut is created.",
        ),
        'targetResourceKey?': type('string').describe('The ResourceKey for the target file.'),
      }).describe(
        'Shortcut file details. Only populated for shortcut files, which have the mimeType field set to application/vnd.google-apps.shortcut.',
      ),
      'size?': type('string').describe(
        "The size of the file's content in bytes. This field is populated for files with binary content stored in Google Drive and for Docs Editors files; it's not populated for shortcuts or folders.",
      ),
      'spaces?': type('string[]').describe(
        "The list of spaces that contain the file. The currently supported values are 'drive', 'appDataFolder' and 'photos'.",
      ),
      'starred?': type('boolean').describe('Whether the user has starred the file.'),
      'teamDriveId?': type('string').describe('Deprecated - use driveId instead.'),
      'thumbnailLink?': type('string').describe(
        "A short-lived link to the file's thumbnail, if available. Typically lasts on the order of hours. Only populated when the requesting app can access the file's content. If the file isn't shared publicly, the URL returned in Files.thumbnailLink must be fetched using a credentialed request.",
      ),
      'thumbnailVersion?': type('string').describe(
        'The thumbnail version for use in thumbnail cache invalidation.',
      ),
      'trashed?': type('boolean').describe(
        'Whether the file has been trashed, either explicitly or from a trashed parent folder. Only the owner can trash a file. The trashed item is excluded from all files.list responses returned for any user who does not own the file. However, all users with access to the file can see the trashed item metadata in an API response. All users with access can copy, download, export, and share the file.',
      ),
      'trashedTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The time that the item was trashed (RFC 3339 date-time). Only populated for items in shared drives.',
      ),
      'trashingUser?': UserSchema,
      'version?': type('string').describe(
        'A monotonically increasing version number for the file. This reflects every change made to the file on the server, even those not visible to the user.',
      ),
      'videoMediaMetadata?': type({
        'durationMillis?': type('string').describe('The duration of the video in milliseconds.'),
        'height?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The height of the video in pixels.',
        ),
        'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The width of the video in pixels.',
        ),
      }).describe(
        'Additional metadata about video media. This might not be available immediately upon upload.',
      ),
      'viewedByMe?': type('boolean').describe('Whether this user has viewed the file.'),
      'viewedByMeTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The last time the user viewed the file (RFC 3339 date-time).'),
      'viewersCanCopyContent?': type('boolean').describe(
        'Deprecated - use copyRequiresWriterPermission instead.',
      ),
      'webContentLink?': type('string').describe(
        'A link for downloading the content of the file in a browser. This is only available for files with binary content in Google Drive.',
      ),
      'webViewLink?': type('string').describe(
        'A link for opening the file in a relevant Google editor or viewer in a browser.',
      ),
      'writersCanShare?': type('boolean').describe(
        "Whether users with only writer permission can modify the file's permissions. Not populated for items in shared drives.",
      ),
    }),
  )
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesFileIdExport = os
  .route({
    method: 'GET',
    path: '/files/{fileId}/export',
    tags: ['files'],
    description:
      'Exports a Google Workspace document to the requested MIME type and returns exported byte content. Note that the exported content is limited to 10MB.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      fileId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      mimeType: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesFileIdListLabels = os
  .route({
    method: 'GET',
    path: '/files/{fileId}/listLabels',
    tags: ['files'],
    description: 'Lists the labels on a file.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      fileId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'pageToken?': type('string'),
    }),
  )
  .output(LabelListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFilesFileIdModifyLabels = os
  .route({
    method: 'POST',
    path: '/files/{fileId}/modifyLabels',
    tags: ['files'],
    description: 'Modifies the set of labels on a file.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      fileId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'kind?': type('string').describe('This is always drive#modifyLabelsRequest'),
      'labelModifications?': type(LabelModificationSchema)
        .array()
        .describe('The list of modifications to apply to the labels on the file.'),
    }),
  )
  .output(ModifyLabelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesFileIdPermissions = os
  .route({
    method: 'GET',
    path: '/files/{fileId}/permissions',
    tags: ['permissions'],
    description: "Lists a file's or shared drive's permissions.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      fileId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'includePermissionsForView?': type('string'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'pageToken?': type('string'),
      'supportsAllDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'supportsTeamDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'useDomainAdminAccess?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(PermissionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFilesFileIdPermissions = os
  .route({
    method: 'POST',
    path: '/files/{fileId}/permissions',
    tags: ['permissions'],
    description:
      'Creates a permission for a file or shared drive. For more information on creating permissions, see Share files, folders & drives.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      fileId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'emailMessage?': type('string'),
      'enforceSingleParent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'moveToNewOwnersRoot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sendNotificationEmail?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'supportsAllDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'supportsTeamDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'transferOwnership?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'useDomainAdminAccess?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'allowFileDiscovery?': type('boolean').describe(
        'Whether the permission allows the file to be discovered through search. This is only applicable for permissions of type domain or anyone.',
      ),
      'deleted?': type('boolean').describe(
        'Whether the account associated with this permission has been deleted. This field only pertains to user and group permissions.',
      ),
      'displayName?': type('string').describe(
        'The "pretty" name of the value of the permission. The following is a list of examples for each type of permission:  \n- user - User\'s full name, as defined for their Google Account, such as "Joe Smith." \n- group - Name of the Google Group, such as "The Company Administrators." \n- domain - String domain name, such as "your-company.com." \n- anyone - No displayName is present.',
      ),
      'domain?': type('string').describe(
        'The domain to which this permission refers. The following options are currently allowed:  \n- The entire domain, such as "your-company.com." \n- A target audience, such as "ID.audience.googledomains.com."',
      ),
      'emailAddress?': type('string').describe(
        'The email address of the user or group to which this permission refers.',
      ),
      'expirationTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The time at which this permission will expire (RFC 3339 date-time). Expiration times have the following restrictions:  \n- They cannot be set on shared drive items. \n- They can only be set on user and group permissions. \n- The time must be in the future. \n- The time cannot be more than one year in the future.',
      ),
      'id?': type('string').describe(
        'The ID of this permission. This is a unique identifier for the grantee, and is published in User resources as permissionId. IDs should be treated as opaque values.',
      ),
      'kind?': type('string').describe(
        'Identifies what kind of resource this is. Value: the fixed string "drive#permission".',
      ),
      'pendingOwner?': type('boolean').describe(
        "Whether the account associated with this permission is a pending owner. Only populated for user type permissions for files that aren't in a shared drive.",
      ),
      'permissionDetails?': type(
        type({
          'inherited?': type('boolean').describe(
            'Whether this permission is inherited. This field is always populated. This is an output-only field.',
          ),
          'inheritedFrom?': type('string').describe(
            'The ID of the item from which this permission is inherited. This is an output-only field.',
          ),
          'permissionType?': type('string').describe(
            'The permission type for this user. While new values may be added in future, the following are currently allowed:  \n- file \n- member',
          ),
          'role?': type('string').describe(
            'The primary role for this user. While new values may be added in the future, the following are currently allowed:  \n- organizer \n- fileOrganizer \n- writer \n- commenter \n- reader',
          ),
        }),
      )
        .array()
        .describe(
          "Details of whether the permissions on this shared drive item are inherited or are directly on this item. This is an output-only field that's present only for shared drive items.",
        ),
      'photoLink?': type('string').describe("A link to the user's profile photo, if available."),
      'role?': type('string').describe(
        'The role granted by this permission. While new values may be supported in the future, the following are currently allowed:  \n- owner \n- organizer \n- fileOrganizer \n- writer \n- commenter \n- reader',
      ),
      'teamDrivePermissionDetails?': type(
        type({
          'inherited?': type('boolean').describe(
            'Deprecated - use permissionDetails/inherited instead.',
          ),
          'inheritedFrom?': type('string').describe(
            'Deprecated - use permissionDetails/inheritedFrom instead.',
          ),
          'role?': type('string').describe('Deprecated - use permissionDetails/role instead.'),
          'teamDrivePermissionType?': type('string').describe(
            'Deprecated - use permissionDetails/permissionType instead.',
          ),
        }),
      )
        .array()
        .describe('Deprecated - use permissionDetails instead.'),
      'type?': type('string').describe(
        "The type of the grantee. Valid values are:  \n- user \n- group \n- domain \n- anyone  When creating a permission, if type is user or group, you must provide an emailAddress for the user or group. When type is domain, you must provide a domain. There isn't extra information required for the anyone type.",
      ),
      'view?': type('string').describe(
        'Indicates the view for this permission. Only populated for permissions that belong to a view. published is the only supported value.',
      ),
    }),
  )
  .output(PermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesFileIdPermissionsPermissionId = os
  .route({
    method: 'GET',
    path: '/files/{fileId}/permissions/{permissionId}',
    tags: ['permissions'],
    description: 'Gets a permission by ID.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      fileId: type('string'),
      permissionId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'supportsAllDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'supportsTeamDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'useDomainAdminAccess?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(PermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFilesFileIdPermissionsPermissionId = os
  .route({
    method: 'DELETE',
    path: '/files/{fileId}/permissions/{permissionId}',
    tags: ['permissions'],
    description: 'Deletes a permission.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      fileId: type('string'),
      permissionId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'supportsAllDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'supportsTeamDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'useDomainAdminAccess?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFilesFileIdPermissionsPermissionId = os
  .route({
    method: 'PATCH',
    path: '/files/{fileId}/permissions/{permissionId}',
    tags: ['permissions'],
    description: 'Updates a permission with patch semantics.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      fileId: type('string'),
      permissionId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'removeExpiration?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'supportsAllDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'supportsTeamDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'transferOwnership?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'useDomainAdminAccess?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'allowFileDiscovery?': type('boolean').describe(
        'Whether the permission allows the file to be discovered through search. This is only applicable for permissions of type domain or anyone.',
      ),
      'deleted?': type('boolean').describe(
        'Whether the account associated with this permission has been deleted. This field only pertains to user and group permissions.',
      ),
      'displayName?': type('string').describe(
        'The "pretty" name of the value of the permission. The following is a list of examples for each type of permission:  \n- user - User\'s full name, as defined for their Google Account, such as "Joe Smith." \n- group - Name of the Google Group, such as "The Company Administrators." \n- domain - String domain name, such as "your-company.com." \n- anyone - No displayName is present.',
      ),
      'domain?': type('string').describe(
        'The domain to which this permission refers. The following options are currently allowed:  \n- The entire domain, such as "your-company.com." \n- A target audience, such as "ID.audience.googledomains.com."',
      ),
      'emailAddress?': type('string').describe(
        'The email address of the user or group to which this permission refers.',
      ),
      'expirationTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The time at which this permission will expire (RFC 3339 date-time). Expiration times have the following restrictions:  \n- They cannot be set on shared drive items. \n- They can only be set on user and group permissions. \n- The time must be in the future. \n- The time cannot be more than one year in the future.',
      ),
      'id?': type('string').describe(
        'The ID of this permission. This is a unique identifier for the grantee, and is published in User resources as permissionId. IDs should be treated as opaque values.',
      ),
      'kind?': type('string').describe(
        'Identifies what kind of resource this is. Value: the fixed string "drive#permission".',
      ),
      'pendingOwner?': type('boolean').describe(
        "Whether the account associated with this permission is a pending owner. Only populated for user type permissions for files that aren't in a shared drive.",
      ),
      'permissionDetails?': type(
        type({
          'inherited?': type('boolean').describe(
            'Whether this permission is inherited. This field is always populated. This is an output-only field.',
          ),
          'inheritedFrom?': type('string').describe(
            'The ID of the item from which this permission is inherited. This is an output-only field.',
          ),
          'permissionType?': type('string').describe(
            'The permission type for this user. While new values may be added in future, the following are currently allowed:  \n- file \n- member',
          ),
          'role?': type('string').describe(
            'The primary role for this user. While new values may be added in the future, the following are currently allowed:  \n- organizer \n- fileOrganizer \n- writer \n- commenter \n- reader',
          ),
        }),
      )
        .array()
        .describe(
          "Details of whether the permissions on this shared drive item are inherited or are directly on this item. This is an output-only field that's present only for shared drive items.",
        ),
      'photoLink?': type('string').describe("A link to the user's profile photo, if available."),
      'role?': type('string').describe(
        'The role granted by this permission. While new values may be supported in the future, the following are currently allowed:  \n- owner \n- organizer \n- fileOrganizer \n- writer \n- commenter \n- reader',
      ),
      'teamDrivePermissionDetails?': type(
        type({
          'inherited?': type('boolean').describe(
            'Deprecated - use permissionDetails/inherited instead.',
          ),
          'inheritedFrom?': type('string').describe(
            'Deprecated - use permissionDetails/inheritedFrom instead.',
          ),
          'role?': type('string').describe('Deprecated - use permissionDetails/role instead.'),
          'teamDrivePermissionType?': type('string').describe(
            'Deprecated - use permissionDetails/permissionType instead.',
          ),
        }),
      )
        .array()
        .describe('Deprecated - use permissionDetails instead.'),
      'type?': type('string').describe(
        "The type of the grantee. Valid values are:  \n- user \n- group \n- domain \n- anyone  When creating a permission, if type is user or group, you must provide an emailAddress for the user or group. When type is domain, you must provide a domain. There isn't extra information required for the anyone type.",
      ),
      'view?': type('string').describe(
        'Indicates the view for this permission. Only populated for permissions that belong to a view. published is the only supported value.',
      ),
    }),
  )
  .output(PermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesFileIdRevisions = os
  .route({
    method: 'GET',
    path: '/files/{fileId}/revisions',
    tags: ['revisions'],
    description: "Lists a file's revisions.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      fileId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'pageToken?': type('string'),
    }),
  )
  .output(RevisionListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesFileIdRevisionsRevisionId = os
  .route({
    method: 'GET',
    path: '/files/{fileId}/revisions/{revisionId}',
    tags: ['revisions'],
    description: "Gets a revision's metadata or content by ID.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      fileId: type('string'),
      revisionId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'acknowledgeAbuse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(RevisionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFilesFileIdRevisionsRevisionId = os
  .route({
    method: 'DELETE',
    path: '/files/{fileId}/revisions/{revisionId}',
    tags: ['revisions'],
    description:
      "Permanently deletes a file version. You can only delete revisions for files with binary content in Google Drive, like images or videos. Revisions for other files, like Google Docs or Sheets, and the last remaining file version can't be deleted.",
    successDescription: 'Successful response',
  })
  .input(
    type({
      fileId: type('string'),
      revisionId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFilesFileIdRevisionsRevisionId = os
  .route({
    method: 'PATCH',
    path: '/files/{fileId}/revisions/{revisionId}',
    tags: ['revisions'],
    description: 'Updates a revision with patch semantics.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      fileId: type('string'),
      revisionId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'exportLinks?': type({
        '[string]': type('string').describe('A mapping from export format to URL'),
      }).describe('Links for exporting Docs Editors files to specific formats.'),
      'id?': type('string').describe('The ID of the revision.'),
      'keepForever?': type('boolean').describe(
        'Whether to keep this revision forever, even if it is no longer the head revision. If not set, the revision will be automatically purged 30 days after newer content is uploaded. This can be set on a maximum of 200 revisions for a file.\nThis field is only applicable to files with binary content in Drive.',
      ),
      'kind?': type('string').describe(
        'Identifies what kind of resource this is. Value: the fixed string "drive#revision".',
      ),
      'lastModifyingUser?': UserSchema,
      'md5Checksum?': type('string').describe(
        "The MD5 checksum of the revision's content. This is only applicable to files with binary content in Drive.",
      ),
      'mimeType?': type('string').describe('The MIME type of the revision.'),
      'modifiedTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The last time the revision was modified (RFC 3339 date-time).'),
      'originalFilename?': type('string').describe(
        'The original filename used to create this revision. This is only applicable to files with binary content in Drive.',
      ),
      'publishAuto?': type('boolean').describe(
        'Whether subsequent revisions will be automatically republished. This is only applicable to Docs Editors files.',
      ),
      'published?': type('boolean').describe(
        'Whether this revision is published. This is only applicable to Docs Editors files.',
      ),
      'publishedLink?': type('string').describe(
        'A link to the published revision. This is only populated for Google Sites files.',
      ),
      'publishedOutsideDomain?': type('boolean').describe(
        'Whether this revision is published outside the domain. This is only applicable to Docs Editors files.',
      ),
      'size?': type('string').describe(
        "The size of the revision's content in bytes. This is only applicable to files with binary content in Drive.",
      ),
    }),
  )
  .output(RevisionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFilesFileIdWatch = os
  .route({
    method: 'POST',
    path: '/files/{fileId}/watch',
    tags: ['files'],
    description: 'Subscribes to changes to a file.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      fileId: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'acknowledgeAbuse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeLabels?': type('string'),
      'includePermissionsForView?': type('string'),
      'supportsAllDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'supportsTeamDrives?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'address?': type('string').describe(
        'The address where notifications are delivered for this channel.',
      ),
      'expiration?': type('string').describe(
        'Date and time of notification channel expiration, expressed as a Unix timestamp, in milliseconds. Optional.',
      ),
      'id?': type('string').describe(
        'A UUID or similar unique string that identifies this channel.',
      ),
      'kind?': type('string').describe(
        'Identifies this as a notification channel used to watch for changes to a resource, which is "api#channel".',
      ),
      'params?': type({
        '[string]': type('string').describe('Declares a new parameter by name.'),
      }).describe('Additional parameters controlling delivery channel behavior. Optional.'),
      'payload?': type('boolean').describe(
        'A Boolean value to indicate whether payload is wanted. Optional.',
      ),
      'resourceId?': type('string').describe(
        'An opaque ID that identifies the resource being watched on this channel. Stable across different API versions.',
      ),
      'resourceUri?': type('string').describe(
        'A version-specific identifier for the watched resource.',
      ),
      'token?': type('string').describe(
        'An arbitrary string delivered to the target address with each notification delivered over this channel. Optional.',
      ),
      'type?': type('string').describe(
        'The type of delivery mechanism used for this channel. Valid values are "web_hook" (or "webhook"). Both values refer to a channel where Http requests are used to deliver messages.',
      ),
    }),
  )
  .output(ChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
