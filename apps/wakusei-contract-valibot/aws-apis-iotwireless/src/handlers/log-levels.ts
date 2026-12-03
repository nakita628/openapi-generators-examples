import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLogLevels = os.getLogLevels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLogLevels = os.postLogLevels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLogLevels = os.deleteLogLevels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLogLevelsResourceIdentifierResourceType =
  os.getLogLevelsResourceIdentifierResourceType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putLogLevelsResourceIdentifierResourceType =
  os.putLogLevelsResourceIdentifierResourceType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLogLevelsResourceIdentifierResourceType =
  os.deleteLogLevelsResourceIdentifierResourceType.handler(async ({ input }) => { throw new Error('Not implemented') })
