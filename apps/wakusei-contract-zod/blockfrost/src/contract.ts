import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AccountAddressesAssetsSchema,
  AccountAddressesContentSchema,
  AccountAddressesTotalSchema,
  AccountContentSchema,
  AccountDelegationContentSchema,
  AccountHistoryContentSchema,
  AccountMirContentSchema,
  AccountRegistrationContentSchema,
  AccountRewardContentSchema,
  AccountTransactionsContentSchema,
  AccountUtxoContentSchema,
  AccountWithdrawalContentSchema,
  AddressContentExtendedSchema,
  AddressContentSchema,
  AddressContentTotalSchema,
  AddressTransactionsContentSchema,
  AddressTxsContentSchema,
  AddressUtxoContentSchema,
  AssetAddressesSchema,
  AssetHistorySchema,
  AssetPolicySchema,
  AssetSchema,
  AssetTransactionsSchema,
  AssetTxsSchema,
  AssetUtxoContentSchema,
  AssetsSchema,
  BlockContentAddressesSchema,
  BlockContentArraySchema,
  BlockContentSchema,
  BlockContentTxsCborSchema,
  BlockContentTxsSchema,
  CommitteeSchema,
  CommitteeVotesSchema,
  DrepDelegatorsSchema,
  DrepMetadataSchema,
  DrepSchema,
  DrepUpdatesSchema,
  DrepVotesSchema,
  DrepsSchema,
  EmptyObjectSchema,
  EpochBlockContentSchema,
  EpochContentArraySchema,
  EpochContentSchema,
  EpochParamContentSchema,
  EpochStakeContentSchema,
  EpochStakePoolContentSchema,
  GenesisContentSchema,
  MempoolAddressesContentSchema,
  MempoolContentSchema,
  MempoolTxContentSchema,
  MetricsEndpointsSchema,
  MetricsSchema,
  NetworkErasSchema,
  NetworkSchema,
  PoolBlocksSchema,
  PoolDelegatorsSchema,
  PoolHistorySchema,
  PoolListExtendedSchema,
  PoolListRetireSchema,
  PoolListSchema,
  PoolMetadataSchema,
  PoolRelaysSchema,
  PoolSchema,
  PoolUpdatesSchema,
  PoolVotesSchema,
  ProposalMetadataSchema,
  ProposalMetadataV2Schema,
  ProposalParametersSchema,
  ProposalSchema,
  ProposalVotesSchema,
  ProposalWithdrawalsSchema,
  ProposalsSchema,
  ScriptCborSchema,
  ScriptDatumCborSchema,
  ScriptDatumSchema,
  ScriptJsonSchema,
  ScriptRedeemersSchema,
  ScriptSchema,
  ScriptUtxosSchema,
  ScriptsSchema,
  TxContentCborSchema,
  TxContentDelegationsSchema,
  TxContentMetadataCborSchema,
  TxContentMetadataSchema,
  TxContentMirsSchema,
  TxContentPoolCertsSchema,
  TxContentPoolRetiresSchema,
  TxContentRedeemersSchema,
  TxContentRequiredSignersSchema,
  TxContentSchema,
  TxContentStakeAddrSchema,
  TxContentUtxoSchema,
  TxContentWithdrawalsSchema,
  TxMetadataLabelCborSchema,
  TxMetadataLabelJsonSchema,
  TxMetadataLabelsSchema,
  UtilsAddressesXpubSchema,
} from './components'

