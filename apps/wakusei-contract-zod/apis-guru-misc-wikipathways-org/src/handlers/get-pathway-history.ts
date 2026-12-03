import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGetPathwayHistory = os.getGetPathwayHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
