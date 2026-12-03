import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGlossaryPageNameMediaTypeExtension =
  os.getGlossaryPageNameMediaTypeExtension.handler(async ({ input }) => { throw new Error('Not implemented') })
