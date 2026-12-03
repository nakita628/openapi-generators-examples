import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyInstanceMaintenanceOptions =
  os.getActionModifyInstanceMaintenanceOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyInstanceMaintenanceOptions =
  os.postActionModifyInstanceMaintenanceOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
