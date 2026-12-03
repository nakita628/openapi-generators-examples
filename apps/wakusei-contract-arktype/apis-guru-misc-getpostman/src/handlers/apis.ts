import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApis = os.getApis.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApis = os.postApis.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApisApiId = os.getApisApiId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApisApiId = os.putApisApiId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApisApiId = os.deleteApisApiId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApisApiIdVersions = os.getApisApiIdVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApisApiIdVersions = os.postApisApiIdVersions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApisApiIdVersionsApiVersionId = os.getApisApiIdVersionsApiVersionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putApisApiIdVersionsApiVersionId = os.putApisApiIdVersionsApiVersionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApisApiIdVersionsApiVersionId = os.deleteApisApiIdVersionsApiVersionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApisApiIdVersionsApiVersionIdContracttest =
  os.getApisApiIdVersionsApiVersionIdContracttest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApisApiIdVersionsApiVersionIdDocumentation =
  os.getApisApiIdVersionsApiVersionIdDocumentation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApisApiIdVersionsApiVersionIdEnvironment =
  os.getApisApiIdVersionsApiVersionIdEnvironment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApisApiIdVersionsApiVersionIdIntegrationtest =
  os.getApisApiIdVersionsApiVersionIdIntegrationtest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApisApiIdVersionsApiVersionIdMonitor =
  os.getApisApiIdVersionsApiVersionIdMonitor.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApisApiIdVersionsApiVersionIdRelations =
  os.getApisApiIdVersionsApiVersionIdRelations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApisApiIdVersionsApiVersionIdRelations =
  os.postApisApiIdVersionsApiVersionIdRelations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApisApiIdVersionsApiVersionIdSchemas =
  os.postApisApiIdVersionsApiVersionIdSchemas.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApisApiIdVersionsApiVersionIdSchemasSchemaId =
  os.getApisApiIdVersionsApiVersionIdSchemasSchemaId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApisApiIdVersionsApiVersionIdSchemasSchemaId =
  os.putApisApiIdVersionsApiVersionIdSchemasSchemaId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApisApiIdVersionsApiVersionIdSchemasSchemaIdCollections =
  os.postApisApiIdVersionsApiVersionIdSchemasSchemaIdCollections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApisApiIdVersionsApiVersionIdTestsuite =
  os.getApisApiIdVersionsApiVersionIdTestsuite.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putApisApiIdVersionsApiVersionIdEntityTypeEntityIdSyncWithSchema =
  os.putApisApiIdVersionsApiVersionIdEntityTypeEntityIdSyncWithSchema.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
