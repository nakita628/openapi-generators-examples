import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsersUsername = os.getUsersUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsersUseridPhoto = os.getUsersUseridPhoto.handler(async ({ input }) => { throw new Error('Not implemented') })
