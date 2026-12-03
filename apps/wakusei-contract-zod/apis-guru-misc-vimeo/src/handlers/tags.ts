import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTagsWord = os.getTagsWord.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTagsWordVideos = os.getTagsWordVideos.handler(async ({ input }) => { throw new Error('Not implemented') })
