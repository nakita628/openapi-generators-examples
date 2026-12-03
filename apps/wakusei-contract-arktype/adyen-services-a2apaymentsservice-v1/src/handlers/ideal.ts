import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postIdealProfileAuthLink = os.postIdealProfileAuthLink.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postIdealProfileAuthenticate = os.postIdealProfileAuthenticate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postIdealProfileRegister = os.postIdealProfileRegister.handler(async ({ input }) => { throw new Error('Not implemented') })
