import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1beta1Name = os.getV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1beta1Name = os.putV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1beta1Name = os.deleteV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1beta1Name = os.patchV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentChannels = os.getV1beta1ParentChannels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1ParentChannels = os.postV1beta1ParentChannels.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1ParentDomains = os.getV1beta1ParentDomains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1ParentDomains = os.postV1beta1ParentDomains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentFiles = os.getV1beta1ParentFiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentReleases = os.getV1beta1ParentReleases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1ParentReleases = os.postV1beta1ParentReleases.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1ParentSites = os.getV1beta1ParentSites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1ParentSites = os.postV1beta1ParentSites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentVersions = os.getV1beta1ParentVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1ParentVersions = os.postV1beta1ParentVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ParentVersionsClone = os.postV1beta1ParentVersionsClone.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ParentPopulateFiles = os.postV1beta1ParentPopulateFiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
