import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDisputes = os.getDisputes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDisputes = os.postDisputes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDisputesId = os.getDisputesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDisputesId = os.putDisputesId.handler(async ({ input }) => { throw new Error('Not implemented') })
