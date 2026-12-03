import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1beta1AvailableProjects = os.getV1beta1AvailableProjects.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1Projects = os.getV1beta1Projects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1Name = os.getV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1beta1Name = os.deleteV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1beta1Name = os.patchV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1NameRemove = os.postV1beta1NameRemove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1NameUndelete = os.postV1beta1NameUndelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentAndroidApps = os.getV1beta1ParentAndroidApps.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ParentAndroidApps = os.postV1beta1ParentAndroidApps.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1ParentAvailableLocations = os.getV1beta1ParentAvailableLocations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ParentDefaultLocationFinalize =
  os.postV1beta1ParentDefaultLocationFinalize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentIosApps = os.getV1beta1ParentIosApps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1ParentIosApps = os.postV1beta1ParentIosApps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentSha = os.getV1beta1ParentSha.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1ParentSha = os.postV1beta1ParentSha.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentWebApps = os.getV1beta1ParentWebApps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1ParentWebApps = os.postV1beta1ParentWebApps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1ParentAddGoogleAnalytics = os.postV1beta1ParentAddGoogleAnalytics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ParentRemoveAnalytics = os.postV1beta1ParentRemoveAnalytics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1ParentSearchApps = os.getV1beta1ParentSearchApps.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ProjectAddFirebase = os.postV1beta1ProjectAddFirebase.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
