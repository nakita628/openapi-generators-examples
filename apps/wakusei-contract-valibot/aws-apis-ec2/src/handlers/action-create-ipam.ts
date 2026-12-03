import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateIpam = os.getActionCreateIpam.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateIpam = os.postActionCreateIpam.handler(async ({ input }) => { throw new Error('Not implemented') })
