import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DistrictRankingSchema,
  EventSchema,
  EventSimpleSchema,
  TeamSchema,
  TeamSimpleSchema,
} from '../components'

export const getDistrictDistrictKeyEvents = os
  .route({
    method: 'GET',
    path: '/district/{district_key}/events',
    tags: ['district', 'event', 'list'],
    description: 'Gets a list of events in the given district.',
    successDescription: 'Successful response',
  })
  .input(type({ district_key: type('string') }))
  .output(type(EventSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDistrictDistrictKeyEventsKeys = os
  .route({
    method: 'GET',
    path: '/district/{district_key}/events/keys',
    tags: ['district', 'event', 'list'],
    description: 'Gets a list of event keys for events in the given district.',
    successDescription: 'Successful response',
  })
  .input(type({ district_key: type('string') }))
  .output(type('string[]').describe('Array of Event Keys'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDistrictDistrictKeyEventsSimple = os
  .route({
    method: 'GET',
    path: '/district/{district_key}/events/simple',
    tags: ['district', 'event', 'list'],
    description: 'Gets a short-form list of events in the given district.',
    successDescription: 'Successful response',
  })
  .input(type({ district_key: type('string') }))
  .output(type(EventSimpleSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDistrictDistrictKeyRankings = os
  .route({
    method: 'GET',
    path: '/district/{district_key}/rankings',
    tags: ['district', 'team', 'list'],
    description: 'Gets a list of team district rankings for the given district.',
    successDescription: 'Successful response',
  })
  .input(type({ district_key: type('string') }))
  .output(type(DistrictRankingSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDistrictDistrictKeyTeams = os
  .route({
    method: 'GET',
    path: '/district/{district_key}/teams',
    tags: ['district', 'team', 'list'],
    description: 'Gets a list of `Team` objects that competed in events in the given district.',
    successDescription: 'Successful response',
  })
  .input(type({ district_key: type('string') }))
  .output(type(TeamSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDistrictDistrictKeyTeamsKeys = os
  .route({
    method: 'GET',
    path: '/district/{district_key}/teams/keys',
    tags: ['district', 'team', 'list'],
    description: 'Gets a list of `Team` objects that competed in events in the given district.',
    successDescription: 'Successful response',
  })
  .input(type({ district_key: type('string') }))
  .output(type('string[]').describe('Array of Team Keys'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDistrictDistrictKeyTeamsSimple = os
  .route({
    method: 'GET',
    path: '/district/{district_key}/teams/simple',
    tags: ['district', 'team', 'list'],
    description:
      'Gets a short-form list of `Team` objects that competed in events in the given district.',
    successDescription: 'Successful response',
  })
  .input(type({ district_key: type('string') }))
  .output(type(TeamSimpleSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