export const contract = {
  get: oc
    .route({
      method: 'GET',
      path: '/',
      tags: ['Health'],
      summary: 'Root endpoint',
      description:
        'Root endpoint has no other function than to point end users to documentation.\n',
      successDescription: 'Information pointing to the documentation.',
    })
    .output(
      z.object({
        url: z.string().meta({ examples: ['https://blockfrost.io/'] }),
        version: z.string().meta({ examples: ['0.1.0'] }),
      }),
    ),
  getHealth: oc
    .route({
      method: 'GET',
      path: '/health',
      tags: ['Health'],
      summary: 'Backend health status',
      description:
        'Return backend status as a boolean. Your application should handle situations when backend for the given chain is unavailable.\n',
      successDescription: 'Return the boolean indicating the health of the backend.',
    })
    .output(z.object({ is_healthy: z.boolean().meta({ examples: [true] }) })),
  getHealthClock: oc
    .route({
      method: 'GET',
      path: '/health/clock',
      tags: ['Health'],
      summary: 'Current backend time',
      description:
        'This endpoint provides the current UNIX time. Your application might\nuse this to verify if the client clock is not out of sync.\n',
      successDescription: 'Return the current UNIX time in milliseconds.',
    })
    .output(
      z.object({
        server_time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1603400958947] }),
      }),
    ),
  getBlocksLatest: oc
    .route({
      method: 'GET',
      path: '/blocks/latest',
      tags: ['Cardano » Blocks'],
      summary: 'Latest block',
      description:
        'Return the latest block available to the backends, also known as the\ntip of the blockchain.\n',
      successDescription: 'Return the contents of the block',
    })
    .output(BlockContentSchema),
  getBlocksLatestTxs: oc
    .route({
      method: 'GET',
      path: '/blocks/latest/txs',
      tags: ['Cardano » Blocks'],
      summary: 'Latest block transactions',
      description: 'Return the transactions within the latest block.',
      successDescription: 'Return the contents of the block',
    })
    .input(
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(BlockContentTxsSchema),
  getBlocksLatestTxsCbor: oc
    .route({
      method: 'GET',
      path: '/blocks/latest/txs/cbor',
      tags: ['Cardano » Blocks'],
      summary: 'Latest block transactions with CBOR data',
      description:
        'Return the transactions within the latest block, including CBOR representations.',
      successDescription: 'Return the contents of the block with CBOR data',
    })
    .input(
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(BlockContentTxsCborSchema),
  getBlocksHashOrNumber: oc
    .route({
      method: 'GET',
      path: '/blocks/{hash_or_number}',
      tags: ['Cardano » Blocks'],
      summary: 'Specific block',
      description: 'Return the content of a requested block.\n',
      successDescription: 'Return the contents of the block',
    })
    .input(z.object({ hash_or_number: z.string() }))
    .output(BlockContentSchema),
  getBlocksHashOrNumberNext: oc
    .route({
      method: 'GET',
      path: '/blocks/{hash_or_number}/next',
      tags: ['Cardano » Blocks'],
      summary: 'Listing of next blocks',
      description: 'Return the list of blocks following a specific block.\n',
      successDescription: 'Return the contents of the block',
    })
    .input(
      z.object({
        hash_or_number: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(BlockContentArraySchema),
  getBlocksHashOrNumberPrevious: oc
    .route({
      method: 'GET',
      path: '/blocks/{hash_or_number}/previous',
      tags: ['Cardano » Blocks'],
      summary: 'Listing of previous blocks',
      description: 'Return the list of blocks preceding a specific block.\n',
      successDescription: 'Return the contents of the block',
    })
    .input(
      z.object({
        hash_or_number: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(BlockContentArraySchema),
  getBlocksSlotSlotNumber: oc
    .route({
      method: 'GET',
      path: '/blocks/slot/{slot_number}',
      tags: ['Cardano » Blocks'],
      summary: 'Specific block in a slot',
      description: 'Return the content of a requested block for a specific slot.\n',
      successDescription: 'Return the contents of the block',
    })
    .input(
      z.object({
        slot_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(BlockContentSchema),
  getBlocksEpochEpochNumberSlotSlotNumber: oc
    .route({
      method: 'GET',
      path: '/blocks/epoch/{epoch_number}/slot/{slot_number}',
      tags: ['Cardano » Blocks'],
      summary: 'Specific block in a slot in an epoch',
      description: 'Return the content of a requested block for a specific slot in an epoch.\n',
      successDescription: 'Return the contents of the block',
    })
    .input(
      z.object({
        epoch_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        slot_number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(BlockContentSchema),
  getBlocksHashOrNumberTxs: oc
    .route({
      method: 'GET',
      path: '/blocks/{hash_or_number}/txs',
      tags: ['Cardano » Blocks'],
      summary: 'Block transactions',
      description: 'Return the transactions within the block.',
      successDescription: 'Return the contents of the block',
    })
    .input(
      z.object({
        hash_or_number: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(BlockContentTxsSchema),
  getBlocksHashOrNumberTxsCbor: oc
    .route({
      method: 'GET',
      path: '/blocks/{hash_or_number}/txs/cbor',
      tags: ['Cardano » Blocks'],
      summary: 'Block transactions with CBOR data',
      description: 'Return the transactions within the block, including CBOR representations.',
      successDescription: 'Return the contents of the block with CBOR data',
    })
    .input(
      z.object({
        hash_or_number: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(BlockContentTxsCborSchema),
  getBlocksHashOrNumberAddresses: oc
    .route({
      method: 'GET',
      path: '/blocks/{hash_or_number}/addresses',
      tags: ['Cardano » Blocks'],
      summary: 'Addresses affected in a specific block',
      description:
        'Return list of addresses affected in the specified block with additional information, sorted by the bech32 address, ascending.',
      successDescription: 'Return the contents of the block',
    })
    .input(
      z.object({
        hash_or_number: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(BlockContentAddressesSchema),
  getGenesis: oc
    .route({
      method: 'GET',
      path: '/genesis',
      tags: ['Cardano » Ledger'],
      summary: 'Blockchain genesis',
      description: 'Return the information about blockchain genesis.',
      successDescription: 'Return the genesis parameters.',
    })
    .output(GenesisContentSchema),
  getGovernanceCommittee: oc
    .route({
      method: 'GET',
      path: '/governance/committee',
      tags: ['Cardano » Governance'],
      summary: 'Constitutional committee',
      description:
        'Information about the currently active constitutional committee\n\nWhen `is_dissolved` is `true`, the committee has been removed by an enacted `NoConfidence` governance action; `quorum` and `members` still describe the last seated committee for historical reference.\n',
      successDescription: 'Return the active constitutional committee',
    })
    .output(CommitteeSchema),
  getGovernanceCommitteeVotes: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(CommitteeVotesSchema),
  getGovernanceCommitteeCcIdVotes: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(CommitteeVotesSchema),
  getGovernanceDreps: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(DrepsSchema),
  getGovernanceDrepsDrepId: oc
    .route({
      method: 'GET',
      path: '/governance/dreps/{drep_id}',
      tags: ['Cardano » Governance'],
      summary: 'Specific DRep',
      description: 'DRep information.',
      successDescription: 'Return the DRep information content',
    })
    .input(z.object({ drep_id: z.string() }))
    .output(DrepSchema),
  getGovernanceDrepsDrepIdDelegators: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(DrepDelegatorsSchema),
  getGovernanceDrepsDrepIdMetadata: oc
    .route({
      method: 'GET',
      path: '/governance/dreps/{drep_id}/metadata',
      tags: ['Cardano » Governance'],
      summary: 'DRep metadata',
      description: 'DRep metadata information.',
      successDescription: 'Return the DRep metadata content.',
    })
    .input(z.object({ drep_id: z.string() }))
    .output(DrepMetadataSchema),
  getGovernanceDrepsDrepIdUpdates: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(DrepUpdatesSchema),
  getGovernanceDrepsDrepIdVotes: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(DrepVotesSchema),
  getGovernanceProposals: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(ProposalsSchema),
  getGovernanceProposalsTxHashCertIndex: oc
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
    .output(ProposalSchema),
  getGovernanceProposalsTxHashCertIndexParameters: oc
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
    .output(ProposalParametersSchema),
  getGovernanceProposalsTxHashCertIndexWithdrawals: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(ProposalWithdrawalsSchema),
  getGovernanceProposalsTxHashCertIndexVotes: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(ProposalVotesSchema),
  getGovernanceProposalsTxHashCertIndexMetadata: oc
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
    .output(ProposalMetadataSchema),
  getGovernanceProposalsGovActionId: oc
    .route({
      method: 'GET',
      path: '/governance/proposals/{gov_action_id}',
      tags: ['Cardano » Governance'],
      summary: 'GovActionID proposal',
      description: 'Proposal information.',
      successDescription: 'Return the proposal information content',
    })
    .input(z.object({ gov_action_id: z.string() }))
    .output(ProposalSchema),
  getGovernanceProposalsGovActionIdParameters: oc
    .route({
      method: 'GET',
      path: '/governance/proposals/{gov_action_id}/parameters',
      tags: ['Cardano » Governance'],
      summary: 'GovActionID Proposal parameters',
      description: 'Parameters proposal details.',
      successDescription: 'Return the proposal parameters content',
    })
    .input(z.object({ gov_action_id: z.string() }))
    .output(ProposalParametersSchema),
  getGovernanceProposalsGovActionIdWithdrawals: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(ProposalWithdrawalsSchema),
  getGovernanceProposalsGovActionIdVotes: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(ProposalVotesSchema),
  getGovernanceProposalsGovActionIdMetadata: oc
    .route({
      method: 'GET',
      path: '/governance/proposals/{gov_action_id}/metadata',
      tags: ['Cardano » Governance'],
      summary: 'GovActionID proposal metadata',
      description: 'Proposal metadata information.',
      successDescription: 'Return the proposal information content',
    })
    .input(z.object({ gov_action_id: z.string() }))
    .output(ProposalMetadataV2Schema),
  getEpochsLatest: oc
    .route({
      method: 'GET',
      path: '/epochs/latest',
      tags: ['Cardano » Epochs'],
      summary: 'Latest epoch',
      description: 'Return the information about the latest, therefore current, epoch.',
      successDescription: 'Return the data about the epoch',
    })
    .output(EpochContentSchema),
  getEpochsLatestParameters: oc
    .route({
      method: 'GET',
      path: '/epochs/latest/parameters',
      tags: ['Cardano » Epochs'],
      summary: 'Latest epoch protocol parameters',
      description: 'Return the protocol parameters for the latest epoch.',
      successDescription: 'Return the data about the epoch',
    })
    .output(EpochParamContentSchema),
  getEpochsNumber: oc
    .route({
      method: 'GET',
      path: '/epochs/{number}',
      tags: ['Cardano » Epochs'],
      summary: 'Specific epoch',
      description: 'Return the content of the requested epoch.',
      successDescription: 'Return the epoch data.',
    })
    .input(
      z.object({
        number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(EpochContentSchema),
  getEpochsNumberNext: oc
    .route({
      method: 'GET',
      path: '/epochs/{number}/next',
      tags: ['Cardano » Epochs'],
      summary: 'Listing of next epochs',
      description: 'Return the list of epochs following a specific epoch.',
      successDescription: 'Return the data about the epoch',
    })
    .input(
      z.object({
        number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(EpochContentArraySchema),
  getEpochsNumberPrevious: oc
    .route({
      method: 'GET',
      path: '/epochs/{number}/previous',
      tags: ['Cardano » Epochs'],
      summary: 'Listing of previous epochs',
      description: 'Return the list of epochs preceding a specific epoch.',
      successDescription: 'Return the epoch data',
    })
    .input(
      z.object({
        number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(EpochContentArraySchema),
  getEpochsNumberStakes: oc
    .route({
      method: 'GET',
      path: '/epochs/{number}/stakes',
      tags: ['Cardano » Epochs'],
      summary: 'Stake distribution',
      description: 'Return the active stake distribution for the specified epoch.',
      successDescription: 'Return the data about the epoch',
    })
    .input(
      z.object({
        number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(EpochStakeContentSchema),
  getEpochsNumberStakesPoolId: oc
    .route({
      method: 'GET',
      path: '/epochs/{number}/stakes/{pool_id}',
      tags: ['Cardano » Epochs'],
      summary: 'Stake distribution by pool',
      description: 'Return the active stake distribution for the epoch specified by stake pool.',
      successDescription: 'Return the data about the epoch',
    })
    .input(
      z.object({
        number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        pool_id: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
      }),
    )
    .output(EpochStakePoolContentSchema),
  getEpochsNumberBlocks: oc
    .route({
      method: 'GET',
      path: '/epochs/{number}/blocks',
      tags: ['Cardano » Epochs'],
      summary: 'Block distribution',
      description: 'Return the blocks minted for the epoch specified.',
      successDescription: 'Return the data about the epoch',
    })
    .input(
      z.object({
        number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(EpochBlockContentSchema),
  getEpochsNumberBlocksPoolId: oc
    .route({
      method: 'GET',
      path: '/epochs/{number}/blocks/{pool_id}',
      tags: ['Cardano » Epochs'],
      summary: 'Block distribution by pool',
      description: 'Return the block minted for the epoch specified by stake pool.',
      successDescription: 'Return the data about the epoch',
    })
    .input(
      z.object({
        number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        pool_id: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(EpochBlockContentSchema),
  getEpochsNumberParameters: oc
    .route({
      method: 'GET',
      path: '/epochs/{number}/parameters',
      tags: ['Cardano » Epochs'],
      summary: 'Protocol parameters',
      description: 'Return the protocol parameters for the epoch specified.',
      successDescription: 'Return the data about the epoch',
    })
    .input(
      z.object({
        number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(EpochParamContentSchema),
  getTxsHash: oc
    .route({
      method: 'GET',
      path: '/txs/{hash}',
      tags: ['Cardano » Transactions'],
      summary: 'Specific transaction',
      description: 'Return content of the requested transaction.',
      successDescription: 'Return the contents of the transaction.',
    })
    .input(z.object({ hash: z.string() }))
    .output(TxContentSchema),
  getTxsHashUtxos: oc
    .route({
      method: 'GET',
      path: '/txs/{hash}/utxos',
      tags: ['Cardano » Transactions'],
      summary: 'Transaction UTXOs',
      description: 'Return the inputs and UTXOs of the specific transaction.',
      successDescription: 'Return the contents of the transaction.',
    })
    .input(z.object({ hash: z.string() }))
    .output(TxContentUtxoSchema),
  getTxsHashStakes: oc
    .route({
      method: 'GET',
      path: '/txs/{hash}/stakes',
      tags: ['Cardano » Transactions'],
      summary: 'Transaction stake addresses certificates',
      description:
        'Obtain information about (de)registration of stake addresses within a transaction.\n',
      successDescription:
        'Obtain information about (de)registration of stake addresses within a transaction.\n',
    })
    .input(z.object({ hash: z.string() }))
    .output(TxContentStakeAddrSchema),
  getTxsHashDelegations: oc
    .route({
      method: 'GET',
      path: '/txs/{hash}/delegations',
      tags: ['Cardano » Transactions'],
      summary: 'Transaction delegation certificates',
      description: 'Obtain information about delegation certificates of a specific transaction.\n',
      successDescription:
        'Obtain information about delegation certificates of a specific transaction',
    })
    .input(z.object({ hash: z.string() }))
    .output(TxContentDelegationsSchema),
  getTxsHashWithdrawals: oc
    .route({
      method: 'GET',
      path: '/txs/{hash}/withdrawals',
      tags: ['Cardano » Transactions'],
      summary: 'Transaction withdrawal',
      description: 'Obtain information about withdrawals of a specific transaction.',
      successDescription: 'Obtain information about withdrawals of a specific transaction.',
    })
    .input(z.object({ hash: z.string() }))
    .output(TxContentWithdrawalsSchema),
  getTxsHashMirs: oc
    .route({
      method: 'GET',
      path: '/txs/{hash}/mirs',
      tags: ['Cardano » Transactions'],
      summary: 'Transaction MIRs',
      description:
        'Obtain information about Move Instantaneous Rewards (MIRs) of a specific transaction.',
      successDescription:
        'Obtain information about Move Instantaneous Rewards (MIRs) of a specific transaction.',
    })
    .input(z.object({ hash: z.string() }))
    .output(TxContentMirsSchema),
  getTxsHashPoolUpdates: oc
    .route({
      method: 'GET',
      path: '/txs/{hash}/pool_updates',
      tags: ['Cardano » Transactions'],
      summary: 'Transaction stake pool registration and update certificates',
      description:
        'Obtain information about stake pool registration and update certificates of a specific transaction.\n',
      successDescription:
        'Obtain information about stake pool certificates of a specific transaction',
    })
    .input(z.object({ hash: z.string() }))
    .output(TxContentPoolCertsSchema),
  getTxsHashPoolRetires: oc
    .route({
      method: 'GET',
      path: '/txs/{hash}/pool_retires',
      tags: ['Cardano » Transactions'],
      summary: 'Transaction stake pool retirement certificates',
      description:
        'Obtain information about stake pool retirements within a specific transaction.\n',
      successDescription:
        'Obtain information about stake pool retirements within a specific transaction.\n',
    })
    .input(z.object({ hash: z.string() }))
    .output(TxContentPoolRetiresSchema),
  getTxsHashMetadata: oc
    .route({
      method: 'GET',
      path: '/txs/{hash}/metadata',
      tags: ['Cardano » Transactions'],
      summary: 'Transaction metadata',
      description: 'Obtain the transaction metadata.',
      successDescription: 'Obtain metadata information associated with a specific transaction.',
    })
    .input(z.object({ hash: z.string() }))
    .output(TxContentMetadataSchema),
  getTxsHashMetadataCbor: oc
    .route({
      method: 'GET',
      path: '/txs/{hash}/metadata/cbor',
      tags: ['Cardano » Transactions'],
      summary: 'Transaction metadata in CBOR',
      description: 'Obtain the transaction metadata in CBOR.',
      successDescription: 'Obtain metadata information associated with a specific transaction.',
    })
    .input(z.object({ hash: z.string() }))
    .output(TxContentMetadataCborSchema),
  getTxsHashRedeemers: oc
    .route({
      method: 'GET',
      path: '/txs/{hash}/redeemers',
      tags: ['Cardano » Transactions'],
      summary: 'Transaction redeemers',
      description: 'Obtain the transaction redeemers.',
      successDescription: 'Obtain information about redeemers within a specific transaction.',
    })
    .input(z.object({ hash: z.string() }))
    .output(TxContentRedeemersSchema),
  getTxsHashRequiredSigners: oc
    .route({
      method: 'GET',
      path: '/txs/{hash}/required_signers',
      tags: ['Cardano » Transactions'],
      summary: 'Transaction required signers',
      description: 'Obtain the extra transaction witnesses.',
      successDescription: 'Query required signers (extra transaction witnesses)',
    })
    .input(z.object({ hash: z.string() }))
    .output(TxContentRequiredSignersSchema),
  getTxsHashCbor: oc
    .route({
      method: 'GET',
      path: '/txs/{hash}/cbor',
      tags: ['Cardano » Transactions'],
      summary: 'Transaction CBOR',
      description: 'Obtain the CBOR serialized transaction',
      successDescription: 'Query transaction CBOR',
    })
    .input(z.object({ hash: z.string() }))
    .output(TxContentCborSchema),
  postTxSubmit: oc
    .route({
      method: 'POST',
      path: '/tx/submit',
      tags: ['Cardano » Transactions'],
      summary: 'Submit a transaction',
      description:
        'Submit an already serialized transaction to the network.\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
      successDescription: 'Return the ID of the submitted transaction.',
    })
    .output(
      z
        .hex()
        .length(64)
        .meta({ examples: ['d1662b24fa9fe985fc2dce47455df399cb2e31e1e1819339e885801cc3578908'] }),
    ),
  getAccountsStakeAddress: oc
    .route({
      method: 'GET',
      path: '/accounts/{stake_address}',
      tags: ['Cardano » Accounts'],
      summary: 'Specific account address',
      description: 'Obtain information about a specific stake account.\n',
      successDescription: 'Return the account content.',
    })
    .input(z.object({ stake_address: z.string() }))
    .output(AccountContentSchema),
  getAccountsStakeAddressRewards: oc
    .route({
      method: 'GET',
      path: '/accounts/{stake_address}/rewards',
      tags: ['Cardano » Accounts'],
      summary: 'Account reward history',
      description: 'Obtain information about the reward history of a specific account.\n',
      successDescription: 'Return the account content.',
    })
    .input(
      z.object({
        stake_address: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(AccountRewardContentSchema),
  getAccountsStakeAddressHistory: oc
    .route({
      method: 'GET',
      path: '/accounts/{stake_address}/history',
      tags: ['Cardano » Accounts'],
      summary: 'Account history',
      description: 'Obtain information about the history of a specific account.\n',
      successDescription: 'Return the account content.',
    })
    .input(
      z.object({
        stake_address: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(AccountHistoryContentSchema),
  getAccountsStakeAddressDelegations: oc
    .route({
      method: 'GET',
      path: '/accounts/{stake_address}/delegations',
      tags: ['Cardano » Accounts'],
      summary: 'Account delegation history',
      description: 'Obtain information about the delegation of a specific account.',
      successDescription: 'Return the account delegations content',
    })
    .input(
      z.object({
        stake_address: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(AccountDelegationContentSchema),
  getAccountsStakeAddressRegistrations: oc
    .route({
      method: 'GET',
      path: '/accounts/{stake_address}/registrations',
      tags: ['Cardano » Accounts'],
      summary: 'Account registration history',
      description:
        'Obtain information about the registrations and deregistrations of a specific account.\n',
      successDescription: 'Return the account registration content.',
    })
    .input(
      z.object({
        stake_address: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(AccountRegistrationContentSchema),
  getAccountsStakeAddressWithdrawals: oc
    .route({
      method: 'GET',
      path: '/accounts/{stake_address}/withdrawals',
      tags: ['Cardano » Accounts'],
      summary: 'Account withdrawal history',
      description: 'Obtain information about the withdrawals of a specific account.\n',
      successDescription: 'Return the account withdrawal content.',
    })
    .input(
      z.object({
        stake_address: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(AccountWithdrawalContentSchema),
  getAccountsStakeAddressMirs: oc
    .route({
      method: 'GET',
      path: '/accounts/{stake_address}/mirs',
      tags: ['Cardano » Accounts'],
      summary: 'Account MIR history',
      description: 'Obtain information about the MIRs of a specific account.\n',
      successDescription: 'Return the account MIR content.',
    })
    .input(
      z.object({
        stake_address: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(AccountMirContentSchema),
  getAccountsStakeAddressAddresses: oc
    .route({
      method: 'GET',
      path: '/accounts/{stake_address}/addresses',
      tags: ['Cardano » Accounts'],
      summary: 'Account associated addresses',
      description:
        'Obtain information about the addresses of a specific account.\n<b>Be careful</b>, as an account could be part of a mangled address and does not necessarily mean the addresses are owned by user as the account.\n',
      successDescription: 'Return the account addresses content',
    })
    .input(
      z.object({
        stake_address: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(AccountAddressesContentSchema),
  getAccountsStakeAddressAddressesAssets: oc
    .route({
      method: 'GET',
      path: '/accounts/{stake_address}/addresses/assets',
      tags: ['Cardano » Accounts'],
      summary: 'Assets associated with the account addresses',
      description:
        'Obtain information about assets associated with addresses of a specific account.\n<b>Be careful</b>, as an account could be part of a mangled address and does not necessarily mean the addresses are owned by user as the account.\n',
      successDescription: 'Return the account addresses content',
    })
    .input(
      z.object({
        stake_address: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(AccountAddressesAssetsSchema),
  getAccountsStakeAddressAddressesTotal: oc
    .route({
      method: 'GET',
      path: '/accounts/{stake_address}/addresses/total',
      tags: ['Cardano » Accounts'],
      summary: 'Detailed information about account associated addresses',
      description:
        'Obtain summed details about all addresses associated with a given account.\n<b>Be careful</b>, as an account could be part of a mangled address and does not necessarily mean the addresses are owned by user as the account.\n',
      successDescription: 'Return the Address details.',
    })
    .input(z.object({ stake_address: z.string() }))
    .output(AccountAddressesTotalSchema),
  getAccountsStakeAddressUtxos: oc
    .route({
      method: 'GET',
      path: '/accounts/{stake_address}/utxos',
      tags: ['Cardano » Accounts'],
      summary: 'Account UTXOs',
      description: 'UTXOs associated with the account.\n',
      successDescription: 'Return the account UTXOs content',
    })
    .input(
      z.object({
        stake_address: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(AccountUtxoContentSchema),
  getAccountsStakeAddressTransactions: oc
    .route({
      method: 'GET',
      path: '/accounts/{stake_address}/transactions',
      tags: ['Cardano » Accounts'],
      summary: 'Account transactions',
      description: 'Transactions associated with the stake address.',
      successDescription: 'Return the list of account transactions',
    })
    .input(
      z.object({
        stake_address: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
        from: z.string().exactOptional(),
        to: z.string().exactOptional(),
      }),
    )
    .output(AccountTransactionsContentSchema),
  getMempool: oc
    .route({
      method: 'GET',
      path: '/mempool',
      tags: ['Cardano » Mempool'],
      summary: 'Mempool',
      description:
        'Return transactions that are currently stored in Blockfrost mempool,\nwaiting to be included in a newly minted block.\nShows only transactions submitted via Blockfrost.io.\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
      successDescription: 'Return the contents of the mempool',
    })
    .input(
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(MempoolContentSchema),
  getMempoolHash: oc
    .route({
      method: 'GET',
      path: '/mempool/{hash}',
      tags: ['Cardano » Mempool'],
      summary: 'Specific transaction in the mempool',
      description:
        'Return content of the requested transaction.\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
      successDescription: 'Return the contents of the transaction.',
    })
    .input(z.object({ hash: z.string() }))
    .output(MempoolTxContentSchema),
  getMempoolAddressesAddress: oc
    .route({
      method: 'GET',
      path: '/mempool/addresses/{address}',
      tags: ['Cardano » Mempool'],
      summary: 'Mempool by address',
      description:
        'List of mempool transactions where at least one of the transaction inputs or outputs belongs to the address.\nShows only transactions submitted via Blockfrost.io.\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
      successDescription: 'Return the contents of the mempool',
    })
    .input(
      z.object({
        address: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(MempoolAddressesContentSchema),
  getMetadataTxsLabels: oc
    .route({
      method: 'GET',
      path: '/metadata/txs/labels',
      tags: ['Cardano » Metadata'],
      summary: 'Transaction metadata labels',
      description: 'List of all used transaction metadata labels.\n',
      successDescription: 'Return the account metadata content in CBOR',
    })
    .input(
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(TxMetadataLabelsSchema),
  getMetadataTxsLabelsLabel: oc
    .route({
      method: 'GET',
      path: '/metadata/txs/labels/{label}',
      tags: ['Cardano » Metadata'],
      summary: 'Transaction metadata content in JSON',
      description: 'Transaction metadata per label.',
      successDescription: 'Return the account metadata content',
    })
    .input(
      z.object({
        label: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(TxMetadataLabelJsonSchema),
  getMetadataTxsLabelsLabelCbor: oc
    .route({
      method: 'GET',
      path: '/metadata/txs/labels/{label}/cbor',
      tags: ['Cardano » Metadata'],
      summary: 'Transaction metadata content in CBOR',
      description: 'Transaction metadata per label.',
      successDescription: 'Return the account metadata content in CBOR',
    })
    .input(
      z.object({
        label: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(TxMetadataLabelCborSchema),
  getAddressesAddress: oc
    .route({
      method: 'GET',
      path: '/addresses/{address}',
      tags: ['Cardano » Addresses'],
      summary: 'Specific address',
      description: 'Obtain information about a specific address.',
      successDescription: 'Return the address content.',
    })
    .input(z.object({ address: z.string() }))
    .output(AddressContentSchema),
  getAddressesAddressExtended: oc
    .route({
      method: 'GET',
      path: '/addresses/{address}/extended',
      tags: ['Cardano » Addresses'],
      summary: 'Extended information of a specific address',
      description: 'Obtain extended information about a specific address.\n',
      successDescription: 'Return the address content.',
    })
    .input(z.object({ address: z.string() }))
    .output(AddressContentExtendedSchema),
  getAddressesAddressTotal: oc
    .route({
      method: 'GET',
      path: '/addresses/{address}/total',
      tags: ['Cardano » Addresses'],
      summary: 'Address details',
      description: 'Obtain details about an address.',
      successDescription: 'Return the Address details.',
    })
    .input(z.object({ address: z.string() }))
    .output(AddressContentTotalSchema),
  getAddressesAddressUtxos: oc
    .route({
      method: 'GET',
      path: '/addresses/{address}/utxos',
      tags: ['Cardano » Addresses'],
      summary: 'Address UTXOs',
      description: 'UTXOs of the address.',
      successDescription: 'Return the address content',
    })
    .input(
      z.object({
        address: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(AddressUtxoContentSchema),
  getAddressesAddressUtxosAsset: oc
    .route({
      method: 'GET',
      path: '/addresses/{address}/utxos/{asset}',
      tags: ['Cardano » Addresses'],
      summary: 'Address UTXOs of a given asset',
      description: 'UTXOs of the address.',
      successDescription: 'Return the address content',
    })
    .input(
      z.object({
        address: z.string(),
        asset: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(AddressUtxoContentSchema),
  getAddressesAddressTxs: oc
    .route({
      method: 'GET',
      path: '/addresses/{address}/txs',
      tags: ['Cardano » Addresses'],
      summary: 'Address txs',
      description: 'Transactions on the address.',
      deprecated: true,
      successDescription: 'Return the address content',
    })
    .input(
      z.object({
        address: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(AddressTxsContentSchema),
  getAddressesAddressTransactions: oc
    .route({
      method: 'GET',
      path: '/addresses/{address}/transactions',
      tags: ['Cardano » Addresses'],
      summary: 'Address transactions',
      description: 'Transactions on the address.',
      successDescription: 'Return the address content',
    })
    .input(
      z.object({
        address: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
        from: z.string().exactOptional(),
        to: z.string().exactOptional(),
      }),
    )
    .output(AddressTransactionsContentSchema),
  getPools: oc
    .route({
      method: 'GET',
      path: '/pools',
      tags: ['Cardano » Pools'],
      summary: 'List of stake pools',
      description: 'List of registered stake pools.',
      successDescription: 'Return the list of pools.',
    })
    .input(
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(PoolListSchema),
  getPoolsExtended: oc
    .route({
      method: 'GET',
      path: '/pools/extended',
      tags: ['Cardano » Pools'],
      summary: 'List of stake pools with additional information',
      description: 'List of registered stake pools with additional information.',
      successDescription: 'Return the list of pools.',
    })
    .input(
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(PoolListExtendedSchema),
  getPoolsRetired: oc
    .route({
      method: 'GET',
      path: '/pools/retired',
      tags: ['Cardano » Pools'],
      summary: 'List of retired stake pools',
      description: 'List of already retired pools.',
      successDescription: 'Return the pool information content',
    })
    .input(
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(PoolListRetireSchema),
  getPoolsRetiring: oc
    .route({
      method: 'GET',
      path: '/pools/retiring',
      tags: ['Cardano » Pools'],
      summary: 'List of retiring stake pools',
      description: 'List of stake pools retiring in the upcoming epochs',
      successDescription: 'Return the pool information content',
    })
    .input(
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(PoolListRetireSchema),
  getPoolsPoolId: oc
    .route({
      method: 'GET',
      path: '/pools/{pool_id}',
      tags: ['Cardano » Pools'],
      summary: 'Specific stake pool',
      description: 'Pool information.',
      successDescription: 'Return the pool information content',
    })
    .input(z.object({ pool_id: z.string() }))
    .output(PoolSchema),
  getPoolsPoolIdHistory: oc
    .route({
      method: 'GET',
      path: '/pools/{pool_id}/history',
      tags: ['Cardano » Pools'],
      summary: 'Stake pool history',
      description: 'History of stake pool parameters over epochs.\n',
      successDescription: 'Return the pool information content.',
    })
    .input(
      z.object({
        pool_id: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(PoolHistorySchema),
  getPoolsPoolIdMetadata: oc
    .route({
      method: 'GET',
      path: '/pools/{pool_id}/metadata',
      tags: ['Cardano » Pools'],
      summary: 'Stake pool metadata',
      description: 'Stake pool registration metadata.\n',
      successDescription: 'Return the pool metadata content.',
    })
    .input(z.object({ pool_id: z.string() }))
    .output(z.union([PoolMetadataSchema, EmptyObjectSchema])),
  getPoolsPoolIdRelays: oc
    .route({
      method: 'GET',
      path: '/pools/{pool_id}/relays',
      tags: ['Cardano » Pools'],
      summary: 'Stake pool relays',
      description: 'Relays of a stake pool.',
      successDescription: 'Return the pool relays information content.',
    })
    .input(z.object({ pool_id: z.string() }))
    .output(PoolRelaysSchema),
  getPoolsPoolIdDelegators: oc
    .route({
      method: 'GET',
      path: '/pools/{pool_id}/delegators',
      tags: ['Cardano » Pools'],
      summary: 'Stake pool delegators',
      description: 'List of current stake pools delegators.',
      successDescription: 'Return the pool delegations.',
    })
    .input(
      z.object({
        pool_id: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(PoolDelegatorsSchema),
  getPoolsPoolIdBlocks: oc
    .route({
      method: 'GET',
      path: '/pools/{pool_id}/blocks',
      tags: ['Cardano » Pools'],
      summary: 'Stake pool blocks',
      description: 'List of stake pools blocks.',
      successDescription: 'Return the pool block list',
    })
    .input(
      z.object({
        pool_id: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(PoolBlocksSchema),
  getPoolsPoolIdUpdates: oc
    .route({
      method: 'GET',
      path: '/pools/{pool_id}/updates',
      tags: ['Cardano » Pools'],
      summary: 'Stake pool updates',
      description: 'List of certificate updates to the stake pool.',
      successDescription: 'Return the pool updates history',
    })
    .input(
      z.object({
        pool_id: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(PoolUpdatesSchema),
  getPoolsPoolIdVotes: oc
    .route({
      method: 'GET',
      path: '/pools/{pool_id}/votes',
      tags: ['Cardano » Pools'],
      summary: 'Stake pool votes',
      description: 'History of stake pools votes.',
      successDescription: 'Return the pool votes.',
    })
    .input(
      z.object({
        pool_id: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(PoolVotesSchema),
  getAssets: oc
    .route({
      method: 'GET',
      path: '/assets',
      tags: ['Cardano » Assets'],
      summary: 'Assets',
      description:
        'List of assets. If an asset is completely burned,\nit will stay on the list with quantity 0 (order of assets is immutable).\n',
      successDescription: 'Return list of assets',
    })
    .input(
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(AssetsSchema),
  getAssetsAsset: oc
    .route({
      method: 'GET',
      path: '/assets/{asset}',
      tags: ['Cardano » Assets'],
      summary: 'Specific asset',
      description: 'Information about a specific asset',
      successDescription: 'Return the information about a specific asset',
    })
    .input(z.object({ asset: z.string() }))
    .output(AssetSchema),
  getAssetsAssetHistory: oc
    .route({
      method: 'GET',
      path: '/assets/{asset}/history',
      tags: ['Cardano » Assets'],
      summary: 'Asset history',
      description: 'History of a specific asset',
      successDescription: 'Return the information about the history of a specific asset',
    })
    .input(
      z.object({
        asset: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(AssetHistorySchema),
  getAssetsAssetTxs: oc
    .route({
      method: 'GET',
      path: '/assets/{asset}/txs',
      tags: ['Cardano » Assets'],
      summary: 'Asset txs',
      description: 'List of a specific asset transactions',
      deprecated: true,
      successDescription: 'Return the information about the history of a specific asset',
    })
    .input(
      z.object({
        asset: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(AssetTxsSchema),
  getAssetsAssetTransactions: oc
    .route({
      method: 'GET',
      path: '/assets/{asset}/transactions',
      tags: ['Cardano » Assets'],
      summary: 'Asset transactions',
      description: 'List of a specific asset transactions',
      successDescription: 'Return the information about the history of a specific asset',
    })
    .input(
      z.object({
        asset: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
        from: z.string().exactOptional(),
        to: z.string().exactOptional(),
      }),
    )
    .output(AssetTransactionsSchema),
  getAssetsAssetAddresses: oc
    .route({
      method: 'GET',
      path: '/assets/{asset}/addresses',
      tags: ['Cardano » Assets'],
      summary: 'Asset addresses',
      description: 'List of a addresses containing a specific asset',
      successDescription: 'Return the information about the history of a specific asset',
    })
    .input(
      z.object({
        asset: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(AssetAddressesSchema),
  getAssetsAssetUtxos: oc
    .route({
      method: 'GET',
      path: '/assets/{asset}/utxos',
      tags: ['Cardano » Assets'],
      summary: 'Asset UTXOs',
      description: 'List of unspent UTxOs containing the specified native asset.',
      successDescription: 'Return the UTXOs containing the specified asset',
    })
    .input(
      z.object({
        asset: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
        from: z.string().exactOptional(),
        to: z.string().exactOptional(),
      }),
    )
    .output(AssetUtxoContentSchema),
  getAssetsPolicyPolicyId: oc
    .route({
      method: 'GET',
      path: '/assets/policy/{policy_id}',
      tags: ['Cardano » Assets'],
      summary: 'Assets of a specific policy',
      description: 'List of asset minted under a specific policy',
      successDescription: 'Return the information about a specific asset',
    })
    .input(
      z.object({
        policy_id: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(AssetPolicySchema),
  getScripts: oc
    .route({
      method: 'GET',
      path: '/scripts',
      tags: ['Cardano » Scripts'],
      summary: 'Scripts',
      description: 'List of scripts.',
      successDescription: 'Return list of scripts',
    })
    .input(
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(ScriptsSchema),
  getScriptsScriptHash: oc
    .route({
      method: 'GET',
      path: '/scripts/{script_hash}',
      tags: ['Cardano » Scripts'],
      summary: 'Specific script',
      description: 'Information about a specific script',
      successDescription: 'Return the information about a specific script',
    })
    .input(z.object({ script_hash: z.string() }))
    .output(ScriptSchema),
  getScriptsScriptHashJson: oc
    .route({
      method: 'GET',
      path: '/scripts/{script_hash}/json',
      tags: ['Cardano » Scripts'],
      summary: 'Script JSON',
      description: 'JSON representation of a `timelock` script',
      successDescription: 'Return the JSON representation of a `timelock` script',
    })
    .input(z.object({ script_hash: z.string() }))
    .output(ScriptJsonSchema),
  getScriptsScriptHashCbor: oc
    .route({
      method: 'GET',
      path: '/scripts/{script_hash}/cbor',
      tags: ['Cardano » Scripts'],
      summary: 'Script CBOR',
      description: 'CBOR representation of a `plutus` script',
      successDescription: 'Return the CBOR representation of a `plutus` script',
    })
    .input(z.object({ script_hash: z.string() }))
    .output(ScriptCborSchema),
  getScriptsScriptHashRedeemers: oc
    .route({
      method: 'GET',
      path: '/scripts/{script_hash}/redeemers',
      tags: ['Cardano » Scripts'],
      summary: 'Redeemers of a specific script',
      description: 'List of redeemers of a specific script',
      successDescription: 'Return the information about redeemers of a specific script',
    })
    .input(
      z.object({
        script_hash: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(ScriptRedeemersSchema),
  getScriptsScriptHashUtxos: oc
    .route({
      method: 'GET',
      path: '/scripts/{script_hash}/utxos',
      tags: ['Cardano » Scripts'],
      summary: 'UTXOs holding the script as a reference script',
      description:
        'List of UTXOs that hold the given script as a reference script (CIP-33).\nThese outputs can be used as reference inputs (CIP-31) in a transaction to\nexecute the script without including its full bytes. A single script may be\nheld by multiple UTXOs, potentially at different addresses.\n',
      successDescription: 'Return the UTXOs holding the script as a reference script',
    })
    .input(
      z.object({
        script_hash: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(ScriptUtxosSchema),
  getScriptsDatumDatumHash: oc
    .route({
      method: 'GET',
      path: '/scripts/datum/{datum_hash}',
      tags: ['Cardano » Scripts'],
      summary: 'Datum value',
      description: 'Query JSON value of a datum by its hash',
      successDescription: 'Return the datum value',
    })
    .input(z.object({ datum_hash: z.string() }))
    .output(ScriptDatumSchema),
  getScriptsDatumDatumHashCbor: oc
    .route({
      method: 'GET',
      path: '/scripts/datum/{datum_hash}/cbor',
      tags: ['Cardano » Scripts'],
      summary: 'Datum CBOR value',
      description: 'Query CBOR serialised datum by its hash',
      successDescription: 'Return the CBOR serialised datum value',
    })
    .input(z.object({ datum_hash: z.string() }))
    .output(ScriptDatumCborSchema),
  getUtilsAddressesXpubXpubRoleIndex: oc
    .route({
      method: 'GET',
      path: '/utils/addresses/xpub/{xpub}/{role}/{index}',
      tags: ['Cardano » Utilities'],
      summary: 'Derive an address',
      description: 'Derive Shelley address from an xpub',
      successDescription: 'Return derivated Shelley address',
    })
    .input(
      z.object({
        xpub: z.string(),
        role: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        index: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(UtilsAddressesXpubSchema),
  postUtilsTxsEvaluate: oc
    .route({
      method: 'POST',
      path: '/utils/txs/evaluate',
      tags: ['Cardano » Utilities'],
      summary: 'Submit a transaction for execution units evaluation',
      description:
        'Submit an already serialized transaction to evaluate how much execution units it requires.\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
      successDescription:
        '<p>\n  <div class="custom-paragraph">\n    Returns result of EvaluateTx function from Ogmios see <a class="custom-link" href="https://ogmios.dev/mini-protocols/local-tx-submission/#evaluatetx">EvaluateTx</a>\n    and<a href="https://ogmios.dev/http-api/"> API reference (EvaluateTxResponse)</a> for related errors.\n  </div>\n</p>\n',
    })
    .input(
      z.object({
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(5)
          .exactOptional(),
      }),
    )
    .output(z.any()),
  postUtilsTxsEvaluateUtxos: oc
    .route({
      method: 'POST',
      path: '/utils/txs/evaluate/utxos',
      tags: ['Cardano » Utilities'],
      summary: 'Submit a transaction for execution units evaluation (additional UTXO set)',
      description:
        'Submit a JSON payload with transaction CBOR and additional UTXO set to evaluate how much execution units it requires.\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
      successDescription:
        '<p>\n  <div class="custom-paragraph">\n    Returns result of EvaluateTx function from Ogmios see <a class="custom-link" href="https://ogmios.dev/mini-protocols/local-tx-submission/#evaluatetx">EvaluateTx</a>\n    and<a href="https://ogmios.dev/api/"> API reference (EvaluateTxResponse)</a> for related errors.\n  </div>\n</p>\n',
    })
    .input(
      z.object({
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(5)
          .exactOptional(),
        cbor: z
          .string()
          .meta({ description: 'Transaction CBOR (encoded using base64 or base16).' }),
        additionalUtxoSet: z
          .array(
            z
              .array(
                z.union([
                  z
                    .object({
                      txId: z
                        .string()
                        .meta({ description: 'Transaction hash for the input' })
                        .exactOptional(),
                      index: z
                        .number()
                        .meta({ description: 'Index of the output within the transaction' })
                        .exactOptional(),
                    })
                    .meta({ description: 'TxIn' }),
                  z
                    .object({
                      address: z.string().meta({ description: 'Output address' }),
                      value: z.object({
                        coins: z.number().meta({ description: 'Lovelace amount' }),
                        assets: z
                          .record(z.string(), z.number())
                          .meta({ description: 'Assets amount' })
                          .exactOptional(),
                      }),
                      datum_hash: z.string().exactOptional(),
                      datum: z.any().exactOptional(),
                      script: z.any().exactOptional(),
                    })
                    .meta({ description: 'TxOut' }),
                ]),
              )
              .length(2),
          )
          .meta({
            description:
              'Additional UTXO as an array of tuples [TxIn, TxOut]. See https://ogmios.dev/mini-protocols/local-tx-submission/#additional-utxo-set.',
          })
          .exactOptional(),
      }),
    )
    .output(z.any()),
  postIpfsAdd: oc
    .route({
      method: 'POST',
      path: '/ipfs/add',
      tags: ['IPFS » Add'],
      summary: 'Add a file to IPFS',
      description:
        'You need to `/ipfs/pin/add` an object to avoid it being garbage collected. This usage\nis being counted in your user account quota.\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
      successDescription: 'Returns information about added IPFS object',
    })
    .output(
      z.object({
        name: z.string().meta({ description: 'Name of the file', examples: ['README.md'] }),
        ipfs_hash: z
          .string()
          .meta({
            description: 'IPFS hash of the file',
            examples: ['QmZbHqiCxKEVX7QfijzJTkZiSi3WEVTcvANgNAWzDYgZDr'],
          }),
        size: z.string().meta({ description: 'IPFS node size in Bytes', examples: ['125297'] }),
      }),
    ),
  getIpfsGatewayIPFSPath: oc
    .route({
      method: 'GET',
      path: '/ipfs/gateway/{IPFS_path}',
      tags: ['IPFS » Gateway'],
      summary: 'Relay to an IPFS gateway',
      description:
        'Retrieve an object from the IPFS gateway (useful if you do not want to rely on a public gateway, such as `ipfs.blockfrost.dev`).\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
      successDescription: 'Returns the object content',
    })
    .input(z.object({ IPFS_path: z.string().meta({ description: 'Path to the IPFS object' }) })),
  postIpfsPinAddIPFSPath: oc
    .route({
      method: 'POST',
      path: '/ipfs/pin/add/{IPFS_path}',
      tags: ['IPFS » Pins'],
      summary: 'Pin an object',
      description:
        "Pinning is necessary to avoid regular garbage collection (deletion) of IPFS objects. Non-pinned objects are regularly being removed without prior notice. Pinned objects are counted in your user storage quota.\n\n**Note:** If the object was pinned to Filecoin (using `filecoin=true`), it cannot be removed or unpinned due to Filecoin's immutable and persistent storage guarantees. Please ensure careful consideration when pinning objects to Filecoin, as the action is irreversible.\n",
      successDescription: 'Returns pinned object',
    })
    .input(
      z.object({
        IPFS_path: z.string().meta({ description: 'Path to the IPFS object' }),
        filecoin: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z.object({
        ipfs_hash: z
          .string()
          .meta({
            description: 'IPFS hash of the pinned object',
            examples: ['QmPojRfAXYAXV92Dof7gtSgaVuxEk64xx9CKvprqu9VwA8'],
          }),
        state: z
          .enum(['queued', 'pinned', 'unpinned', 'failed', 'gc'])
          .meta({ description: 'State of the pin action', examples: ['queued'] }),
        filecoin: z
          .boolean()
          .meta({ description: 'Whether filecoin was used to pin the resource.' }),
      }),
    ),
  getIpfsPinList: oc
    .route({
      method: 'GET',
      path: '/ipfs/pin/list',
      tags: ['IPFS » Pins'],
      summary: 'List pinned objects',
      description:
        'List objects pinned to local storage\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
      successDescription: 'Returns pinned objects',
    })
    .input(
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(21474836),
          )
          .default(1)
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          time_created: z
            .int()
            .meta({
              description: 'Creation time of the IPFS object on our backends',
              examples: [1615551024],
            }),
          time_pinned: z
            .int()
            .meta({
              description: 'Pin time of the IPFS object on our backends',
              examples: [1615551024],
            }),
          ipfs_hash: z
            .string()
            .meta({
              description: 'IPFS hash of the pinned object',
              examples: ['QmdVMnULrY95mth2XkwjxDtMHvzuzmvUPTotKE1tgqKbCx'],
            }),
          size: z
            .string()
            .meta({ description: 'Size of the object in Bytes', examples: ['1615551024'] }),
          state: z
            .enum(['queued', 'pinned', 'unpinned', 'failed', 'gc'])
            .meta({
              description:
                'State of the pinned object, which is `queued` when we are retriving object. If this\nis successful the state is changed to `pinned` or `failed` if not. The state `gc` means the\npinned item has been garbage collected due to account being over storage quota or after it has\nbeen moved to `unpinned` state by removing the object pin.\n',
              examples: ['pinned'],
            }),
          filecoin: z
            .boolean()
            .meta({ description: 'Whether filecoin was used to pin the resource.' }),
        }),
      ),
    ),
  getIpfsPinListIPFSPath: oc
    .route({
      method: 'GET',
      path: '/ipfs/pin/list/{IPFS_path}',
      tags: ['IPFS » Pins'],
      summary: 'Get details about pinned object',
      description:
        'Get information about locally pinned IPFS object\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n',
      successDescription: 'Returns the pins pinned',
    })
    .input(z.object({ IPFS_path: z.string().meta({ description: 'The path to the IPFS object' }) }))
    .output(
      z.object({
        time_created: z
          .int()
          .meta({
            description: 'Time of the creation of the IPFS object on our backends',
            examples: [1615551024],
          }),
        time_pinned: z
          .int()
          .meta({
            description: 'Time of the pin of the IPFS object on our backends',
            examples: [1615551024],
          }),
        ipfs_hash: z
          .string()
          .meta({
            description: 'IPFS hash of the pinned object',
            examples: ['QmdVMnULrY95mth2XkwjxDtMHvzuzmvUPTotKE1tgqKbCx'],
          }),
        size: z
          .string()
          .meta({ description: 'Size of the object in Bytes', examples: ['1615551024'] }),
        state: z
          .enum(['queued', 'pinned', 'unpinned', 'failed', 'gc'])
          .meta({
            description:
              'State of the pinned object. We define 5 states: `queued`, `pinned`, `unpinned`, `failed`, `gc`.\nWhen the object is pending retrieval (i.e. after `/ipfs/pin/add/{IPFS_path}`), the state is `queued`.\nIf the object is already successfully retrieved, state is changed to `pinned` or `failed` otherwise.\nWhen object is unpinned (i.e. after `/ipfs/pin/remove/{IPFS_path}`) it is marked for garbage collection.\nState `gc` means that a previously `unpinned` item has been garbage collected due to account being over storage quota.\n',
            examples: ['pinned'],
          }),
        filecoin: z
          .boolean()
          .meta({ description: 'Whether filecoin was used to pin the resource.' }),
      }),
    ),
  postIpfsPinRemoveIPFSPath: oc
    .route({
      method: 'POST',
      path: '/ipfs/pin/remove/{IPFS_path}',
      tags: ['IPFS » Pins'],
      summary: 'Remove a IPFS pin',
      description:
        'Remove pinned objects from local storage\n\n<p>\n  <span class="hosted">Hosted</span> Endpoint only available for hosted variant.\n</p>\n\n**Note:** If the object was pinned to Filecoin (using `filecoin=true`), it cannot be removed or unpinned due to Filecoin\'s immutable and persistent storage guarantees. Please ensure careful consideration when pinning objects to Filecoin, as the action is irreversible.\n',
      successDescription: 'Returns the pins removed',
    })
    .input(z.object({ IPFS_path: z.string().meta({ description: 'The path to the IPFS object' }) }))
    .output(
      z.object({
        ipfs_hash: z
          .string()
          .meta({
            description: 'IPFS hash of the pinned object',
            examples: ['QmPojRfAXYAXV92Dof7gtSgaVuxEk64xx9CKvprqu9VwA8'],
          }),
        state: z
          .enum(['queued', 'pinned', 'unpinned', 'failed', 'gc'])
          .meta({ description: 'State of the pin action', examples: ['unpinned'] }),
      }),
    ),
  getMetrics: oc
    .route({
      method: 'GET',
      path: '/metrics',
      tags: ['Metrics'],
      summary: 'Blockfrost usage metrics',
      description: 'History of your Blockfrost usage metrics in the past 30 days.',
      successDescription: 'Return the last 30 days of metrics',
    })
    .output(MetricsSchema),
  getMetricsEndpoints: oc
    .route({
      method: 'GET',
      path: '/metrics/endpoints',
      tags: ['Metrics'],
      summary: 'Blockfrost endpoint usage metrics',
      description: 'History of your Blockfrost usage metrics per endpoint in the past 30 days.\n',
      successDescription: 'Return the last 30 days of metrics',
    })
    .output(MetricsEndpointsSchema),
  getNetwork: oc
    .route({
      method: 'GET',
      path: '/network',
      tags: ['Cardano » Network'],
      summary: 'Network information',
      description: 'Return detailed network information.',
      successDescription: 'Return detailed network information.',
    })
    .output(NetworkSchema),
  getNetworkEras: oc
    .route({
      method: 'GET',
      path: '/network/eras',
      tags: ['Cardano » Network'],
      summary: 'Query summary of blockchain eras',
      description:
        'Returns start and end of each era along with\nparameters that can vary between hard forks.\n',
      successDescription: 'Returns era summaries content.',
    })
    .output(NetworkErasSchema),
}
