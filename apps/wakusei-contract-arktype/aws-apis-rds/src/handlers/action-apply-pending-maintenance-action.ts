import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionApplyPendingMaintenanceAction =
  os.getActionApplyPendingMaintenanceAction.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionApplyPendingMaintenanceAction =
  os.postActionApplyPendingMaintenanceAction.handler(async ({ input }) => { throw new Error('Not implemented') })
