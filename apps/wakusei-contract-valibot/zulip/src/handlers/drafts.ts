import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDrafts = os.getDrafts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDrafts = os.postDrafts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDraftsDraftId = os.deleteDraftsDraftId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDraftsDraftId = os.patchDraftsDraftId.handler(async ({ input }) => { throw new Error('Not implemented') })
