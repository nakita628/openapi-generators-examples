import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getImportErrors = os.getImportErrors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getImportErrorsImportErrorId = os.getImportErrorsImportErrorId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
