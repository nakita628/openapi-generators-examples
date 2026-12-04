import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEventactions = os.getEventactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEventactions = os.postEventactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEventactionsName = os.getEventactionsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putEventactionsName = os.putEventactionsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEventactionsName = os.deleteEventactionsName.handler(async ({ input }) => { throw new Error('Not implemented') })
