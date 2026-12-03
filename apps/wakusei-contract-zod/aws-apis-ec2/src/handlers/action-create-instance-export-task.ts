import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateInstanceExportTask = os.getActionCreateInstanceExportTask.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCreateInstanceExportTask = os.postActionCreateInstanceExportTask.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
