import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPadUsers = os.getPadUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPadUsers = os.postPadUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
