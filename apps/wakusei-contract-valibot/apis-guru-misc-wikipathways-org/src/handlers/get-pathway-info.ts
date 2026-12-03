import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGetPathwayInfo = os.getGetPathwayInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
