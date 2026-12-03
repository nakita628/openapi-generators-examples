import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1alpha1Tables = os.getV1alpha1Tables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1alpha1Workspaces = os.getV1alpha1Workspaces.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1alpha1Name = os.getV1alpha1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1alpha1Name = os.deleteV1alpha1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1alpha1Name = os.patchV1alpha1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1alpha1ParentRows = os.getV1alpha1ParentRows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1alpha1ParentRows = os.postV1alpha1ParentRows.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1alpha1ParentRowsBatchCreate = os.postV1alpha1ParentRowsBatchCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1alpha1ParentRowsBatchDelete = os.postV1alpha1ParentRowsBatchDelete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1alpha1ParentRowsBatchUpdate = os.postV1alpha1ParentRowsBatchUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
