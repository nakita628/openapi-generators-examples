import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListIdentities = os.getActionListIdentities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionListIdentities = os.postActionListIdentities.handler(async ({ input }) => { throw new Error('Not implemented') })
