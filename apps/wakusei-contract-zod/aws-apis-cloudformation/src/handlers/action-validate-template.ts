import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionValidateTemplate = os.getActionValidateTemplate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionValidateTemplate = os.postActionValidateTemplate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
