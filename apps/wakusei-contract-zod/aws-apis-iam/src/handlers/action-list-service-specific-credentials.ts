import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionListServiceSpecificCredentials =
  os.getActionListServiceSpecificCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionListServiceSpecificCredentials =
  os.postActionListServiceSpecificCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
