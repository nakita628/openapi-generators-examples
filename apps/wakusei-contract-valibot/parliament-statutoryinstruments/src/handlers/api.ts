import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiV1BusinessItemId = os.getApiV1BusinessItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1LayingBody = os.getApiV1LayingBody.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1Procedure = os.getApiV1Procedure.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1ProcedureId = os.getApiV1ProcedureId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1ProposedNegativeStatutoryInstrument =
  os.getApiV1ProposedNegativeStatutoryInstrument.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1ProposedNegativeStatutoryInstrumentId =
  os.getApiV1ProposedNegativeStatutoryInstrumentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1ProposedNegativeStatutoryInstrumentIdBusinessItems =
  os.getApiV1ProposedNegativeStatutoryInstrumentIdBusinessItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiV1StatutoryInstrument = os.getApiV1StatutoryInstrument.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1StatutoryInstrumentId = os.getApiV1StatutoryInstrumentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiV1StatutoryInstrumentIdBusinessItems =
  os.getApiV1StatutoryInstrumentIdBusinessItems.handler(async ({ input }) => { throw new Error('Not implemented') })
