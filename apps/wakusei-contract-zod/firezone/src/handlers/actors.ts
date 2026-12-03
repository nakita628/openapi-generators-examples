import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActorsActorIdExternalIdentities = os.getActorsActorIdExternalIdentities.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getActorsId = os.getActorsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putActorsId = os.putActorsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteActorsId = os.deleteActorsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchActorsId = os.patchActorsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getActorsActorIdClientTokens = os.getActorsActorIdClientTokens.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActorsActorIdClientTokens = os.postActorsActorIdClientTokens.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteActorsActorIdClientTokens = os.deleteActorsActorIdClientTokens.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getActorsActorIdClientTokensId = os.getActorsActorIdClientTokensId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteActorsActorIdClientTokensId = os.deleteActorsActorIdClientTokensId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getActorsActorIdExternalIdentitiesId = os.getActorsActorIdExternalIdentitiesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteActorsActorIdExternalIdentitiesId =
  os.deleteActorsActorIdExternalIdentitiesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getActors = os.getActors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActors = os.postActors.handler(async ({ input }) => { throw new Error('Not implemented') })
