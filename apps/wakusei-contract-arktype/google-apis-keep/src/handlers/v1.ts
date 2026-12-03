import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Notes = os.getV1Notes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Notes = os.postV1Notes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentPermissionsBatchCreate = os.postV1ParentPermissionsBatchCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentPermissionsBatchDelete = os.postV1ParentPermissionsBatchDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
