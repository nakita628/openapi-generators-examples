import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPadUsersCount = os.getPadUsersCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPadUsersCount = os.postPadUsersCount.handler(async ({ input }) => { throw new Error('Not implemented') })
