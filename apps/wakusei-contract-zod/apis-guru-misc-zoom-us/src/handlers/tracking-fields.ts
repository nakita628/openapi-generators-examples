import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTrackingFields = os.getTrackingFields.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTrackingFields = os.postTrackingFields.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTrackingFieldsFieldId = os.getTrackingFieldsFieldId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTrackingFieldsFieldId = os.deleteTrackingFieldsFieldId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchTrackingFieldsFieldId = os.patchTrackingFieldsFieldId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
