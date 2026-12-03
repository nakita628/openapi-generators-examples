import { os } from '@orpc/server'
import { GetPciUrlRequestSchema, GetPciUrlResponseSchema } from '../components'

export const postGetPciQuestionnaireUrl = os
  .route({
    method: 'POST',
    path: '/getPciQuestionnaireUrl',
    tags: ['PCI Compliance Questionnaire Page'],
    summary: 'Get a link to a PCI compliance questionnaire',
    description:
      'Returns a link to a PCI compliance questionnaire that you can send to your account holder.\n > You should only use this endpoint if you have a [partner platform setup](https://docs.adyen.com/classic-platforms/platforms-for-partners).',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(GetPciUrlRequestSchema)
  .output(GetPciUrlResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
