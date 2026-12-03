import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameConfig = os.getV1NameConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1NameConfig = os.patchV1NameConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameRepos = os.getV1NameRepos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameSync = os.postV1NameSync.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentRepos = os.postV1ParentRepos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ResourceGetIamPolicy = os.getV1ResourceGetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ResourceSetIamPolicy = os.postV1ResourceSetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ResourceTestIamPermissions = os.postV1ResourceTestIamPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
