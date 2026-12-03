import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDataExtractsEvents = os.getDataExtractsEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDataExtractsUserData = os.getDataExtractsUserData.handler(async ({ input }) => { throw new Error('Not implemented') })
