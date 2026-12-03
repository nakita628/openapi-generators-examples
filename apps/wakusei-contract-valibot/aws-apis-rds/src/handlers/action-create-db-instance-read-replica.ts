import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateDBInstanceReadReplica = os.getActionCreateDBInstanceReadReplica.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateDBInstanceReadReplica =
  os.postActionCreateDBInstanceReadReplica.handler(async ({ input }) => { throw new Error('Not implemented') })
