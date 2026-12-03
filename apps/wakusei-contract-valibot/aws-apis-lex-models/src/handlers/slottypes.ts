import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSlottypesNameVersions = os.postSlottypesNameVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSlottypesName = os.deleteSlottypesName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSlottypesNameVersionVersion = os.deleteSlottypesNameVersionVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSlottypesNameVersionsVersion = os.getSlottypesNameVersionsVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSlottypesNameVersions = os.getSlottypesNameVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSlottypes = os.getSlottypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSlottypesNameVersionsLATEST = os.putSlottypesNameVersionsLATEST.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
