import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postBotsCreate = os.postBotsCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBotsTargetInvite = os.getBotsTargetInvite.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBotsTargetInvite = os.postBotsTargetInvite.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBotsBotId = os.getBotsBotId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBotsBotId = os.deleteBotsBotId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchBotsBotId = os.patchBotsBotId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBotsMe = os.getBotsMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBotsBotIdDiscover = os.getBotsBotIdDiscover.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBotsBotIdDiscover = os.putBotsBotIdDiscover.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBotsBotIdDiscover = os.deleteBotsBotIdDiscover.handler(async ({ input }) => { throw new Error('Not implemented') })
