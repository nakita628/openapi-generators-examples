import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPatientmanagementDiagnoses = os.getPatientmanagementDiagnoses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPatientmanagementLookuptypes = os.getPatientmanagementLookuptypes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPatientmanagementValidate = os.postPatientmanagementValidate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPatientmanagementUserIdGroupGroupIdIdentifierIdentifierId =
  os.getPatientmanagementUserIdGroupGroupIdIdentifierIdentifierId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPatientmanagementUserIdGroupGroupIdIdentifierIdentifierId =
  os.postPatientmanagementUserIdGroupGroupIdIdentifierIdentifierId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdSurgeries =
  os.postPatientmanagementUserIdGroupGroupIdIdentifierIdentifierIdSurgeries.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
