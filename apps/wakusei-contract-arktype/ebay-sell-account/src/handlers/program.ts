import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProgramGetOptedInPrograms = os.getProgramGetOptedInPrograms.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProgramOptIn = os.postProgramOptIn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProgramOptOut = os.postProgramOptOut.handler(async ({ input }) => { throw new Error('Not implemented') })
