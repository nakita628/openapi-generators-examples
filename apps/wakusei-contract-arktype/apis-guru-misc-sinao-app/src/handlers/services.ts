import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postServicesCollector = os.postServicesCollector.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServicesViesSiren = os.getServicesViesSiren.handler(async ({ input }) => { throw new Error('Not implemented') })
