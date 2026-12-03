import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDataAttributes = os.getDataAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDataAttributes = os.postDataAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDataAttributesDataAttributeId = os.putDataAttributesDataAttributeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
