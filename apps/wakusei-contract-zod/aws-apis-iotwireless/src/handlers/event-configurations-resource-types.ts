import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEventConfigurationsResourceTypes = os.getEventConfigurationsResourceTypes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchEventConfigurationsResourceTypes =
  os.patchEventConfigurationsResourceTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
