import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPorting = os.getPorting.handler(async ({ input }) => { throw new Error('Not implemented') })
