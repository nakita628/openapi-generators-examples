import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCustomFields = os.postCustomFields.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCustomFieldsCustomFieldGid = os.getCustomFieldsCustomFieldGid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCustomFieldsCustomFieldGid = os.putCustomFieldsCustomFieldGid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCustomFieldsCustomFieldGid = os.deleteCustomFieldsCustomFieldGid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCustomFieldsCustomFieldGidEnumOptions =
  os.postCustomFieldsCustomFieldGidEnumOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCustomFieldsCustomFieldGidEnumOptionsInsert =
  os.postCustomFieldsCustomFieldGidEnumOptionsInsert.handler(async ({ input }) => { throw new Error('Not implemented') })
