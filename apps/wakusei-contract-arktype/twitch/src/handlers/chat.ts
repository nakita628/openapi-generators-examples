import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getChatChatters = os.getChatChatters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChatEmotes = os.getChatEmotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChatEmotesGlobal = os.getChatEmotesGlobal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChatEmotesSet = os.getChatEmotesSet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChatBadges = os.getChatBadges.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChatBadgesGlobal = os.getChatBadgesGlobal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChatSettings = os.getChatSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchChatSettings = os.patchChatSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChatEmotesUser = os.getChatEmotesUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChatAnnouncements = os.postChatAnnouncements.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChatShoutouts = os.postChatShoutouts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postChatMessages = os.postChatMessages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChatPins = os.getChatPins.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putChatPins = os.putChatPins.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteChatPins = os.deleteChatPins.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchChatPins = os.patchChatPins.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getChatColor = os.getChatColor.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putChatColor = os.putChatColor.handler(async ({ input }) => { throw new Error('Not implemented') })
