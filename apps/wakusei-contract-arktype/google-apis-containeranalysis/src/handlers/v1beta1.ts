import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1beta1Name = os.getV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1beta1Name = os.deleteV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1beta1Name = os.patchV1beta1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1NameNotes = os.getV1beta1NameNotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1NameOccurrences = os.getV1beta1NameOccurrences.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1ParentNotes = os.getV1beta1ParentNotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1ParentNotes = os.postV1beta1ParentNotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1ParentNotesBatchCreate = os.postV1beta1ParentNotesBatchCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1beta1ParentOccurrences = os.getV1beta1ParentOccurrences.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ParentOccurrences = os.postV1beta1ParentOccurrences.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ParentOccurrencesBatchCreate =
  os.postV1beta1ParentOccurrencesBatchCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1beta1ParentOccurrencesVulnerabilitySummary =
  os.getV1beta1ParentOccurrencesVulnerabilitySummary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1beta1ResourceGetIamPolicy = os.postV1beta1ResourceGetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ResourceSetIamPolicy = os.postV1beta1ResourceSetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1beta1ResourceTestIamPermissions =
  os.postV1beta1ResourceTestIamPermissions.handler(async ({ input }) => { throw new Error('Not implemented') })
