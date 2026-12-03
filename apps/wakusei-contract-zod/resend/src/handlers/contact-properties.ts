import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getContactProperties = os.getContactProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postContactProperties = os.postContactProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getContactPropertiesId = os.getContactPropertiesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteContactPropertiesId = os.deleteContactPropertiesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchContactPropertiesId = os.patchContactPropertiesId.handler(async ({ input }) => { throw new Error('Not implemented') })
