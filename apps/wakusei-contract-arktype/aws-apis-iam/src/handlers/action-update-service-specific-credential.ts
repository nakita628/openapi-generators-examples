import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUpdateServiceSpecificCredential =
  os.getActionUpdateServiceSpecificCredential.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionUpdateServiceSpecificCredential =
  os.postActionUpdateServiceSpecificCredential.handler(async ({ input }) => { throw new Error('Not implemented') })
