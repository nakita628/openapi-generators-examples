import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSavedSnippets = os.getSavedSnippets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSavedSnippets = os.postSavedSnippets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSavedSnippetsSavedSnippetId = os.deleteSavedSnippetsSavedSnippetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchSavedSnippetsSavedSnippetId = os.patchSavedSnippetsSavedSnippetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
