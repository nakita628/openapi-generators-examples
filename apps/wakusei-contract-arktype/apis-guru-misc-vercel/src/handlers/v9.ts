import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV9Projects = os.getV9Projects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV9Projects = os.postV9Projects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV9ProjectsIdOrName = os.getV9ProjectsIdOrName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV9ProjectsIdOrName = os.deleteV9ProjectsIdOrName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV9ProjectsIdOrName = os.patchV9ProjectsIdOrName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV9ProjectsIdOrNameDomains = os.getV9ProjectsIdOrNameDomains.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV9ProjectsIdOrNameDomains = os.postV9ProjectsIdOrNameDomains.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV9ProjectsIdOrNameDomainsDomain = os.getV9ProjectsIdOrNameDomainsDomain.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV9ProjectsIdOrNameDomainsDomain =
  os.deleteV9ProjectsIdOrNameDomainsDomain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV9ProjectsIdOrNameDomainsDomain = os.patchV9ProjectsIdOrNameDomainsDomain.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV9ProjectsIdOrNameDomainsDomainVerify =
  os.postV9ProjectsIdOrNameDomainsDomainVerify.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV9ProjectsIdOrNameEnv = os.getV9ProjectsIdOrNameEnv.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV9ProjectsIdOrNameEnvId = os.deleteV9ProjectsIdOrNameEnvId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV9ProjectsIdOrNameEnvId = os.patchV9ProjectsIdOrNameEnvId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
