import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionStartDBInstanceAutomatedBackupsReplication =
  os.getActionStartDBInstanceAutomatedBackupsReplication.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionStartDBInstanceAutomatedBackupsReplication =
  os.postActionStartDBInstanceAutomatedBackupsReplication.handler(async ({ input }) => { throw new Error('Not implemented') })
