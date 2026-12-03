import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1beta1Name = os.getV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1beta1Name = os.deleteV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1NameOperations = os.getV1beta1NameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1NameCancel = os.postV1beta1NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1NameWait = os.postV1beta1NameWait.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1ParentScansAnalyzePackages =
  os.postV1beta1ParentScansAnalyzePackages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentVulnerabilities = os.getV1beta1ParentVulnerabilities.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
