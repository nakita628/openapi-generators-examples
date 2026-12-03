import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameAuthString = os.getV1NameAuthString.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameLocations = os.getV1NameLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameOperations = os.getV1NameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameCancel = os.postV1NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameExport = os.postV1NameExport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameFailover = os.postV1NameFailover.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameImport = os.postV1NameImport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameRescheduleMaintenance = os.postV1NameRescheduleMaintenance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1NameUpgrade = os.postV1NameUpgrade.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentInstances = os.getV1ParentInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentInstances = os.postV1ParentInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
