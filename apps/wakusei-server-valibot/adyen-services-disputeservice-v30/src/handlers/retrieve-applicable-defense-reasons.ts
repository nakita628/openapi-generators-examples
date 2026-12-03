import { os } from '@orpc/server'
import { DefenseReasonsRequestSchema, DefenseReasonsResponseSchema } from '../components'

export const postRetrieveApplicableDefenseReasons = os
  .route({
    method: 'POST',
    path: '/retrieveApplicableDefenseReasons',
    tags: ['General'],
    summary: 'Get applicable defense reasons',
    description: 'Returns a list of all applicable defense reasons to defend a specific dispute.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(DefenseReasonsRequestSchema)
  .output(DefenseReasonsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
