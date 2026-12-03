import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOverlayAssignmentRules = os.getOverlayAssignmentRules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postOverlayAssignmentRules = os.postOverlayAssignmentRules.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getOverlayAssignmentRulesId = os.getOverlayAssignmentRulesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteOverlayAssignmentRulesId = os.deleteOverlayAssignmentRulesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchOverlayAssignmentRulesId = os.patchOverlayAssignmentRulesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
