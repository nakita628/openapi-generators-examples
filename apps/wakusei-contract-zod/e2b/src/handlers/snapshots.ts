import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSnapshots = os.getSnapshots.handler(async ({ input }) => { throw new Error('Not implemented') })
