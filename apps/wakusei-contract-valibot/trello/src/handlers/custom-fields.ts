import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCustomFields = os.postCustomFields.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCustomFieldsId = os.getCustomFieldsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCustomFieldsId = os.putCustomFieldsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCustomFieldsId = os.deleteCustomFieldsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCustomFieldsIdOptions = os.getCustomFieldsIdOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCustomFieldsIdOptions = os.postCustomFieldsIdOptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCustomFieldsIdOptionsIdCustomFieldOption =
  os.getCustomFieldsIdOptionsIdCustomFieldOption.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCustomFieldsIdOptionsIdCustomFieldOption =
  os.deleteCustomFieldsIdOptionsIdCustomFieldOption.handler(async ({ input }) => { throw new Error('Not implemented') })
