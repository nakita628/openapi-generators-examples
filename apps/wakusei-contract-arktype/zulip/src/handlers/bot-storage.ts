import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBotStorage = os.getBotStorage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBotStorage = os.putBotStorage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBotStorage = os.deleteBotStorage.handler(async ({ input }) => { throw new Error('Not implemented') })
