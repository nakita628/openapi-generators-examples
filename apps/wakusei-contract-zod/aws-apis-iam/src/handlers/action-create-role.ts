import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateRole = os.getActionCreateRole.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateRole = os.postActionCreateRole.handler(async ({ input }) => { throw new Error('Not implemented') })
