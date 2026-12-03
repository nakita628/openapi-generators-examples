import { oc } from '@orpc/contract'
import {
  GetOnboardingUrlRequestSchema,
  GetOnboardingUrlResponseSchema,
  GetPciUrlRequestSchema,
  GetPciUrlResponseSchema,
} from './components'

export const contract = {
  postGetOnboardingUrl: oc
    .route({
      method: 'POST',
      path: '/getOnboardingUrl',
      tags: ['Hosted Onboarding Page'],
      summary: 'Get a link to a Adyen-hosted onboarding page',
      description:
        'Returns a link to an Adyen-hosted onboarding page (HOP) that you can send to your account holder. For more information on how to use HOP, refer to [Hosted onboarding](https://docs.adyen.com/classic-platforms/onboard-users/hosted-onboarding-page).',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(GetOnboardingUrlRequestSchema)
    .output(GetOnboardingUrlResponseSchema),
  postGetPciQuestionnaireUrl: oc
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
    .output(GetPciUrlResponseSchema),
}
