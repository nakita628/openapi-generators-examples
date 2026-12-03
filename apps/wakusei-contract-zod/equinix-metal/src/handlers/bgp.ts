import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBgpSessionsId = os.getBgpSessionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBgpSessionsId = os.putBgpSessionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBgpSessionsId = os.deleteBgpSessionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
