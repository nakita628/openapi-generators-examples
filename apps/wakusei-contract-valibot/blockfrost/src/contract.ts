import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        url: v.pipe(v.string(), v.metadata({ examples: ['https://blockfrost.io/'] })),
        version: v.pipe(v.string(), v.metadata({ examples: ['0.1.0'] })),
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
    .output(v.object({ is_healthy: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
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
      v.object({
        server_time: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [1603400958947] }),
        ),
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
      v.object({
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
    .input(v.object({ hash_or_number: v.string() }))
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
      v.object({
        hash_or_number: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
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
      v.object({
        hash_or_number: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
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
      v.object({
        slot_number: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        epoch_number: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        slot_number: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        hash_or_number: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        hash_or_number: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        hash_or_number: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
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
      v.object({
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        cc_id: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
        order_by: v.optional(v.literal('amount')),
        retired: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expired: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
    .input(v.object({ drep_id: v.string() }))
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
      v.object({
        drep_id: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
    .input(v.object({ drep_id: v.string() }))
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
      v.object({
        drep_id: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        drep_id: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        tx_hash: v.string(),
        cert_index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        tx_hash: v.string(),
        cert_index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        tx_hash: v.string(),
        cert_index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        tx_hash: v.string(),
        cert_index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        tx_hash: v.string(),
        cert_index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
    .input(v.object({ gov_action_id: v.string() }))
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
    .input(v.object({ gov_action_id: v.string() }))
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
      v.object({
        gov_action_id: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        gov_action_id: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
    .input(v.object({ gov_action_id: v.string() }))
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
      v.object({
        number: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        number: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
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
      v.object({
        number: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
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
      v.object({
        number: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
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
      v.object({
        number: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        pool_id: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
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
      v.object({
        number: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        number: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        pool_id: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        number: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
    .input(v.object({ hash: v.string() }))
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
    .input(v.object({ hash: v.string() }))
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
    .input(v.object({ hash: v.string() }))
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
    .input(v.object({ hash: v.string() }))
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
    .input(v.object({ hash: v.string() }))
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
    .input(v.object({ hash: v.string() }))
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
    .input(v.object({ hash: v.string() }))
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
    .input(v.object({ hash: v.string() }))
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
    .input(v.object({ hash: v.string() }))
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
    .input(v.object({ hash: v.string() }))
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
    .input(v.object({ hash: v.string() }))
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
    .input(v.object({ hash: v.string() }))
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
    .input(v.object({ hash: v.string() }))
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
      v.pipe(
        v.pipe(v.string(), v.hexadecimal(), v.codePoints(64)),
        v.metadata({
          examples: ['d1662b24fa9fe985fc2dce47455df399cb2e31e1e1819339e885801cc3578908'],
        }),
      ),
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
    .input(v.object({ stake_address: v.string() }))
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
      v.object({
        stake_address: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        stake_address: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        stake_address: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        stake_address: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        stake_address: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        stake_address: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        stake_address: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        stake_address: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
    .input(v.object({ stake_address: v.string() }))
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
      v.object({
        stake_address: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        stake_address: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
        from: v.optional(v.string()),
        to: v.optional(v.string()),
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
      v.object({
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
    .input(v.object({ hash: v.string() }))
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
      v.object({
        address: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        label: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        label: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
    .input(v.object({ address: v.string() }))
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
    .input(v.object({ address: v.string() }))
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
    .input(v.object({ address: v.string() }))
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
      v.object({
        address: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        address: v.string(),
        asset: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        address: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        address: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
        from: v.optional(v.string()),
        to: v.optional(v.string()),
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
      v.object({
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
    .input(v.object({ pool_id: v.string() }))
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
      v.object({
        pool_id: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
    .input(v.object({ pool_id: v.string() }))
    .output(v.union([PoolMetadataSchema, EmptyObjectSchema])),
  getPoolsPoolIdRelays: oc
    .route({
      method: 'GET',
      path: '/pools/{pool_id}/relays',
      tags: ['Cardano » Pools'],
      summary: 'Stake pool relays',
      description: 'Relays of a stake pool.',
      successDescription: 'Return the pool relays information content.',
    })
    .input(v.object({ pool_id: v.string() }))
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
      v.object({
        pool_id: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        pool_id: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        pool_id: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        pool_id: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
    .input(v.object({ asset: v.string() }))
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
      v.object({
        asset: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        asset: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        asset: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
        from: v.optional(v.string()),
        to: v.optional(v.string()),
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
      v.object({
        asset: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        asset: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
        from: v.optional(v.string()),
        to: v.optional(v.string()),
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
      v.object({
        policy_id: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
    .input(v.object({ script_hash: v.string() }))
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
    .input(v.object({ script_hash: v.string() }))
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
    .input(v.object({ script_hash: v.string() }))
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
      v.object({
        script_hash: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
      v.object({
        script_hash: v.string(),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
    .input(v.object({ datum_hash: v.string() }))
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
    .input(v.object({ datum_hash: v.string() }))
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
      v.object({
        xpub: v.string(),
        role: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        version: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '5',
            ),
            v.metadata({ default: 5 }),
          ),
        ),
      }),
    )
    .output(v.any()),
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
      v.object({
        version: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '5',
            ),
            v.metadata({ default: 5 }),
          ),
        ),
        cbor: v.pipe(
          v.string(),
          v.description('Transaction CBOR (encoded using base64 or base16).'),
        ),
        additionalUtxoSet: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.array(
                  v.union([
                    v.pipe(
                      v.partial(
                        v.object({
                          txId: v.pipe(v.string(), v.description('Transaction hash for the input')),
                          index: v.pipe(
                            v.number(),
                            v.description('Index of the output within the transaction'),
                          ),
                        }),
                      ),
                      v.description('TxIn'),
                    ),
                    v.pipe(
                      v.object({
                        address: v.pipe(v.string(), v.description('Output address')),
                        value: v.object({
                          coins: v.pipe(v.number(), v.description('Lovelace amount')),
                          assets: v.optional(
                            v.pipe(
                              v.record(v.string(), v.number()),
                              v.description('Assets amount'),
                            ),
                          ),
                        }),
                        datum_hash: v.optional(v.string()),
                        datum: v.optional(v.any()),
                        script: v.optional(v.any()),
                      }),
                      v.description('TxOut'),
                    ),
                  ]),
                ),
                v.length(2),
              ),
            ),
            v.description(
              'Additional UTXO as an array of tuples [TxIn, TxOut]. See https://ogmios.dev/mini-protocols/local-tx-submission/#additional-utxo-set.',
            ),
          ),
        ),
      }),
    )
    .output(v.any()),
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
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Name of the file'),
          v.metadata({ examples: ['README.md'] }),
        ),
        ipfs_hash: v.pipe(
          v.string(),
          v.description('IPFS hash of the file'),
          v.metadata({ examples: ['QmZbHqiCxKEVX7QfijzJTkZiSi3WEVTcvANgNAWzDYgZDr'] }),
        ),
        size: v.pipe(
          v.string(),
          v.description('IPFS node size in Bytes'),
          v.metadata({ examples: ['125297'] }),
        ),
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
    .input(v.object({ IPFS_path: v.pipe(v.string(), v.description('Path to the IPFS object')) })),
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
      v.object({
        IPFS_path: v.pipe(v.string(), v.description('Path to the IPFS object')),
        filecoin: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.object({
        ipfs_hash: v.pipe(
          v.string(),
          v.description('IPFS hash of the pinned object'),
          v.metadata({ examples: ['QmPojRfAXYAXV92Dof7gtSgaVuxEk64xx9CKvprqu9VwA8'] }),
        ),
        state: v.pipe(
          v.picklist(['queued', 'pinned', 'unpinned', 'failed', 'gc']),
          v.description('State of the pin action'),
          v.metadata({ examples: ['queued'] }),
        ),
        filecoin: v.pipe(
          v.boolean(),
          v.description('Whether filecoin was used to pin the resource.'),
        ),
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
      v.object({
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 21474836 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(21474836),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
      }),
    )
    .output(
      v.array(
        v.object({
          time_created: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Creation time of the IPFS object on our backends'),
            v.metadata({ examples: [1615551024] }),
          ),
          time_pinned: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Pin time of the IPFS object on our backends'),
            v.metadata({ examples: [1615551024] }),
          ),
          ipfs_hash: v.pipe(
            v.string(),
            v.description('IPFS hash of the pinned object'),
            v.metadata({ examples: ['QmdVMnULrY95mth2XkwjxDtMHvzuzmvUPTotKE1tgqKbCx'] }),
          ),
          size: v.pipe(
            v.string(),
            v.description('Size of the object in Bytes'),
            v.metadata({ examples: ['1615551024'] }),
          ),
          state: v.pipe(
            v.picklist(['queued', 'pinned', 'unpinned', 'failed', 'gc']),
            v.description(
              'State of the pinned object, which is `queued` when we are retriving object. If this\nis successful the state is changed to `pinned` or `failed` if not. The state `gc` means the\npinned item has been garbage collected due to account being over storage quota or after it has\nbeen moved to `unpinned` state by removing the object pin.\n',
            ),
            v.metadata({ examples: ['pinned'] }),
          ),
          filecoin: v.pipe(
            v.boolean(),
            v.description('Whether filecoin was used to pin the resource.'),
          ),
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
    .input(
      v.object({ IPFS_path: v.pipe(v.string(), v.description('The path to the IPFS object')) }),
    )
    .output(
      v.object({
        time_created: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Time of the creation of the IPFS object on our backends'),
          v.metadata({ examples: [1615551024] }),
        ),
        time_pinned: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Time of the pin of the IPFS object on our backends'),
          v.metadata({ examples: [1615551024] }),
        ),
        ipfs_hash: v.pipe(
          v.string(),
          v.description('IPFS hash of the pinned object'),
          v.metadata({ examples: ['QmdVMnULrY95mth2XkwjxDtMHvzuzmvUPTotKE1tgqKbCx'] }),
        ),
        size: v.pipe(
          v.string(),
          v.description('Size of the object in Bytes'),
          v.metadata({ examples: ['1615551024'] }),
        ),
        state: v.pipe(
          v.picklist(['queued', 'pinned', 'unpinned', 'failed', 'gc']),
          v.description(
            'State of the pinned object. We define 5 states: `queued`, `pinned`, `unpinned`, `failed`, `gc`.\nWhen the object is pending retrieval (i.e. after `/ipfs/pin/add/{IPFS_path}`), the state is `queued`.\nIf the object is already successfully retrieved, state is changed to `pinned` or `failed` otherwise.\nWhen object is unpinned (i.e. after `/ipfs/pin/remove/{IPFS_path}`) it is marked for garbage collection.\nState `gc` means that a previously `unpinned` item has been garbage collected due to account being over storage quota.\n',
          ),
          v.metadata({ examples: ['pinned'] }),
        ),
        filecoin: v.pipe(
          v.boolean(),
          v.description('Whether filecoin was used to pin the resource.'),
        ),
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
    .input(
      v.object({ IPFS_path: v.pipe(v.string(), v.description('The path to the IPFS object')) }),
    )
    .output(
      v.object({
        ipfs_hash: v.pipe(
          v.string(),
          v.description('IPFS hash of the pinned object'),
          v.metadata({ examples: ['QmPojRfAXYAXV92Dof7gtSgaVuxEk64xx9CKvprqu9VwA8'] }),
        ),
        state: v.pipe(
          v.picklist(['queued', 'pinned', 'unpinned', 'failed', 'gc']),
          v.description('State of the pin action'),
          v.metadata({ examples: ['unpinned'] }),
        ),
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
