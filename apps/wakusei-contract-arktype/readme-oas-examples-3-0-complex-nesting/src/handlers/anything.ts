import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAnythingTopLevelArray = os.postAnythingTopLevelArray.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAnythingTopLevelArray = os.putAnythingTopLevelArray.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnythingTopLevelObjectSimple = os.postAnythingTopLevelObjectSimple.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
