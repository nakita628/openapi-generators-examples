import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAdvanced = os.getAdvanced.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAdvanced = os.postAdvanced.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAdvancedGuid = os.getAdvancedGuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAdvancedGuid = os.putAdvancedGuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAdvancedGuid = os.deleteAdvancedGuid.handler(async ({ input }) => { throw new Error('Not implemented') })
