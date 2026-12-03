import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAssociationsessionsStart = os.getAssociationsessionsStart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAssociationsessionsVerify = os.getAssociationsessionsVerify.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
