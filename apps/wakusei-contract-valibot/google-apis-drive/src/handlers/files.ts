import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFiles = os.getFiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFiles = os.postFiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFilesGenerateIds = os.getFilesGenerateIds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFilesTrash = os.deleteFilesTrash.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFilesFileId = os.getFilesFileId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFilesFileId = os.deleteFilesFileId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchFilesFileId = os.patchFilesFileId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFilesFileIdComments = os.getFilesFileIdComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFilesFileIdComments = os.postFilesFileIdComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFilesFileIdCommentsCommentId = os.getFilesFileIdCommentsCommentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteFilesFileIdCommentsCommentId = os.deleteFilesFileIdCommentsCommentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchFilesFileIdCommentsCommentId = os.patchFilesFileIdCommentsCommentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFilesFileIdCommentsCommentIdReplies =
  os.getFilesFileIdCommentsCommentIdReplies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFilesFileIdCommentsCommentIdReplies =
  os.postFilesFileIdCommentsCommentIdReplies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFilesFileIdCommentsCommentIdRepliesReplyId =
  os.getFilesFileIdCommentsCommentIdRepliesReplyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFilesFileIdCommentsCommentIdRepliesReplyId =
  os.deleteFilesFileIdCommentsCommentIdRepliesReplyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchFilesFileIdCommentsCommentIdRepliesReplyId =
  os.patchFilesFileIdCommentsCommentIdRepliesReplyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFilesFileIdCopy = os.postFilesFileIdCopy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFilesFileIdExport = os.getFilesFileIdExport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFilesFileIdListLabels = os.getFilesFileIdListLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFilesFileIdModifyLabels = os.postFilesFileIdModifyLabels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFilesFileIdPermissions = os.getFilesFileIdPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postFilesFileIdPermissions = os.postFilesFileIdPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFilesFileIdPermissionsPermissionId =
  os.getFilesFileIdPermissionsPermissionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFilesFileIdPermissionsPermissionId =
  os.deleteFilesFileIdPermissionsPermissionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchFilesFileIdPermissionsPermissionId =
  os.patchFilesFileIdPermissionsPermissionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFilesFileIdRevisions = os.getFilesFileIdRevisions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFilesFileIdRevisionsRevisionId = os.getFilesFileIdRevisionsRevisionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteFilesFileIdRevisionsRevisionId = os.deleteFilesFileIdRevisionsRevisionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchFilesFileIdRevisionsRevisionId = os.patchFilesFileIdRevisionsRevisionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postFilesFileIdWatch = os.postFilesFileIdWatch.handler(async ({ input }) => { throw new Error('Not implemented') })
