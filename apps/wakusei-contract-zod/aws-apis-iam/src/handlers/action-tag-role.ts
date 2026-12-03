import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionTagRole = os.getActionTagRole.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionTagRole = os.postActionTagRole.handler(async ({ input }) => { throw new Error('Not implemented') })
