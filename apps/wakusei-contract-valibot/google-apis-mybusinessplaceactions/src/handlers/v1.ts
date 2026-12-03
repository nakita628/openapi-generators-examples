import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1PlaceActionTypeMetadata = os.getV1PlaceActionTypeMetadata.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentPlaceActionLinks = os.getV1ParentPlaceActionLinks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentPlaceActionLinks = os.postV1ParentPlaceActionLinks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
