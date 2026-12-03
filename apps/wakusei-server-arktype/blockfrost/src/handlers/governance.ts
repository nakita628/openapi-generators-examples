import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CommitteeSchema,
  CommitteeVotesSchema,
  DrepDelegatorsSchema,
  DrepMetadataSchema,
  DrepSchema,
  DrepUpdatesSchema,
  DrepVotesSchema,
  DrepsSchema,
  ProposalMetadataSchema,
  ProposalMetadataV2Schema,
  ProposalParametersSchema,
  ProposalSchema,
  ProposalVotesSchema,
  ProposalWithdrawalsSchema,
  ProposalsSchema,
} from '../components'

export const getGovernanceCommittee = os
  .route({
    method: 'GET',
    path: '/governance/committee',
    tags: ['Cardano » Governance'],
    summary: 'Constitutional committee',
    description:
      'Information about the currently active constitutional committee\n\nWhen `is_dissolved` is `true`, the committee has been removed by an enacted `NoConfidence` governance action; `quorum` and `members` still describe the last seated committee for historical reference.\n',
    successDescription: 'Return the active constitutional committee',
  })
  .output(CommitteeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovernanceCommitteeVotes = os
  .route({
    method: 'GET',
    path: '/governance/committee/votes',
    tags: ['Cardano » Governance'],
    summary: 'Constitutional committee votes',
    description:
      'History of all votes cast by constitutional committee members across all committees (current and past). Not scoped to the currently active committee.',
    successDescription: 'Return constitutional committee votes',
  })
  .input(
    type({
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 21474836'),
      'order?': type("'asc' | 'desc'"),
    }),
  )
  .output(CommitteeVotesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovernanceCommitteeCcIdVotes = os
  .route({
    method: 'GET',
    path: '/governance/committee/{cc_id}/votes',
    tags: ['Cardano » Governance'],
    summary: 'Constitutional committee member votes',
    description:
      'Votes cast under a given constitutional committee credential. Accepts both the CIP-129 hot bech32 (`cc_hot1...`) and the cold bech32 (`cc_cold1...`).\nWhen queried by a cold credential, this returns votes cast by any hot key that the cold key has authorized over time (so the result aggregates across hot-key rotations).',
    successDescription: 'Return votes for the given committee credential',
  })
  .input(
    type({
      cc_id: type('string'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 21474836'),
      'order?': type("'asc' | 'desc'"),
    }),
  )
  .output(CommitteeVotesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovernanceDreps = os
  .route({
    method: 'GET',
    path: '/governance/dreps',
    tags: ['Cardano » Governance'],
    summary: 'Delegate Representatives (DReps)',
    description: 'Return the information about Delegate Representatives (DReps)',
    successDescription: 'Paginated array with the Delegate Representatives (DReps) data',
  })
  .input(
    type({
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 21474836'),
      'order?': type("'asc' | 'desc'"),
      'order_by?': type("'amount'"),
      'retired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'expired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(DrepsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovernanceDrepsDrepId = os
  .route({
    method: 'GET',
    path: '/governance/dreps/{drep_id}',
    tags: ['Cardano » Governance'],
    summary: 'Specific DRep',
    description: 'DRep information.',
    successDescription: 'Return the DRep information content',
  })
  .input(type({ drep_id: type('string') }))
  .output(DrepSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovernanceDrepsDrepIdDelegators = os
  .route({
    method: 'GET',
    path: '/governance/dreps/{drep_id}/delegators',
    tags: ['Cardano » Governance'],
    summary: 'DRep delegators',
    description: 'List of Drep delegators.',
    successDescription: 'Return the DRep delegations',
  })
  .input(
    type({
      drep_id: type('string'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 21474836'),
      'order?': type("'asc' | 'desc'"),
    }),
  )
  .output(DrepDelegatorsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovernanceDrepsDrepIdMetadata = os
  .route({
    method: 'GET',
    path: '/governance/dreps/{drep_id}/metadata',
    tags: ['Cardano » Governance'],
    summary: 'DRep metadata',
    description: 'DRep metadata information.',
    successDescription: 'Return the DRep metadata content.',
  })
  .input(type({ drep_id: type('string') }))
  .output(DrepMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovernanceDrepsDrepIdUpdates = os
  .route({
    method: 'GET',
    path: '/governance/dreps/{drep_id}/updates',
    tags: ['Cardano » Governance'],
    summary: 'DRep updates',
    description: 'List of certificate updates to the DRep.',
    successDescription: 'Return the Drep updates history',
  })
  .input(
    type({
      drep_id: type('string'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 21474836'),
      'order?': type("'asc' | 'desc'"),
    }),
  )
  .output(DrepUpdatesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovernanceDrepsDrepIdVotes = os
  .route({
    method: 'GET',
    path: '/governance/dreps/{drep_id}/votes',
    tags: ['Cardano » Governance'],
    summary: 'DRep votes',
    description: 'History of Drep votes.',
    successDescription: 'Return the DRep votes',
  })
  .input(
    type({
      drep_id: type('string'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 21474836'),
      'order?': type("'asc' | 'desc'"),
    }),
  )
  .output(DrepVotesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovernanceProposals = os
  .route({
    method: 'GET',
    path: '/governance/proposals',
    tags: ['Cardano » Governance'],
    summary: 'Proposals',
    description: 'Return the information about Proposals',
    successDescription: 'Paginated array with the proposal data',
  })
  .input(
    type({
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 21474836'),
      'order?': type("'asc' | 'desc'"),
    }),
  )
  .output(ProposalsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovernanceProposalsTxHashCertIndex = os
  .route({
    method: 'GET',
    path: '/governance/proposals/{tx_hash}/{cert_index}',
    tags: ['Cardano » Governance'],
    summary: 'Specific proposal',
    description: 'Proposal information.',
    successDescription: 'Return the proposal information content',
  })
  .input(
    type({
      tx_hash: type('string'),
      cert_index: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ProposalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovernanceProposalsTxHashCertIndexParameters = os
  .route({
    method: 'GET',
    path: '/governance/proposals/{tx_hash}/{cert_index}/parameters',
    tags: ['Cardano » Governance'],
    summary: 'Specific parameters proposal',
    description: 'Parameters proposal details.',
    successDescription: 'Return the proposal parameters content',
  })
  .input(
    type({
      tx_hash: type('string'),
      cert_index: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ProposalParametersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovernanceProposalsTxHashCertIndexWithdrawals = os
  .route({
    method: 'GET',
    path: '/governance/proposals/{tx_hash}/{cert_index}/withdrawals',
    tags: ['Cardano » Governance'],
    summary: 'Specific withdrawals proposal',
    description: 'Withdrawal proposal details.',
    successDescription: 'Return the proposal withdrawals content',
  })
  .input(
    type({
      tx_hash: type('string'),
      cert_index: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 21474836'),
      'order?': type("'asc' | 'desc'"),
    }),
  )
  .output(ProposalWithdrawalsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovernanceProposalsTxHashCertIndexVotes = os
  .route({
    method: 'GET',
    path: '/governance/proposals/{tx_hash}/{cert_index}/votes',
    tags: ['Cardano » Governance'],
    summary: 'Proposal votes',
    description: 'History of Proposal votes.',
    successDescription: 'Return the Proposal votes',
  })
  .input(
    type({
      tx_hash: type('string'),
      cert_index: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 21474836'),
      'order?': type("'asc' | 'desc'"),
    }),
  )
  .output(ProposalVotesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovernanceProposalsTxHashCertIndexMetadata = os
  .route({
    method: 'GET',
    path: '/governance/proposals/{tx_hash}/{cert_index}/metadata',
    tags: ['Cardano » Governance'],
    summary: 'Specific proposal metadata',
    description:
      'Proposal metadata information.\n\nIf this endpoint returns `404` or empty metadata for a known proposal, the off-chain metadata could not be fetched (e.g. unreachable URL or hash mismatch). Use the [`/governance/proposals/{gov_action_id}/metadata`](#tag/cardano--governance/GET/governance/proposals/{gov_action_id}/metadata) variant instead — it always returns the anchor `url` and `hash` along with an `error` object describing the fetch failure, so you can retrieve the metadata manually if needed.\n',
    successDescription: 'Return the proposal information content',
  })
  .input(
    type({
      tx_hash: type('string'),
      cert_index: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ProposalMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovernanceProposalsGovActionId = os
  .route({
    method: 'GET',
    path: '/governance/proposals/{gov_action_id}',
    tags: ['Cardano » Governance'],
    summary: 'GovActionID proposal',
    description: 'Proposal information.',
    successDescription: 'Return the proposal information content',
  })
  .input(type({ gov_action_id: type('string') }))
  .output(ProposalSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovernanceProposalsGovActionIdParameters = os
  .route({
    method: 'GET',
    path: '/governance/proposals/{gov_action_id}/parameters',
    tags: ['Cardano » Governance'],
    summary: 'GovActionID Proposal parameters',
    description: 'Parameters proposal details.',
    successDescription: 'Return the proposal parameters content',
  })
  .input(type({ gov_action_id: type('string') }))
  .output(ProposalParametersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovernanceProposalsGovActionIdWithdrawals = os
  .route({
    method: 'GET',
    path: '/governance/proposals/{gov_action_id}/withdrawals',
    tags: ['Cardano » Governance'],
    summary: 'GovActionID Proposal withdrawals',
    description: 'Withdrawal proposal details.',
    successDescription: 'Return the proposal withdrawals content',
  })
  .input(
    type({
      gov_action_id: type('string'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 21474836'),
      'order?': type("'asc' | 'desc'"),
    }),
  )
  .output(ProposalWithdrawalsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovernanceProposalsGovActionIdVotes = os
  .route({
    method: 'GET',
    path: '/governance/proposals/{gov_action_id}/votes',
    tags: ['Cardano » Governance'],
    summary: 'GovActionID Proposal votes',
    description: 'History of Proposal votes.',
    successDescription: 'Return the Proposal votes',
  })
  .input(
    type({
      gov_action_id: type('string'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 21474836'),
      'order?': type("'asc' | 'desc'"),
    }),
  )
  .output(ProposalVotesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGovernanceProposalsGovActionIdMetadata = os
  .route({
    method: 'GET',
    path: '/governance/proposals/{gov_action_id}/metadata',
    tags: ['Cardano » Governance'],
    summary: 'GovActionID proposal metadata',
    description: 'Proposal metadata information.',
    successDescription: 'Return the proposal information content',
  })
  .input(type({ gov_action_id: type('string') }))
  .output(ProposalMetadataV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
