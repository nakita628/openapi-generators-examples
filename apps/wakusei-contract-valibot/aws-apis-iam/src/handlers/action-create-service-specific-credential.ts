import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateServiceSpecificCredential =
  os.getActionCreateServiceSpecificCredential.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateServiceSpecificCredential =
  os.postActionCreateServiceSpecificCredential.handler(async ({ input }) => { throw new Error('Not implemented') })
