import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsersUser = os.getUsersUser.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserLikes = os.getUsersUserLikes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUserScores = os.getUsersUserScores.handler(async ({ input }) => { throw new Error('Not implemented') })
