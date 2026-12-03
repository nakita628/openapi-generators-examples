import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postGetUpdates = os.postGetUpdates.handler(async ({ input }) => { throw new Error('Not implemented') })
