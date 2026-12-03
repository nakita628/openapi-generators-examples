import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNotes = os.getNotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNotes = os.postNotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNotesNoteId = os.getNotesNoteId.handler(async ({ input }) => { throw new Error('Not implemented') })
