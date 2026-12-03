import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFineTunes = os.getFineTunes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFineTunes = os.postFineTunes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFineTunesFineTuneId = os.getFineTunesFineTuneId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFineTunesFineTuneIdCancel = os.postFineTunesFineTuneIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getFineTunesFineTuneIdEvents = os.getFineTunesFineTuneIdEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
