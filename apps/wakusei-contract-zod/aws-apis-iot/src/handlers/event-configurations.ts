import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEventConfigurations = os.getEventConfigurations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchEventConfigurations = os.patchEventConfigurations.handler(async ({ input }) => { throw new Error('Not implemented') })
