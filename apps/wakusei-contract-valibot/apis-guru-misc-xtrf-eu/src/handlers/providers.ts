import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProvidersIds = os.getProvidersIds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProvidersPersonsIds = os.getProvidersPersonsIds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProvidersPersonsPersonId = os.getProvidersPersonsPersonId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteProvidersPersonsPersonId = os.deleteProvidersPersonsPersonId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getProvidersPersonsPersonIdContact = os.getProvidersPersonsPersonIdContact.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getProvidersPersonsPersonIdCustomFields =
  os.getProvidersPersonsPersonIdCustomFields.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProvidersPersonsPersonIdNotificationInvitation =
  os.postProvidersPersonsPersonIdNotificationInvitation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteProvidersPriceListsPriceListId = os.deleteProvidersPriceListsPriceListId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getProvidersProviderId = os.getProvidersProviderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteProvidersProviderId = os.deleteProvidersProviderId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getProvidersProviderIdAddress = os.getProvidersProviderIdAddress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getProvidersProviderIdCompetencies = os.getProvidersProviderIdCompetencies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getProvidersProviderIdContact = os.getProvidersProviderIdContact.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getProvidersProviderIdCorrespondenceAddress =
  os.getProvidersProviderIdCorrespondenceAddress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProvidersProviderIdCustomFields = os.getProvidersProviderIdCustomFields.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProvidersProviderIdNotificationInvitation =
  os.postProvidersProviderIdNotificationInvitation.handler(async ({ input }) => { throw new Error('Not implemented') })
