import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1betaName = os.getV1betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1betaNameCancel = os.postV1betaNameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1betaParentExecutions = os.getV1betaParentExecutions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaParentExecutions = os.postV1betaParentExecutions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
