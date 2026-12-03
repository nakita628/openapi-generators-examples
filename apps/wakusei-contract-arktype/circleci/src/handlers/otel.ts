import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOtelExporters = os.getOtelExporters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOtelExporters = os.postOtelExporters.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOtelExportersOtelExporterId = os.deleteOtelExportersOtelExporterId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
