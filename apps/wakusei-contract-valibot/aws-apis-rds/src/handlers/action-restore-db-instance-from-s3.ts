import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRestoreDBInstanceFromS3 = os.getActionRestoreDBInstanceFromS3.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionRestoreDBInstanceFromS3 = os.postActionRestoreDBInstanceFromS3.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
