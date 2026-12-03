import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUserContentByDateJson = os.getUserContentByDateJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserContentRecentJson = os.getUserContentRecentJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserContentUrlJson = os.getUserContentUrlJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserContentUserJson = os.getUserContentUserJson.handler(async ({ input }) => { throw new Error('Not implemented') })
