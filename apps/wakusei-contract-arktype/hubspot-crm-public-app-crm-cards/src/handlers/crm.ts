import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCrmExtensionsCardsDev202609SampleResponse =
  os.getCrmExtensionsCardsDev202609SampleResponse.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCrmExtensionsCardsDev202609AppId = os.getCrmExtensionsCardsDev202609AppId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCrmExtensionsCardsDev202609AppId = os.postCrmExtensionsCardsDev202609AppId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCrmExtensionsCardsDev202609AppIdViewsMigrate =
  os.postCrmExtensionsCardsDev202609AppIdViewsMigrate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCrmExtensionsCardsDev202609AppIdCardId =
  os.getCrmExtensionsCardsDev202609AppIdCardId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCrmExtensionsCardsDev202609AppIdCardId =
  os.deleteCrmExtensionsCardsDev202609AppIdCardId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCrmExtensionsCardsDev202609AppIdCardId =
  os.patchCrmExtensionsCardsDev202609AppIdCardId.handler(async ({ input }) => { throw new Error('Not implemented') })
