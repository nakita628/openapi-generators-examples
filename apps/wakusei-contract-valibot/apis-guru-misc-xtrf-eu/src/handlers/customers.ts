import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCustomers = os.getCustomers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCustomers = os.postCustomers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCustomersIds = os.getCustomersIds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCustomersPersons = os.postCustomersPersons.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCustomersPersonsAccessToken = os.postCustomersPersonsAccessToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCustomersPersonsIds = os.getCustomersPersonsIds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCustomersPersonsPersonId = os.getCustomersPersonsPersonId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCustomersPersonsPersonId = os.putCustomersPersonsPersonId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCustomersPersonsPersonId = os.deleteCustomersPersonsPersonId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCustomersPersonsPersonIdContact = os.getCustomersPersonsPersonIdContact.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCustomersPersonsPersonIdContact = os.putCustomersPersonsPersonIdContact.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCustomersPersonsPersonIdCustomFields =
  os.getCustomersPersonsPersonIdCustomFields.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCustomersPersonsPersonIdCustomFields =
  os.putCustomersPersonsPersonIdCustomFields.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCustomersPriceListsPriceListId = os.deleteCustomersPriceListsPriceListId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCustomersCustomerId = os.getCustomersCustomerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCustomersCustomerId = os.putCustomersCustomerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCustomersCustomerId = os.deleteCustomersCustomerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCustomersCustomerIdAddress = os.getCustomersCustomerIdAddress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCustomersCustomerIdAddress = os.putCustomersCustomerIdAddress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCustomersCustomerIdCategories = os.getCustomersCustomerIdCategories.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCustomersCustomerIdCategories = os.putCustomersCustomerIdCategories.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCustomersCustomerIdContact = os.getCustomersCustomerIdContact.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCustomersCustomerIdContact = os.putCustomersCustomerIdContact.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCustomersCustomerIdCorrespondenceAddress =
  os.getCustomersCustomerIdCorrespondenceAddress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCustomersCustomerIdCorrespondenceAddress =
  os.putCustomersCustomerIdCorrespondenceAddress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCustomersCustomerIdCustomFields = os.getCustomersCustomerIdCustomFields.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCustomersCustomerIdCustomFields = os.putCustomersCustomerIdCustomFields.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCustomersCustomerIdCustomFieldsCustomFieldKey =
  os.getCustomersCustomerIdCustomFieldsCustomFieldKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCustomersCustomerIdCustomFieldsCustomFieldKey =
  os.putCustomersCustomerIdCustomFieldsCustomFieldKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCustomersCustomerIdIndustries = os.getCustomersCustomerIdIndustries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCustomersCustomerIdIndustries = os.putCustomersCustomerIdIndustries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
