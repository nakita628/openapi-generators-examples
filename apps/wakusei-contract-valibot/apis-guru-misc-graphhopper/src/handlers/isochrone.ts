import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIsochrone = os.getIsochrone.handler(async ({ input }) => { throw new Error('Not implemented') })
