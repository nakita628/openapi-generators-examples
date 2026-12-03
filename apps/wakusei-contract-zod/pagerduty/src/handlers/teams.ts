import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTeams = os.getTeams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTeams = os.postTeams.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsId = os.getTeamsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTeamsId = os.putTeamsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTeamsId = os.deleteTeamsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsIdAuditRecords = os.getTeamsIdAuditRecords.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTeamsIdEscalationPoliciesEscalationPolicyId =
  os.putTeamsIdEscalationPoliciesEscalationPolicyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTeamsIdEscalationPoliciesEscalationPolicyId =
  os.deleteTeamsIdEscalationPoliciesEscalationPolicyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsIdMembers = os.getTeamsIdMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTeamsIdNotificationSubscriptions = os.getTeamsIdNotificationSubscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTeamsIdNotificationSubscriptions = os.postTeamsIdNotificationSubscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTeamsIdNotificationSubscriptionsUnsubscribe =
  os.postTeamsIdNotificationSubscriptionsUnsubscribe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTeamsIdUsersUserId = os.putTeamsIdUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTeamsIdUsersUserId = os.deleteTeamsIdUsersUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
