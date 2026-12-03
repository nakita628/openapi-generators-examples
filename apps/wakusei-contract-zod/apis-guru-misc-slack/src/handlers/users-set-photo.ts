import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postUsersSetPhoto = os.postUsersSetPhoto.handler(async ({ input }) => { throw new Error('Not implemented') })
