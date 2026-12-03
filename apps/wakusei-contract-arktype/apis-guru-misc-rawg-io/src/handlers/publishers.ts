import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPublishers = os.getPublishers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPublishersId = os.getPublishersId.handler(async ({ input }) => { throw new Error('Not implemented') })
