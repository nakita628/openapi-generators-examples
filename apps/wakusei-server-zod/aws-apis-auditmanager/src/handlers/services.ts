import { os } from '@orpc/server'
import { GetServicesInScopeResponseSchema } from '../components'

export const getServices = os
  .route({
    method: 'GET',
    path: '/services',
    description:
      'Returns a list of all of the Amazon Web Services that you can choose to include in your assessment. When you <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_CreateAssessment.html">create an assessment</a>, specify which of these services you want to include to narrow the assessment\'s <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_Scope.html">scope</a>.',
    successDescription: 'Success',
  })
  .output(GetServicesInScopeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
