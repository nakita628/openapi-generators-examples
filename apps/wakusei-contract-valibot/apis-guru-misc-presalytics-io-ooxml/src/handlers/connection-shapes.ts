import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConnectionShapesChildObjectsId = os.getConnectionShapesChildObjectsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConnectionShapesDetailsId = os.getConnectionShapesDetailsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConnectionShapesOpenOfficeXmlId = os.getConnectionShapesOpenOfficeXmlId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putConnectionShapesOpenOfficeXmlId = os.putConnectionShapesOpenOfficeXmlId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConnectionShapesSvgId = os.getConnectionShapesSvgId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConnectionShapesId = os.getConnectionShapesId.handler(async ({ input }) => { throw new Error('Not implemented') })
