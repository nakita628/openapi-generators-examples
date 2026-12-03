import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAntiAffinityGroup = os.getAntiAffinityGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAntiAffinityGroup = os.postAntiAffinityGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAntiAffinityGroupId = os.getAntiAffinityGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAntiAffinityGroupId = os.deleteAntiAffinityGroupId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
