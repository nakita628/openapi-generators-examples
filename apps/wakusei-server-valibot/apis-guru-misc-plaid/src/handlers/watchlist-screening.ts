import { os } from '@orpc/server'
import {
  WatchlistScreeningEntityCreateRequestSchema,
  WatchlistScreeningEntityCreateResponseSchema,
  WatchlistScreeningEntityGetRequestSchema,
  WatchlistScreeningEntityGetResponseSchema,
  WatchlistScreeningEntityHistoryListRequestSchema,
  WatchlistScreeningEntityHistoryListResponseSchema,
  WatchlistScreeningEntityHitListRequestSchema,
  WatchlistScreeningEntityHitListResponseSchema,
  WatchlistScreeningEntityListRequestSchema,
  WatchlistScreeningEntityListResponseSchema,
  WatchlistScreeningEntityProgramGetRequestSchema,
  WatchlistScreeningEntityProgramGetResponseSchema,
  WatchlistScreeningEntityProgramListRequestSchema,
  WatchlistScreeningEntityProgramListResponseSchema,
  WatchlistScreeningEntityReviewCreateRequestSchema,
  WatchlistScreeningEntityReviewCreateResponseSchema,
  WatchlistScreeningEntityReviewListRequestSchema,
  WatchlistScreeningEntityReviewListResponseSchema,
  WatchlistScreeningEntityUpdateRequestSchema,
  WatchlistScreeningEntityUpdateResponseSchema,
  WatchlistScreeningIndividualCreateRequestSchema,
  WatchlistScreeningIndividualCreateResponseSchema,
  WatchlistScreeningIndividualGetRequestSchema,
  WatchlistScreeningIndividualGetResponseSchema,
  WatchlistScreeningIndividualHistoryListRequestSchema,
  WatchlistScreeningIndividualHistoryListResponseSchema,
  WatchlistScreeningIndividualHitListRequestSchema,
  WatchlistScreeningIndividualHitListResponseSchema,
  WatchlistScreeningIndividualListRequestSchema,
  WatchlistScreeningIndividualListResponseSchema,
  WatchlistScreeningIndividualProgramGetRequestSchema,
  WatchlistScreeningIndividualProgramGetResponseSchema,
  WatchlistScreeningIndividualProgramListRequestSchema,
  WatchlistScreeningIndividualProgramListResponseSchema,
  WatchlistScreeningIndividualReviewCreateRequestSchema,
  WatchlistScreeningIndividualReviewCreateResponseSchema,
  WatchlistScreeningIndividualReviewListRequestSchema,
  WatchlistScreeningIndividualReviewListResponseSchema,
  WatchlistScreeningIndividualUpdateRequestSchema,
  WatchlistScreeningIndividualUpdateResponseSchema,
} from '../components'

