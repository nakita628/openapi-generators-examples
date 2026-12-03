import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ district_key: v.string() }))
  .output(v.array(EventSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDistrictDistrictKeyEventsKeys = os
  .route({
    method: 'GET',
    path: '/district/{district_key}/events/keys',
    tags: ['district', 'event', 'list'],
    description: 'Gets a list of event keys for events in the given district.',
    successDescription: 'Successful response',
  })
  .input(v.object({ district_key: v.string() }))
  .output(v.pipe(v.array(v.string()), v.description('Array of Event Keys')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDistrictDistrictKeyEventsSimple = os
  .route({
    method: 'GET',
    path: '/district/{district_key}/events/simple',
    tags: ['district', 'event', 'list'],
    description: 'Gets a short-form list of events in the given district.',
    successDescription: 'Successful response',
  })
  .input(v.object({ district_key: v.string() }))
  .output(v.array(EventSimpleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDistrictDistrictKeyRankings = os
  .route({
    method: 'GET',
    path: '/district/{district_key}/rankings',
    tags: ['district', 'team', 'list'],
    description: 'Gets a list of team district rankings for the given district.',
    successDescription: 'Successful response',
  })
  .input(v.object({ district_key: v.string() }))
  .output(v.array(DistrictRankingSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDistrictDistrictKeyTeams = os
  .route({
    method: 'GET',
    path: '/district/{district_key}/teams',
    tags: ['district', 'team', 'list'],
    description: 'Gets a list of `Team` objects that competed in events in the given district.',
    successDescription: 'Successful response',
  })
  .input(v.object({ district_key: v.string() }))
  .output(v.array(TeamSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDistrictDistrictKeyTeamsKeys = os
  .route({
    method: 'GET',
    path: '/district/{district_key}/teams/keys',
    tags: ['district', 'team', 'list'],
    description: 'Gets a list of `Team` objects that competed in events in the given district.',
    successDescription: 'Successful response',
  })
  .input(v.object({ district_key: v.string() }))
  .output(v.pipe(v.array(v.string()), v.description('Array of Team Keys')))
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
  .input(v.object({ district_key: v.string() }))
  .output(v.array(TeamSimpleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
