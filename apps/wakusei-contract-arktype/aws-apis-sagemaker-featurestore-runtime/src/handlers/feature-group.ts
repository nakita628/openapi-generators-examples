import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const deleteFeatureGroupFeatureGroupNameRecordIdentifierValueAsStringEventTime =
  os.deleteFeatureGroupFeatureGroupNameRecordIdentifierValueAsStringEventTime.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getFeatureGroupFeatureGroupNameRecordIdentifierValueAsString =
  os.getFeatureGroupFeatureGroupNameRecordIdentifierValueAsString.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putFeatureGroupFeatureGroupName = os.putFeatureGroupFeatureGroupName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
