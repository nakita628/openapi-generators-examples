import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateBlueGreenDeployment = os.getActionCreateBlueGreenDeployment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateBlueGreenDeployment = os.postActionCreateBlueGreenDeployment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
