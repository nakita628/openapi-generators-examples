import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteDBClusterAutomatedBackup =
  os.getActionDeleteDBClusterAutomatedBackup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteDBClusterAutomatedBackup =
  os.postActionDeleteDBClusterAutomatedBackup.handler(async ({ input }) => { throw new Error('Not implemented') })
