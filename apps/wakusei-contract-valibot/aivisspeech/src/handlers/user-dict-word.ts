import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postUserDictWord = os.postUserDictWord.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUserDictWordWordUuid = os.putUserDictWordWordUuid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUserDictWordWordUuid = os.deleteUserDictWordWordUuid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
