import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionAssociateIamInstanceProfile = os.getActionAssociateIamInstanceProfile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionAssociateIamInstanceProfile =
  os.postActionAssociateIamInstanceProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
