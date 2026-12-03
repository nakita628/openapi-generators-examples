import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getShapeTreesChildObjectsId = os.getShapeTreesChildObjectsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getShapeTreesDetailsId = os.getShapeTreesDetailsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getShapeTreesOpenOfficeXmlId = os.getShapeTreesOpenOfficeXmlId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putShapeTreesOpenOfficeXmlId = os.putShapeTreesOpenOfficeXmlId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getShapeTreesSvgId = os.getShapeTreesSvgId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getShapeTreesId = os.getShapeTreesId.handler(async ({ input }) => { throw new Error('Not implemented') })
