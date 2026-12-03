import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAssetReportCreate = os.postAssetReportCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAssetReportGet = os.postAssetReportGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAssetReportPdfGet = os.postAssetReportPdfGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAssetReportRefresh = os.postAssetReportRefresh.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAssetReportFilter = os.postAssetReportFilter.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAssetReportRemove = os.postAssetReportRemove.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAssetReportAuditCopyCreate = os.postAssetReportAuditCopyCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAssetReportAuditCopyGet = os.postAssetReportAuditCopyGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAssetReportAuditCopyPdfGet = os.postAssetReportAuditCopyPdfGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAssetReportAuditCopyRemove = os.postAssetReportAuditCopyRemove.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
