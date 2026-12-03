import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSnippets = os.getSnippets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSnippets = os.postSnippets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSnippetsWorkspace = os.getSnippetsWorkspace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSnippetsWorkspace = os.postSnippetsWorkspace.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSnippetsWorkspaceEncodedId = os.getSnippetsWorkspaceEncodedId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSnippetsWorkspaceEncodedId = os.putSnippetsWorkspaceEncodedId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSnippetsWorkspaceEncodedId = os.deleteSnippetsWorkspaceEncodedId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSnippetsWorkspaceEncodedIdComments =
  os.getSnippetsWorkspaceEncodedIdComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSnippetsWorkspaceEncodedIdComments =
  os.postSnippetsWorkspaceEncodedIdComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSnippetsWorkspaceEncodedIdCommentsCommentId =
  os.getSnippetsWorkspaceEncodedIdCommentsCommentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSnippetsWorkspaceEncodedIdCommentsCommentId =
  os.putSnippetsWorkspaceEncodedIdCommentsCommentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSnippetsWorkspaceEncodedIdCommentsCommentId =
  os.deleteSnippetsWorkspaceEncodedIdCommentsCommentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSnippetsWorkspaceEncodedIdCommits = os.getSnippetsWorkspaceEncodedIdCommits.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSnippetsWorkspaceEncodedIdCommitsRevision =
  os.getSnippetsWorkspaceEncodedIdCommitsRevision.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSnippetsWorkspaceEncodedIdFilesPath =
  os.getSnippetsWorkspaceEncodedIdFilesPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSnippetsWorkspaceEncodedIdWatch = os.getSnippetsWorkspaceEncodedIdWatch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSnippetsWorkspaceEncodedIdWatch = os.putSnippetsWorkspaceEncodedIdWatch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSnippetsWorkspaceEncodedIdWatch =
  os.deleteSnippetsWorkspaceEncodedIdWatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSnippetsWorkspaceEncodedIdWatchers =
  os.getSnippetsWorkspaceEncodedIdWatchers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSnippetsWorkspaceEncodedIdNodeId = os.getSnippetsWorkspaceEncodedIdNodeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSnippetsWorkspaceEncodedIdNodeId = os.putSnippetsWorkspaceEncodedIdNodeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSnippetsWorkspaceEncodedIdNodeId =
  os.deleteSnippetsWorkspaceEncodedIdNodeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSnippetsWorkspaceEncodedIdNodeIdFilesPath =
  os.getSnippetsWorkspaceEncodedIdNodeIdFilesPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSnippetsWorkspaceEncodedIdRevisionDiff =
  os.getSnippetsWorkspaceEncodedIdRevisionDiff.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSnippetsWorkspaceEncodedIdRevisionPatch =
  os.getSnippetsWorkspaceEncodedIdRevisionPatch.handler(async ({ input }) => { throw new Error('Not implemented') })
