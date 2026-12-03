import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCrmObjectTags202609ObjectTypeId = os.getCrmObjectTags202609ObjectTypeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCrmObjectTags202609ObjectTypeId = os.postCrmObjectTags202609ObjectTypeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCrmObjectTags202609ObjectTypeIdTagId =
  os.getCrmObjectTags202609ObjectTypeIdTagId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCrmObjectTags202609ObjectTypeIdTagId =
  os.putCrmObjectTags202609ObjectTypeIdTagId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCrmObjectTags202609ObjectTypeIdTagId =
  os.deleteCrmObjectTags202609ObjectTypeIdTagId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCrmObjectTags202609ObjectTypeIdTagId =
  os.patchCrmObjectTags202609ObjectTypeIdTagId.handler(async ({ input }) => { throw new Error('Not implemented') })
