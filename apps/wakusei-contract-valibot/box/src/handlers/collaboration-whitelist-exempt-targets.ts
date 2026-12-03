import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCollaborationWhitelistExemptTargets =
  os.getCollaborationWhitelistExemptTargets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCollaborationWhitelistExemptTargets =
  os.postCollaborationWhitelistExemptTargets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetId =
  os.getCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetId =
  os.deleteCollaborationWhitelistExemptTargetsCollaborationWhitelistExemptTargetId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
