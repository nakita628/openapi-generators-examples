import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCustomEmojiEmojiId = os.getCustomEmojiEmojiId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCustomEmojiEmojiId = os.putCustomEmojiEmojiId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCustomEmojiEmojiId = os.deleteCustomEmojiEmojiId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCustomEmojiEmojiId = os.patchCustomEmojiEmojiId.handler(async ({ input }) => { throw new Error('Not implemented') })
