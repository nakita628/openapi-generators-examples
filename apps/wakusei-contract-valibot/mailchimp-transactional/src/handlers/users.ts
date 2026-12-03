import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postUsersInfo = os.postUsersInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersPing = os.postUsersPing.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersPing2 = os.postUsersPing2.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsersSenders = os.postUsersSenders.handler(async ({ input }) => { throw new Error('Not implemented') })
