import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribePendingMaintenanceActions =
  os.getActionDescribePendingMaintenanceActions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribePendingMaintenanceActions =
  os.postActionDescribePendingMaintenanceActions.handler(async ({ input }) => { throw new Error('Not implemented') })
