import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getElections = os.getElections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getElectionsSearch = os.getElectionsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getElectionsSummary = os.getElectionsSummary.handler(async ({ input }) => { throw new Error('Not implemented') })
