import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPrepaidBalance = os.getPrepaidBalance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrepaidSettings = os.getPrepaidSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPrepaidSettings = os.putPrepaidSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPrepaidTransactions = os.getPrepaidTransactions.handler(async ({ input }) => { throw new Error('Not implemented') })
