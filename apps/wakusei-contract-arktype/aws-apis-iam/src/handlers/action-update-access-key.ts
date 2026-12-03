import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUpdateAccessKey = os.getActionUpdateAccessKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionUpdateAccessKey = os.postActionUpdateAccessKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
