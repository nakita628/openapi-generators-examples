import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFeatures = os.getFeatures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFeatures = os.postFeatures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFeaturesCode = os.getFeaturesCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putFeaturesCode = os.putFeaturesCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFeaturesCode = os.deleteFeaturesCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFeaturesCodePrivilegesPrivilegeCode =
  os.deleteFeaturesCodePrivilegesPrivilegeCode.handler(async ({ input }) => { throw new Error('Not implemented') })
