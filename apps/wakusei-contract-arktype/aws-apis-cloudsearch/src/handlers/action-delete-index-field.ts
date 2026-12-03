import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDeleteIndexField = os.getActionDeleteIndexField.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDeleteIndexField = os.postActionDeleteIndexField.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
