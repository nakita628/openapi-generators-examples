import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postGalaxyClustersAddGalaxyId = os.postGalaxyClustersAddGalaxyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putGalaxyClustersEditGalaxyClusterId = os.putGalaxyClustersEditGalaxyClusterId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGalaxyClustersIndexGalaxyId = os.getGalaxyClustersIndexGalaxyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postGalaxyClustersIndexGalaxyId = os.postGalaxyClustersIndexGalaxyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGalaxyClustersViewGalaxyClusterId = os.getGalaxyClustersViewGalaxyClusterId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postGalaxyClustersPublishGalaxyClusterId =
  os.postGalaxyClustersPublishGalaxyClusterId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGalaxyClustersUnpublishGalaxyClusterId =
  os.postGalaxyClustersUnpublishGalaxyClusterId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGalaxyClustersDeleteGalaxyClusterId =
  os.postGalaxyClustersDeleteGalaxyClusterId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGalaxyClustersRestoreGalaxyClusterId =
  os.postGalaxyClustersRestoreGalaxyClusterId.handler(async ({ input }) => { throw new Error('Not implemented') })
