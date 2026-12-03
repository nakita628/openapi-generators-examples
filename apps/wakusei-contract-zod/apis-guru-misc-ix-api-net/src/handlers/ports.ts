import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPorts = os.getPorts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPortsId = os.getPortsId.handler(async ({ input }) => { throw new Error('Not implemented') })
