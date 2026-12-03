import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCancelImportTask = os.getActionCancelImportTask.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionCancelImportTask = os.postActionCancelImportTask.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
