import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postMigrationReindexIndexCancel = os.postMigrationReindexIndexCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getMigrationReindexIndexStatus = os.getMigrationReindexIndexStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMigrationReindex = os.postMigrationReindex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMigrationDeprecations = os.getMigrationDeprecations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMigrationSystemFeatures = os.getMigrationSystemFeatures.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postMigrationSystemFeatures = os.postMigrationSystemFeatures.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
