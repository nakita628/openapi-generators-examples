import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGetChatHead = os.getGetChatHead.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGetChatHead = os.postGetChatHead.handler(async ({ input }) => { throw new Error('Not implemented') })
