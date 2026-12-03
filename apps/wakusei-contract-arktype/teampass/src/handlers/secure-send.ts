import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSecureSendPolicy = os.getSecureSendPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSecureSendCreate = os.postSecureSendCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSecureSendList = os.getSecureSendList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSecureSendRevoke = os.deleteSecureSendRevoke.handler(async ({ input }) => { throw new Error('Not implemented') })
