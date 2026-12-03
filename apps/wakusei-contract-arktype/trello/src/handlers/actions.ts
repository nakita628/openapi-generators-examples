import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionsId = os.getActionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putActionsId = os.putActionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteActionsId = os.deleteActionsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getActionsIdField = os.getActionsIdField.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getActionsIdBoard = os.getActionsIdBoard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getActionsIdCard = os.getActionsIdCard.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getActionsIdList = os.getActionsIdList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getActionsIdMember = os.getActionsIdMember.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getActionsIdMemberCreator = os.getActionsIdMemberCreator.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getActionsIdOrganization = os.getActionsIdOrganization.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putActionsIdText = os.putActionsIdText.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getActionsIdActionReactions = os.getActionsIdActionReactions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionsIdActionReactions = os.postActionsIdActionReactions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getActionsIdActionReactionsId = os.getActionsIdActionReactionsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteActionsIdActionReactionsId = os.deleteActionsIdActionReactionsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getActionsIdActionReactionsSummary = os.getActionsIdActionReactionsSummary.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
