import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postMarkdown = os.postMarkdown.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMarkdownEmoticons = os.getMarkdownEmoticons.handler(async ({ input }) => { throw new Error('Not implemented') })
