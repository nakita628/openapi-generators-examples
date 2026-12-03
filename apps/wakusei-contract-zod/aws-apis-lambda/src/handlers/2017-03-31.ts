import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const get20170331TagsARN = os.get20170331TagsARN.handler(async ({ input }) => { throw new Error('Not implemented') })
export const post20170331TagsARN = os.post20170331TagsARN.handler(async ({ input }) => { throw new Error('Not implemented') })
export const delete20170331TagsARNTagKeys = os.delete20170331TagsARNTagKeys.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
