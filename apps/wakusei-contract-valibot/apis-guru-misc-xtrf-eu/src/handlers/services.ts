import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getServicesActive = os.getServicesActive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServicesAll = os.getServicesAll.handler(async ({ input }) => { throw new Error('Not implemented') })
