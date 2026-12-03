import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRestoreDBInstanceToPointInTime =
  os.getActionRestoreDBInstanceToPointInTime.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionRestoreDBInstanceToPointInTime =
  os.postActionRestoreDBInstanceToPointInTime.handler(async ({ input }) => { throw new Error('Not implemented') })
