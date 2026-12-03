import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateDistributionLinksSchema,
  DistributionsResponseSchema,
  RetrieveDistributionLinksResponseSchema,
} from '../components'

export const getDistributions = os
  .route({
    method: 'GET',
    path: '/distributions',
    summary: 'Get distributions for survey',
    description: 'Gets all distributions for a given survey',
    successDescription: 'Distributions',
  })
  .input(type({ surveyId: type('string') }))
  .output(DistributionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDistributions = os
  .route({
    method: 'POST',
    path: '/distributions',
    summary: 'Generate distribution links',
    description: 'Geneates links for individual distribution',
  })
  .input(CreateDistributionLinksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDistributionsDistributionIdLinks = os
  .route({
    method: 'GET',
    path: '/distributions/{DistributionId}/links',
    summary: 'Retrieve distribution links',
    description: 'Retrieves all the individual links for a given distribution',
    successDescription: 'Generated list of links',
  })
  .input(type({ DistributionId: type('string'), surveyId: type('string') }))
  .output(RetrieveDistributionLinksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
