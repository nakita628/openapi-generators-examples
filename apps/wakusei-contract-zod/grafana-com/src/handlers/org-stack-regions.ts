import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOrgStackRegions = os.getOrgStackRegions.handler(async ({ input }) => { throw new Error('Not implemented') })
