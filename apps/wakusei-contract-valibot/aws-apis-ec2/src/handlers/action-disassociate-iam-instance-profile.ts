import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDisassociateIamInstanceProfile =
  os.getActionDisassociateIamInstanceProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDisassociateIamInstanceProfile =
  os.postActionDisassociateIamInstanceProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
