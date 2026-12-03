import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getExtensionassociations = os.getExtensionassociations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postExtensionassociations = os.postExtensionassociations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getExtensionassociationsExtensionAssociationId =
  os.getExtensionassociationsExtensionAssociationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteExtensionassociationsExtensionAssociationId =
  os.deleteExtensionassociationsExtensionAssociationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchExtensionassociationsExtensionAssociationId =
  os.patchExtensionassociationsExtensionAssociationId.handler(async ({ input }) => { throw new Error('Not implemented') })
