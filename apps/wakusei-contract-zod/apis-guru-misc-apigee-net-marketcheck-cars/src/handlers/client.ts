import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getClientConfigureGet = os.getClientConfigureGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postClientConfigureSet = os.postClientConfigureSet.handler(async ({ input }) => { throw new Error('Not implemented') })
