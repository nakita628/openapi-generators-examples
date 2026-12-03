import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApplicationsApplicationIdAuthorizations =
  os.getApplicationsApplicationIdAuthorizations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApplicationsApplicationIdLogo = os.getApplicationsApplicationIdLogo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
