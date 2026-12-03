import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateVpc = os.getActionCreateVpc.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateVpc = os.postActionCreateVpc.handler(async ({ input }) => { throw new Error('Not implemented') })
