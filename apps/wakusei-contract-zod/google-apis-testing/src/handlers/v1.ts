import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1ApplicationDetailServiceGetApkDetails =
  os.postV1ApplicationDetailServiceGetApkDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsProjectIdTestMatrices = os.postV1ProjectsProjectIdTestMatrices.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ProjectsProjectIdTestMatricesTestMatrixId =
  os.getV1ProjectsProjectIdTestMatricesTestMatrixId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ProjectsProjectIdTestMatricesTestMatrixIdCancel =
  os.postV1ProjectsProjectIdTestMatricesTestMatrixIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1TestEnvironmentCatalogEnvironmentType =
  os.getV1TestEnvironmentCatalogEnvironmentType.handler(async ({ input }) => { throw new Error('Not implemented') })
