import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOtaUpdates = os.getOtaUpdates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOtaUpdatesId = os.getOtaUpdatesId.handler(async ({ input }) => { throw new Error('Not implemented') })
