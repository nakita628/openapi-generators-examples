import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionStopDBInstanceAutomatedBackupsReplication =
  os.getActionStopDBInstanceAutomatedBackupsReplication.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionStopDBInstanceAutomatedBackupsReplication =
  os.postActionStopDBInstanceAutomatedBackupsReplication.handler(async ({ input }) => { throw new Error('Not implemented') })
