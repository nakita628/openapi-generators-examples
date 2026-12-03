import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXExplorerEnabled = os.postXExplorerEnabled.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchXExplorerEnabled = os.patchXExplorerEnabled.handler(async ({ input }) => { throw new Error('Not implemented') })
