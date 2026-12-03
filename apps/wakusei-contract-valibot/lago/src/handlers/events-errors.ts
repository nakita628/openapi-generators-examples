import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postEventsErrors = os.postEventsErrors.handler(async ({ input }) => { throw new Error('Not implemented') })
