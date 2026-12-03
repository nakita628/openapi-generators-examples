import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInteract = os.getInteract.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInteract = os.postInteract.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInteractSessionIdExecute = os.postInteractSessionIdExecute.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteInteractSessionId = os.deleteInteractSessionId.handler(async ({ input }) => { throw new Error('Not implemented') })
