import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetManagedPrefixListAssociations =
  os.getActionGetManagedPrefixListAssociations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetManagedPrefixListAssociations =
  os.postActionGetManagedPrefixListAssociations.handler(async ({ input }) => { throw new Error('Not implemented') })
