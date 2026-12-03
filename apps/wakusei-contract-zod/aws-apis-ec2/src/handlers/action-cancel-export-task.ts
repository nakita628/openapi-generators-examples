import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCancelExportTask = os.getActionCancelExportTask.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCancelExportTask = os.postActionCancelExportTask.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
