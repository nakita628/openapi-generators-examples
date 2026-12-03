import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1HashesSearch = os.getV1HashesSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ThreatListsComputeDiff = os.getV1ThreatListsComputeDiff.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1UrisSearch = os.getV1UrisSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameOperations = os.getV1NameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameCancel = os.postV1NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentSubmissions = os.postV1ParentSubmissions.handler(async ({ input }) => { throw new Error('Not implemented') })
