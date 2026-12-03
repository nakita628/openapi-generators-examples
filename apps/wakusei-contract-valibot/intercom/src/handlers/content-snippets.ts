import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getContentSnippets = os.getContentSnippets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContentSnippets = os.postContentSnippets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContentSnippetsId = os.getContentSnippetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putContentSnippetsId = os.putContentSnippetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteContentSnippetsId = os.deleteContentSnippetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContentSnippetsContentSnippetIdTags =
  os.postContentSnippetsContentSnippetIdTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteContentSnippetsContentSnippetIdTagsId =
  os.deleteContentSnippetsContentSnippetIdTagsId.handler(async ({ input }) => { throw new Error('Not implemented') })
