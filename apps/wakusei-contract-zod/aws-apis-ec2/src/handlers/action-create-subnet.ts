import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateSubnet = os.getActionCreateSubnet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateSubnet = os.postActionCreateSubnet.handler(async ({ input }) => { throw new Error('Not implemented') })
