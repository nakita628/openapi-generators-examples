import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postProjectsProjectIdAssetsAssociate = os.postProjectsProjectIdAssetsAssociate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProjectsProjectIdAssetsDisassociate =
  os.postProjectsProjectIdAssetsDisassociate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProjects = os.postProjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProjectsProjectId = os.getProjectsProjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putProjectsProjectId = os.putProjectsProjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteProjectsProjectId = os.deleteProjectsProjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProjectsProjectIdAssets = os.getProjectsProjectIdAssets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