export const postWatchlistScreeningEntityCreate = os
  .route({
    method: 'POST',
    path: '/watchlist_screening/entity/create',
    tags: ['plaid'],
    summary: 'Create a watchlist screening for an entity',
    description:
      'Create a new entity watchlist screening to check your customer against watchlists defined in the associated entity watchlist program. If your associated program has ongoing screening enabled, this is the profile information that will be used to monitor your customer over time.',
  })
  .input(WatchlistScreeningEntityCreateRequestSchema)
  .output(WatchlistScreeningEntityCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWatchlistScreeningEntityGet = os
  .route({
    method: 'POST',
    path: '/watchlist_screening/entity/get',
    tags: ['plaid'],
    summary: 'Get an entity screening',
    description: 'Retrieve an entity watchlist screening.',
  })
  .input(WatchlistScreeningEntityGetRequestSchema)
  .output(WatchlistScreeningEntityGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWatchlistScreeningEntityHistoryList = os
  .route({
    method: 'POST',
    path: '/watchlist_screening/entity/history/list',
    tags: ['plaid'],
    summary: 'List history for entity watchlist screenings',
    description:
      'List all changes to the entity watchlist screening in reverse-chronological order. If the watchlist screening has not been edited, no history will be returned.',
  })
  .input(WatchlistScreeningEntityHistoryListRequestSchema)
  .output(WatchlistScreeningEntityHistoryListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWatchlistScreeningEntityHitList = os
  .route({
    method: 'POST',
    path: '/watchlist_screening/entity/hit/list',
    tags: ['plaid'],
    summary: 'List hits for entity watchlist screenings',
    description: 'List all hits for the entity watchlist screening.',
  })
  .input(WatchlistScreeningEntityHitListRequestSchema)
  .output(WatchlistScreeningEntityHitListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWatchlistScreeningEntityList = os
  .route({
    method: 'POST',
    path: '/watchlist_screening/entity/list',
    tags: ['plaid'],
    summary: 'List entity watchlist screenings',
    description: 'List all entity screenings.',
  })
  .input(WatchlistScreeningEntityListRequestSchema)
  .output(WatchlistScreeningEntityListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWatchlistScreeningEntityProgramGet = os
  .route({
    method: 'POST',
    path: '/watchlist_screening/entity/program/get',
    tags: ['plaid'],
    summary: 'Get entity watchlist screening program',
    description: 'Get an entity watchlist screening program',
  })
  .input(WatchlistScreeningEntityProgramGetRequestSchema)
  .output(WatchlistScreeningEntityProgramGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWatchlistScreeningEntityProgramList = os
  .route({
    method: 'POST',
    path: '/watchlist_screening/entity/program/list',
    tags: ['plaid'],
    summary: 'List entity watchlist screening programs',
    description: 'List all entity watchlist screening programs',
  })
  .input(WatchlistScreeningEntityProgramListRequestSchema)
  .output(WatchlistScreeningEntityProgramListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWatchlistScreeningEntityReviewCreate = os
  .route({
    method: 'POST',
    path: '/watchlist_screening/entity/review/create',
    tags: ['plaid'],
    summary: 'Create a review for an entity watchlist screening',
    description:
      'Create a review for an entity watchlist screening. Reviews are compliance reports created by users in your organization regarding the relevance of potential hits found by Plaid.',
  })
  .input(WatchlistScreeningEntityReviewCreateRequestSchema)
  .output(WatchlistScreeningEntityReviewCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWatchlistScreeningEntityReviewList = os
  .route({
    method: 'POST',
    path: '/watchlist_screening/entity/review/list',
    tags: ['plaid'],
    summary: 'List reviews for entity watchlist screenings',
    description:
      'List all reviews for a particular entity watchlist screening. Reviews are compliance reports created by users in your organization regarding the relevance of potential hits found by Plaid.',
  })
  .input(WatchlistScreeningEntityReviewListRequestSchema)
  .output(WatchlistScreeningEntityReviewListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWatchlistScreeningEntityUpdate = os
  .route({
    method: 'POST',
    path: '/watchlist_screening/entity/update',
    tags: ['plaid'],
    summary: 'Update an entity screening',
    description: 'Update an entity watchlist screening.',
  })
  .input(WatchlistScreeningEntityUpdateRequestSchema)
  .output(WatchlistScreeningEntityUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWatchlistScreeningIndividualCreate = os
  .route({
    method: 'POST',
    path: '/watchlist_screening/individual/create',
    tags: ['plaid'],
    summary: 'Create a watchlist screening for a person',
    description:
      'Create a new Watchlist Screening to check your customer against watchlists defined in the associated Watchlist Program. If your associated program has ongoing screening enabled, this is the profile information that will be used to monitor your customer over time.',
  })
  .input(WatchlistScreeningIndividualCreateRequestSchema)
  .output(WatchlistScreeningIndividualCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWatchlistScreeningIndividualGet = os
  .route({
    method: 'POST',
    path: '/watchlist_screening/individual/get',
    tags: ['plaid'],
    summary: 'Retrieve an individual watchlist screening',
    description: 'Retrieve a previously created individual watchlist screening',
  })
  .input(WatchlistScreeningIndividualGetRequestSchema)
  .output(WatchlistScreeningIndividualGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWatchlistScreeningIndividualHistoryList = os
  .route({
    method: 'POST',
    path: '/watchlist_screening/individual/history/list',
    tags: ['plaid'],
    summary: 'List history for individual watchlist screenings',
    description:
      'List all changes to the individual watchlist screening in reverse-chronological order. If the watchlist screening has not been edited, no history will be returned.',
  })
  .input(WatchlistScreeningIndividualHistoryListRequestSchema)
  .output(WatchlistScreeningIndividualHistoryListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWatchlistScreeningIndividualHitList = os
  .route({
    method: 'POST',
    path: '/watchlist_screening/individual/hit/list',
    tags: ['plaid'],
    summary: 'List hits for individual watchlist screening',
    description: 'List all hits found by Plaid for a particular individual watchlist screening.',
  })
  .input(WatchlistScreeningIndividualHitListRequestSchema)
  .output(WatchlistScreeningIndividualHitListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWatchlistScreeningIndividualList = os
  .route({
    method: 'POST',
    path: '/watchlist_screening/individual/list',
    tags: ['plaid'],
    summary: 'List Individual Watchlist Screenings',
    description: 'List previously created watchlist screenings for individuals',
  })
  .input(WatchlistScreeningIndividualListRequestSchema)
  .output(WatchlistScreeningIndividualListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWatchlistScreeningIndividualProgramGet = os
  .route({
    method: 'POST',
    path: '/watchlist_screening/individual/program/get',
    tags: ['plaid'],
    summary: 'Get individual watchlist screening program',
    description: 'Get an individual watchlist screening program',
  })
  .input(WatchlistScreeningIndividualProgramGetRequestSchema)
  .output(WatchlistScreeningIndividualProgramGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWatchlistScreeningIndividualProgramList = os
  .route({
    method: 'POST',
    path: '/watchlist_screening/individual/program/list',
    tags: ['plaid'],
    summary: 'List individual watchlist screening programs',
    description: 'List all individual watchlist screening programs',
  })
  .input(WatchlistScreeningIndividualProgramListRequestSchema)
  .output(WatchlistScreeningIndividualProgramListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWatchlistScreeningIndividualReviewCreate = os
  .route({
    method: 'POST',
    path: '/watchlist_screening/individual/review/create',
    tags: ['plaid'],
    summary: 'Create a review for an individual watchlist screening',
    description:
      'Create a review for the individual watchlist screening. Reviews are compliance reports created by users in your organization regarding the relevance of potential hits found by Plaid.',
  })
  .input(WatchlistScreeningIndividualReviewCreateRequestSchema)
  .output(WatchlistScreeningIndividualReviewCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWatchlistScreeningIndividualReviewList = os
  .route({
    method: 'POST',
    path: '/watchlist_screening/individual/review/list',
    tags: ['plaid'],
    summary: 'List reviews for individual watchlist screenings',
    description: 'List all reviews for the individual watchlist screening.',
  })
  .input(WatchlistScreeningIndividualReviewListRequestSchema)
  .output(WatchlistScreeningIndividualReviewListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWatchlistScreeningIndividualUpdate = os
  .route({
    method: 'POST',
    path: '/watchlist_screening/individual/update',
    tags: ['plaid'],
    summary: 'Update individual watchlist screening',
    description:
      'Update a specific individual watchlist screening. This endpoint can be used to add additional customer information, correct outdated information, add a reference id, assign the individual to a reviewer, and update which program it is associated with. Please note that you may not update `search_terms` and `status` at the same time since editing `search_terms` may trigger an automatic `status` change.',
  })
  .input(WatchlistScreeningIndividualUpdateRequestSchema)
  .output(WatchlistScreeningIndividualUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
