import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAttributeUnassignSetJson = os.postAttributeUnassignSetJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
