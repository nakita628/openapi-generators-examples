import { os } from '@orpc/server'
import {
  ClientProjectStatsSchema,
  ClientStringStatsSchema,
  CommissionStatsSchema,
  PopularLanguagePairsSchema,
  ReportFilterSchema,
  StatsSchema,
} from '../components'

export const getStats = os
  .route({
    method: 'GET',
    path: '/stats',
    tags: ['User'],
    summary: 'View your account statistics',
    description: 'View your client and vendor statistics.',
    successDescription: 'Client and vendor statistics for your account',
  })
  .output(StatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsCommissions = os
  .route({
    method: 'GET',
    path: '/stats/commissions',
    tags: ['Stats'],
    summary: 'Returns the total commissions stats.',
    successDescription: "User's commission stats",
  })
  .output(CommissionStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStatsCommissions = os
  .route({
    method: 'POST',
    path: '/stats/commissions',
    tags: ['Stats'],
    summary: 'Returns the total commissions stats by report filter.',
    successDescription: "User's commission stats",
  })
  .input(ReportFilterSchema)
  .output(CommissionStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsPopularPairs = os
  .route({
    method: 'GET',
    path: '/stats/popular-pairs',
    tags: ['Stats'],
    summary: 'View your popular language pairs',
    successDescription: 'Your most ordered language pairs',
  })
  .output(PopularLanguagePairsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsProjects = os
  .route({
    method: 'GET',
    path: '/stats/projects',
    tags: ['Stats'],
    summary: 'View your project statistics',
    successDescription: 'Project statistics for your account',
  })
  .output(ClientProjectStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsStrings = os
  .route({
    method: 'GET',
    path: '/stats/strings',
    tags: ['Stats'],
    summary: 'View your translation statistics',
    successDescription: 'Translation statistics for your account',
  })
  .output(ClientStringStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
