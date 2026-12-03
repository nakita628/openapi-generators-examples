import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNomination = os.getNomination.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNominationCongress = os.getNominationCongress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNominationCongressNominationNumber =
  os.getNominationCongressNominationNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNominationCongressNominationNumberOrdinal =
  os.getNominationCongressNominationNumberOrdinal.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNominationCongressNominationNumberActions =
  os.getNominationCongressNominationNumberActions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNominationCongressNominationNumberCommittees =
  os.getNominationCongressNominationNumberCommittees.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNominationCongressNominationNumberHearings =
  os.getNominationCongressNominationNumberHearings.handler(async ({ input }) => { throw new Error('Not implemented') })
