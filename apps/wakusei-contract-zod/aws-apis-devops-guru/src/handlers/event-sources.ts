import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postEventSources = os.postEventSources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putEventSources = os.putEventSources.handler(async ({ input }) => { throw new Error('Not implemented') })
