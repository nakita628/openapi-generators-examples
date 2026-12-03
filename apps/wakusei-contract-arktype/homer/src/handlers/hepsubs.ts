import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getHepsubs = os.getHepsubs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postHepsubs = os.postHepsubs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHepsubsHepsubId = os.getHepsubsHepsubId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putHepsubsHepsubId = os.putHepsubsHepsubId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteHepsubsHepsubId = os.deleteHepsubsHepsubId.handler(async ({ input }) => { throw new Error('Not implemented') })
