import { os } from '@orpc/server'
import { type } from 'arktype'
import { OnboardingThemeSchema, OnboardingThemesSchema } from '../components'

export const getThemes = os
  .route({
    method: 'GET',
    path: '/themes',
    tags: ['Hosted Onboarding'],
    summary: 'Get a list of hosted onboarding page themes',
    description:
      'Returns a list of hosted onboarding page themes.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .output(OnboardingThemesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getThemesId = os
  .route({
    method: 'GET',
    path: '/themes/{id}',
    tags: ['Hosted Onboarding'],
    summary: 'Get an onboarding link theme',
    description:
      'Returns the details of the theme identified in the path.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(type({ id: type('string') }))
  .output(OnboardingThemeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
