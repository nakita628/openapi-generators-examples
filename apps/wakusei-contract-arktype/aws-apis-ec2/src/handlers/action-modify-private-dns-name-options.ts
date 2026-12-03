import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyPrivateDnsNameOptions = os.getActionModifyPrivateDnsNameOptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyPrivateDnsNameOptions =
  os.postActionModifyPrivateDnsNameOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
