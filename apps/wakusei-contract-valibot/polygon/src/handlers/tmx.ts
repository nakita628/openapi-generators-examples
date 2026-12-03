import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTmxV1CorporateEvents = os.getTmxV1CorporateEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
