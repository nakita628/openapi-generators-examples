import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameLocations = os.getV1NameLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameOperations = os.getV1NameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameCancel = os.postV1NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameRestore = os.postV1NameRestore.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameRevert = os.postV1NameRevert.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentBackups = os.getV1ParentBackups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentBackups = os.postV1ParentBackups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentInstances = os.getV1ParentInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentInstances = os.postV1ParentInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentSnapshots = os.getV1ParentSnapshots.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentSnapshots = os.postV1ParentSnapshots.handler(async ({ input }) => { throw new Error('Not implemented') })
