import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEventConfigurationsIdentifierIdentifierType =
  os.getEventConfigurationsIdentifierIdentifierType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchEventConfigurationsIdentifierIdentifierType =
  os.patchEventConfigurationsIdentifierIdentifierType.handler(async ({ input }) => { throw new Error('Not implemented') })
