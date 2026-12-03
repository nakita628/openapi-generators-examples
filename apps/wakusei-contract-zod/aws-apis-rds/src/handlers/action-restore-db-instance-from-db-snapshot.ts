import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRestoreDBInstanceFromDBSnapshot =
  os.getActionRestoreDBInstanceFromDBSnapshot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionRestoreDBInstanceFromDBSnapshot =
  os.postActionRestoreDBInstanceFromDBSnapshot.handler(async ({ input }) => { throw new Error('Not implemented') })
