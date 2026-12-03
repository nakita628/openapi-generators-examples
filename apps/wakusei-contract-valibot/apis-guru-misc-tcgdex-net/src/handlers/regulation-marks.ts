import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRegulationMarks = os.getRegulationMarks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRegulationMarksRegulationMark = os.getRegulationMarksRegulationMark.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
