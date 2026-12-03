import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteServiceSpecificCredential =
  os.getActionDeleteServiceSpecificCredential.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDeleteServiceSpecificCredential =
  os.postActionDeleteServiceSpecificCredential.handler(async ({ input }) => { throw new Error('Not implemented') })
