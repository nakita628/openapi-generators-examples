import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyHosts = os.getActionModifyHosts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyHosts = os.postActionModifyHosts.handler(async ({ input }) => { throw new Error('Not implemented') })
