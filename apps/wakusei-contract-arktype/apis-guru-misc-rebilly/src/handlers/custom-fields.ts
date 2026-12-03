import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCustomFieldsResource = os.getCustomFieldsResource.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCustomFieldsResourceName = os.getCustomFieldsResourceName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCustomFieldsResourceName = os.putCustomFieldsResourceName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
