import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAttributeGroups = os.getAttributeGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAttributeGroups = os.postAttributeGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAttributeGroupsAttributeGroup = os.getAttributeGroupsAttributeGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAttributeGroupsAttributeGroup = os.deleteAttributeGroupsAttributeGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAttributeGroupsAttributeGroup = os.patchAttributeGroupsAttributeGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
