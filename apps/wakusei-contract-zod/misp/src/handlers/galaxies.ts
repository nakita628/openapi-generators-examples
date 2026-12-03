import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGalaxies = os.getGalaxies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGalaxies = os.postGalaxies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGalaxiesViewGalaxyId = os.getGalaxiesViewGalaxyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGalaxiesUpdate = os.postGalaxiesUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGalaxiesDeleteGalaxyId = os.deleteGalaxiesDeleteGalaxyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postGalaxiesImport = os.postGalaxiesImport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGalaxiesExportGalaxyId = os.postGalaxiesExportGalaxyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postGalaxiesAttachClusterAttachTargetIdAttachTargetTypeLocalLocal =
  os.postGalaxiesAttachClusterAttachTargetIdAttachTargetTypeLocalLocal.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
