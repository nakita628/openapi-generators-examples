import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNotesNoteId = os.getNotesNoteId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteNotesNoteId = os.deleteNotesNoteId.handler(async ({ input }) => { throw new Error('Not implemented') })
