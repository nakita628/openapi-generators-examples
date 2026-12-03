import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAuditLogs = os.getAuditLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAuditLogs = os.patchAuditLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuditLogsDirectoryAudits = os.getAuditLogsDirectoryAudits.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAuditLogsDirectoryAudits = os.postAuditLogsDirectoryAudits.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAuditLogsDirectoryAuditsCount = os.getAuditLogsDirectoryAuditsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAuditLogsDirectoryAuditsDirectoryAuditId =
  os.getAuditLogsDirectoryAuditsDirectoryAuditId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAuditLogsDirectoryAuditsDirectoryAuditId =
  os.deleteAuditLogsDirectoryAuditsDirectoryAuditId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAuditLogsDirectoryAuditsDirectoryAuditId =
  os.patchAuditLogsDirectoryAuditsDirectoryAuditId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuditLogsProvisioning = os.getAuditLogsProvisioning.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuditLogsProvisioning = os.postAuditLogsProvisioning.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAuditLogsProvisioningCount = os.getAuditLogsProvisioningCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAuditLogsProvisioningProvisioningObjectSummaryId =
  os.getAuditLogsProvisioningProvisioningObjectSummaryId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAuditLogsProvisioningProvisioningObjectSummaryId =
  os.deleteAuditLogsProvisioningProvisioningObjectSummaryId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchAuditLogsProvisioningProvisioningObjectSummaryId =
  os.patchAuditLogsProvisioningProvisioningObjectSummaryId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuditLogsSignIns = os.getAuditLogsSignIns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuditLogsSignIns = os.postAuditLogsSignIns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuditLogsSignInsCount = os.getAuditLogsSignInsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuditLogsSignInsSignInId = os.getAuditLogsSignInsSignInId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAuditLogsSignInsSignInId = os.deleteAuditLogsSignInsSignInId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchAuditLogsSignInsSignInId = os.patchAuditLogsSignInsSignInId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
