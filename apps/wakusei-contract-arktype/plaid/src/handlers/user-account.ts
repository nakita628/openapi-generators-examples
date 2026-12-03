import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postUserAccountSessionGet = os.postUserAccountSessionGet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUserAccountSessionEventSend = os.postUserAccountSessionEventSend.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
