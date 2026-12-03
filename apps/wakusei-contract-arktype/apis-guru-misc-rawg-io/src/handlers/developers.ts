import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDevelopers = os.getDevelopers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDevelopersId = os.getDevelopersId.handler(async ({ input }) => { throw new Error('Not implemented') })
