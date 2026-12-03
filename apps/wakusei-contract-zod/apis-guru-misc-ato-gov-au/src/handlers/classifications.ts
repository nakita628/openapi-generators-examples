import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getClassificationsAddressTypes = os.getClassificationsAddressTypes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getClassificationsBusinessNameLifecycleStates =
  os.getClassificationsBusinessNameLifecycleStates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClassificationsElectronicAddressTypes =
  os.getClassificationsElectronicAddressTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClassificationsGenders = os.getClassificationsGenders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getClassificationsLegalEntityTypes = os.getClassificationsLegalEntityTypes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getClassificationsLicenseLifecycleStates =
  os.getClassificationsLicenseLifecycleStates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClassificationsLicenseTypes = os.getClassificationsLicenseTypes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getClassificationsNameDirections = os.getClassificationsNameDirections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getClassificationsNamePrefixes = os.getClassificationsNamePrefixes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getClassificationsNameTypes = os.getClassificationsNameTypes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getClassificationsRegisteredIdentifierTypes =
  os.getClassificationsRegisteredIdentifierTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClassificationsRoles = os.getClassificationsRoles.handler(async ({ input }) => { throw new Error('Not implemented') })
