import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRestoreManagedPrefixListVersion =
  os.getActionRestoreManagedPrefixListVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionRestoreManagedPrefixListVersion =
  os.postActionRestoreManagedPrefixListVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
