import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAutomationSequences202609 = os.getAutomationSequences202609.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAutomationSequences202609Enrollments =
  os.postAutomationSequences202609Enrollments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAutomationSequences202609EnrollmentsContactContactId =
  os.getAutomationSequences202609EnrollmentsContactContactId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAutomationSequences202609ServiceaccountsEnrollments =
  os.postAutomationSequences202609ServiceaccountsEnrollments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAutomationSequences202609ServiceaccountsSequences =
  os.getAutomationSequences202609ServiceaccountsSequences.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAutomationSequences202609ServiceaccountsSequences =
  os.postAutomationSequences202609ServiceaccountsSequences.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAutomationSequences202609ServiceaccountsSequencesSequenceId =
  os.getAutomationSequences202609ServiceaccountsSequencesSequenceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAutomationSequences202609ServiceaccountsSequencesSequenceId =
  os.putAutomationSequences202609ServiceaccountsSequencesSequenceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAutomationSequences202609ServiceaccountsSequencesSequenceId =
  os.deleteAutomationSequences202609ServiceaccountsSequencesSequenceId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformance =
  os.getAutomationSequences202609ServiceaccountsSequencesSequenceIdPerformance.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getAutomationSequences202609SequenceId =
  os.getAutomationSequences202609SequenceId.handler(async ({ input }) => { throw new Error('Not implemented') })
