import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAssociateEnvironmentOperationsRole =
  os.getActionAssociateEnvironmentOperationsRole.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionAssociateEnvironmentOperationsRole =
  os.postActionAssociateEnvironmentOperationsRole.handler(async ({ input }) => { throw new Error('Not implemented') })
