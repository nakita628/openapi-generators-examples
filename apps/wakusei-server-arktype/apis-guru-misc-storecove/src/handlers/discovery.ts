import { os } from '@orpc/server'
import {
  CountrySpecificationsSchema,
  DiscoverableParticipantSchema,
  DiscoveredParticipantSchema,
} from '../components'

export const postDiscoveryExists = os
  .route({
    method: 'POST',
    path: '/discovery/exists',
    tags: ['Discovery'],
    summary: 'Discover Network Participant Existence',
    description: 'Discover if a network participant exists.',
    successDescription: 'Success',
  })
  .input(DiscoverableParticipantSchema)
  .output(DiscoveredParticipantSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDiscoveryIdentifiers = os
  .route({
    method: 'GET',
    path: '/discovery/identifiers',
    tags: ['Discovery'],
    summary: 'Discover Country Identifiers ** EXPERIMENTAL',
    description:
      'Discover the identifiers used in each country, for routing, for legal identification as well as for tax identification purposes. We are currently testing this endpoint with selected Customers. If you would like to participate, please contact us.',
    successDescription: 'Success',
  })
  .output(CountrySpecificationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDiscoveryReceives = os
  .route({
    method: 'POST',
    path: '/discovery/receives',
    tags: ['Discovery'],
    summary: 'Disover Network Participant',
    description: 'Discover a network participant and capabilities.',
    successDescription: 'Success',
  })
  .input(DiscoverableParticipantSchema)
  .output(DiscoveredParticipantSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
