import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const patchV12DeploymentsIdCancel = os.patchV12DeploymentsIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
