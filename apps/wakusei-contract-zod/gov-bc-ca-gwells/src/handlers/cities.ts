import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCitiesDrillers = os.getCitiesDrillers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCitiesInstallers = os.getCitiesInstallers.handler(async ({ input }) => { throw new Error('Not implemented') })
