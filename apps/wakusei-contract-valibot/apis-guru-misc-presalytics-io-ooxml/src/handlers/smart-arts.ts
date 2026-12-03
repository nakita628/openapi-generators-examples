import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSmartArtsChildObjectsId = os.getSmartArtsChildObjectsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSmartArtsDetailsId = os.getSmartArtsDetailsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSmartArtsOpenOfficeXmlId = os.getSmartArtsOpenOfficeXmlId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSmartArtsOpenOfficeXmlId = os.putSmartArtsOpenOfficeXmlId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSmartArtsSvgId = os.getSmartArtsSvgId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSmartArtsId = os.getSmartArtsId.handler(async ({ input }) => { throw new Error('Not implemented') })
