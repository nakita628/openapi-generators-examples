import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDisassociateEnvironmentOperationsRole =
  os.getActionDisassociateEnvironmentOperationsRole.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDisassociateEnvironmentOperationsRole =
  os.postActionDisassociateEnvironmentOperationsRole.handler(async ({ input }) => { throw new Error('Not implemented') })
