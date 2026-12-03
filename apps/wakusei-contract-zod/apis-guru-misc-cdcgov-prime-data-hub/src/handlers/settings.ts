import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSettingsOrganizations = os.getSettingsOrganizations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsOrganizationsOrganizationName =
  os.getSettingsOrganizationsOrganizationName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSettingsOrganizationsOrganizationName =
  os.putSettingsOrganizationsOrganizationName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSettingsOrganizationsOrganizationName =
  os.deleteSettingsOrganizationsOrganizationName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsOrganizationsOrganizationNameReceivers =
  os.getSettingsOrganizationsOrganizationNameReceivers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsOrganizationsOrganizationNameReceiversReceiverName =
  os.getSettingsOrganizationsOrganizationNameReceiversReceiverName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSettingsOrganizationsOrganizationNameReceiversReceiverName =
  os.putSettingsOrganizationsOrganizationNameReceiversReceiverName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSettingsOrganizationsOrganizationNameReceiversReceiverName =
  os.deleteSettingsOrganizationsOrganizationNameReceiversReceiverName.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getSettingsOrganizationsOrganizationNameSenders =
  os.getSettingsOrganizationsOrganizationNameSenders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSettingsOrganizationsOrganizationNameSendersSenderName =
  os.getSettingsOrganizationsOrganizationNameSendersSenderName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSettingsOrganizationsOrganizationNameSendersSenderName =
  os.putSettingsOrganizationsOrganizationNameSendersSenderName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSettingsOrganizationsOrganizationNameSendersSenderName =
  os.deleteSettingsOrganizationsOrganizationNameSendersSenderName.handler(async ({ input }) => { throw new Error('Not implemented') })
