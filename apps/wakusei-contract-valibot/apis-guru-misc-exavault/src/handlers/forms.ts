import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getForms = os.getForms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormsEntriesId = os.getFormsEntriesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFormsEntriesId = os.deleteFormsEntriesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFormsId = os.getFormsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchFormsId = os.patchFormsId.handler(async ({ input }) => { throw new Error('Not implemented') })
