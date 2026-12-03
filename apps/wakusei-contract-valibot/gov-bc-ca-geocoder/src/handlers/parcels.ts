import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getParcelsPidsSiteIDOutputFormat = os.getParcelsPidsSiteIDOutputFormat.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
