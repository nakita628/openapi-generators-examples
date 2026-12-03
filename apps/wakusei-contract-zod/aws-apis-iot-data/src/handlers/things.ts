import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getThingsThingNameShadow = os.getThingsThingNameShadow.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postThingsThingNameShadow = os.postThingsThingNameShadow.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteThingsThingNameShadow = os.deleteThingsThingNameShadow.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
