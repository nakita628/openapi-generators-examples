import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteDBInstanceAutomatedBackup =
  os.getActionDeleteDBInstanceAutomatedBackup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteDBInstanceAutomatedBackup =
  os.postActionDeleteDBInstanceAutomatedBackup.handler(async ({ input }) => { throw new Error('Not implemented') })
