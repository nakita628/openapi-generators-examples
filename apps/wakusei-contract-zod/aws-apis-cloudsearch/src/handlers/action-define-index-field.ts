import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDefineIndexField = os.getActionDefineIndexField.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionDefineIndexField = os.postActionDefineIndexField.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
