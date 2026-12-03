import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1OrderFeedback = os.postV1OrderFeedback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OrderScreen = os.postV1OrderScreen.handler(async ({ input }) => { throw new Error('Not implemented') })
