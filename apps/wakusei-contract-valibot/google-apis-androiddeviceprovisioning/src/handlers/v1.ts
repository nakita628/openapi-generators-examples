import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Customers = os.getV1Customers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PartnersMetadataOwnerIdDevicesDeviceIdMetadata =
  os.postV1PartnersMetadataOwnerIdDevicesDeviceIdMetadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1PartnersPartnerIdCustomers = os.getV1PartnersPartnerIdCustomers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1PartnersPartnerIdDevicesClaim = os.postV1PartnersPartnerIdDevicesClaim.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1PartnersPartnerIdDevicesClaimAsync =
  os.postV1PartnersPartnerIdDevicesClaimAsync.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PartnersPartnerIdDevicesFindByIdentifier =
  os.postV1PartnersPartnerIdDevicesFindByIdentifier.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PartnersPartnerIdDevicesFindByOwner =
  os.postV1PartnersPartnerIdDevicesFindByOwner.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PartnersPartnerIdDevicesUnclaim =
  os.postV1PartnersPartnerIdDevicesUnclaim.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PartnersPartnerIdDevicesUnclaimAsync =
  os.postV1PartnersPartnerIdDevicesUnclaimAsync.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PartnersPartnerIdDevicesUpdateMetadataAsync =
  os.postV1PartnersPartnerIdDevicesUpdateMetadataAsync.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentConfigurations = os.getV1ParentConfigurations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentConfigurations = os.postV1ParentConfigurations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentCustomers = os.getV1ParentCustomers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentCustomers = os.postV1ParentCustomers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentDevices = os.getV1ParentDevices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentDevicesApplyConfiguration =
  os.postV1ParentDevicesApplyConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentDevicesRemoveConfiguration =
  os.postV1ParentDevicesRemoveConfiguration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentDevicesUnclaim = os.postV1ParentDevicesUnclaim.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentDpcs = os.getV1ParentDpcs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentVendors = os.getV1ParentVendors.handler(async ({ input }) => { throw new Error('Not implemented') })
