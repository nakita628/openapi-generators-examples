import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteIpam = os.getActionDeleteIpam.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteIpam = os.postActionDeleteIpam.handler(async ({ input }) => { throw new Error('Not implemented') })
