import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(21474836),
        )
        .default(1)
        .exactOptional(),
      order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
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
    z.object({
      cc_id: z.string(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(21474836),
        )
        .default(1)
        .exactOptional(),
      order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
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
    z.object({
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(21474836),
        )
        .default(1)
        .exactOptional(),
      order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      order_by: z.literal('amount').exactOptional(),
      retired: z.stringbool().exactOptional(),
      expired: z.stringbool().exactOptional(),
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
  .input(z.object({ drep_id: z.string() }))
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
    z.object({
      drep_id: z.string(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(21474836),
        )
        .default(1)
        .exactOptional(),
      order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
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
  .input(z.object({ drep_id: z.string() }))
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
    z.object({
      drep_id: z.string(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(21474836),
        )
        .default(1)
        .exactOptional(),
      order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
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
    z.object({
      drep_id: z.string(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(21474836),
        )
        .default(1)
        .exactOptional(),
      order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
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
    z.object({
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(21474836),
        )
        .default(1)
        .exactOptional(),
      order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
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
    z.object({
      tx_hash: z.string(),
      cert_index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      tx_hash: z.string(),
      cert_index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      tx_hash: z.string(),
      cert_index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(21474836),
        )
        .default(1)
        .exactOptional(),
      order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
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
    z.object({
      tx_hash: z.string(),
      cert_index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(21474836),
        )
        .default(1)
        .exactOptional(),
      order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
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
    z.object({
      tx_hash: z.string(),
      cert_index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
  .input(z.object({ gov_action_id: z.string() }))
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
  .input(z.object({ gov_action_id: z.string() }))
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
    z.object({
      gov_action_id: z.string(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(21474836),
        )
        .default(1)
        .exactOptional(),
      order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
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
    z.object({
      gov_action_id: z.string(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(21474836),
        )
        .default(1)
        .exactOptional(),
      order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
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
  .input(z.object({ gov_action_id: z.string() }))
  .output(ProposalMetadataV2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
