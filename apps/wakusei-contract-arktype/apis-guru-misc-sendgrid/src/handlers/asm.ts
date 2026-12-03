import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAsmGroups = os.getAsmGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAsmGroups = os.postAsmGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAsmGroupsGroupId = os.getAsmGroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAsmGroupsGroupId = os.deleteAsmGroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAsmGroupsGroupId = os.patchAsmGroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAsmGroupsGroupIdSuppressions = os.getAsmGroupsGroupIdSuppressions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAsmGroupsGroupIdSuppressions = os.postAsmGroupsGroupIdSuppressions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAsmGroupsGroupIdSuppressionsSearch =
  os.postAsmGroupsGroupIdSuppressionsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAsmGroupsGroupIdSuppressionsEmail =
  os.deleteAsmGroupsGroupIdSuppressionsEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAsmSuppressions = os.getAsmSuppressions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAsmSuppressionsGlobal = os.postAsmSuppressionsGlobal.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAsmSuppressionsGlobalEmail = os.getAsmSuppressionsGlobalEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAsmSuppressionsGlobalEmail = os.deleteAsmSuppressionsGlobalEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAsmSuppressionsEmail = os.getAsmSuppressionsEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
