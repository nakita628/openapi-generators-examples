import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsersMe = os.getUsersMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersMeStats = os.getUsersMeStats.handler(async ({ input }) => { throw new Error('Not implemented') })
