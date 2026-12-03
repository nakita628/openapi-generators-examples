import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCommittee = os.getCommittee.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCommitteeChamber = os.getCommitteeChamber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCommitteeCongress = os.getCommitteeCongress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCommitteeCongressChamber = os.getCommitteeCongressChamber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCommitteeChamberCommitteeCode = os.getCommitteeChamberCommitteeCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCommitteeCongressChamberCommitteeCode =
  os.getCommitteeCongressChamberCommitteeCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCommitteeChamberCommitteeCodeBills =
  os.getCommitteeChamberCommitteeCodeBills.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCommitteeChamberCommitteeCodeReports =
  os.getCommitteeChamberCommitteeCodeReports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCommitteeChamberCommitteeCodeNominations =
  os.getCommitteeChamberCommitteeCodeNominations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCommitteeChamberCommitteeCodeHouseCommunication =
  os.getCommitteeChamberCommitteeCodeHouseCommunication.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCommitteeChamberCommitteeCodeSenateCommunication =
  os.getCommitteeChamberCommitteeCodeSenateCommunication.handler(async ({ input }) => { throw new Error('Not implemented') })
