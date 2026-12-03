import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionGetPasswordData = os.getActionGetPasswordData.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionGetPasswordData = os.postActionGetPasswordData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
