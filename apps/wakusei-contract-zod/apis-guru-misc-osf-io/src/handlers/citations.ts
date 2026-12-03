import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCitationsStyles = os.getCitationsStyles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCitationsStylesStyleId = os.getCitationsStylesStyleId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
