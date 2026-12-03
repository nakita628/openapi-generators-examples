import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyDBClusterParameterGroup =
  os.getActionModifyDBClusterParameterGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionModifyDBClusterParameterGroup =
  os.postActionModifyDBClusterParameterGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
