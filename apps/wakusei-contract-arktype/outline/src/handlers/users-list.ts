import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postUsersList = os.postUsersList.handler(async ({ input }) => { throw new Error('Not implemented') })
