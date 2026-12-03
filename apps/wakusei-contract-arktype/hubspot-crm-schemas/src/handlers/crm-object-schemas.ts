import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCrmObjectSchemas202609Schemas = os.getCrmObjectSchemas202609Schemas.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCrmObjectSchemas202609Schemas = os.postCrmObjectSchemas202609Schemas.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCrmObjectSchemas202609SchemasBatchRead =
  os.postCrmObjectSchemas202609SchemasBatchRead.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCrmObjectSchemas202609SchemasObjectType =
  os.getCrmObjectSchemas202609SchemasObjectType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCrmObjectSchemas202609SchemasObjectType =
  os.deleteCrmObjectSchemas202609SchemasObjectType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCrmObjectSchemas202609SchemasObjectType =
  os.patchCrmObjectSchemas202609SchemasObjectType.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCrmObjectSchemas202609SchemasObjectTypeAssociations =
  os.postCrmObjectSchemas202609SchemasObjectTypeAssociations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCrmObjectSchemas202609SchemasObjectTypeAssociationsAssociationIdentifier =
  os.deleteCrmObjectSchemas202609SchemasObjectTypeAssociationsAssociationIdentifier.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
