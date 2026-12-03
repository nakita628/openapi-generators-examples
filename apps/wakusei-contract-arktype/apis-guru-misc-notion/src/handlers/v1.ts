import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1BlocksId = os.getV1BlocksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1BlocksId = os.deleteV1BlocksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1BlocksId = os.patchV1BlocksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BlocksIdChildren = os.getV1BlocksIdChildren.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1BlocksIdChildren = os.patchV1BlocksIdChildren.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Comments = os.getV1Comments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DatabasesId = os.getV1DatabasesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1DatabasesId = os.patchV1DatabasesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DatabasesIdQuery = os.postV1DatabasesIdQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1PagesId = os.getV1PagesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1PagesId = os.patchV1PagesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1PagesPageIdPropertiesPropertyId = os.getV1PagesPageIdPropertiesPropertyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1UsersId = os.getV1UsersId.handler(async ({ input }) => { throw new Error('Not implemented') })
