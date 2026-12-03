import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSnapshots = os.postSnapshots.handler(async ({ input }) => { throw new Error('Not implemented') })
