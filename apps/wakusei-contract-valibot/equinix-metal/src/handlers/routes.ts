import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRoutesId = os.getRoutesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putRoutesId = os.putRoutesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteRoutesId = os.deleteRoutesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRoutesIdEvents = os.getRoutesIdEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
