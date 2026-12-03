import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCmsAuditLogs202609 = os.getCmsAuditLogs202609.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCmsAuditLogs202609Export = os.postCmsAuditLogs202609Export.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
