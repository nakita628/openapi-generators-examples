import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AltairBeaconBlockSchema,
  AltairBeaconStateSchema,
  AltairLightClientBootstrapSchema,
  AltairLightClientFinalityUpdateSchema,
  AltairLightClientOptimisticUpdateSchema,
  AltairLightClientUpdateSchema,
  AltairSignedBeaconBlockSchema,
  AltairSignedContributionAndProofSchema,
  AltairSyncCommitteeContributionSchema,
  AltairSyncCommitteeSchema,
  AltairSyncCommitteeSignatureSchema,
  AltairSyncCommitteeSubscriptionSchema,
  AltairSyncDutySchema,
  AttestationsRewardsSchema,
  AttesterDutySchema,
  BeaconCommitteeSelectionSchema,
  BellatrixBeaconBlockSchema,
  BellatrixBeaconStateSchema,
  BellatrixBlindedBeaconBlockSchema,
  BellatrixSignedBeaconBlockSchema,
  BellatrixSignedBlindedBeaconBlockSchema,
  BlobsSchema,
  BlockRewardsSchema,
  BroadcastValidationSchema,
  BuilderResponseSchema,
  BuilderStatusSchema,
  CapellaBeaconBlockSchema,
  CapellaBeaconStateSchema,
  CapellaBlindedBeaconBlockSchema,
  CapellaLightClientBootstrapSchema,
  CapellaLightClientFinalityUpdateSchema,
  CapellaLightClientOptimisticUpdateSchema,
  CapellaLightClientUpdateSchema,
  CapellaSignedBLSToExecutionChangeSchema,
  CapellaSignedBeaconBlockSchema,
  CapellaSignedBlindedBeaconBlockSchema,
  CheckpointSchema,
  ClientVersionV1Schema,
  CommitteeSchema,
  ConsensusVersionSchema,
  DenebBeaconStateSchema,
  DenebBlindedBeaconBlockSchema,
  DenebBlockContentsSchema,
  DenebLightClientBootstrapSchema,
  DenebLightClientFinalityUpdateSchema,
  DenebLightClientOptimisticUpdateSchema,
  DenebLightClientUpdateSchema,
  DenebSignedBeaconBlockSchema,
  DenebSignedBlindedBeaconBlockSchema,
  DependentRootSchema,
  ElectraAttestationSchema,
  ElectraAttesterSlashingSchema,
  ElectraBeaconStateSchema,
  ElectraBlindedBeaconBlockSchema,
  ElectraBlockContentsSchema,
  ElectraLightClientBootstrapSchema,
  ElectraLightClientFinalityUpdateSchema,
  ElectraLightClientOptimisticUpdateSchema,
  ElectraLightClientUpdateSchema,
  ElectraPendingConsolidationsSchema,
  ElectraPendingDepositsSchema,
  ElectraPendingPartialWithdrawalsSchema,
  ElectraSignedAggregateAndProofSchema,
  ElectraSignedBeaconBlockSchema,
  ElectraSignedBlindedBeaconBlockSchema,
  ElectraSingleAttestationSchema,
  ExecutionAddressSchema,
  ExecutionOptimisticSchema,
  ExtraDataSchema,
  FinalizedSchema,
  ForkSchema,
  ForkVersionSchema,
  FuluBeaconStateSchema,
  FuluBlockContentsSchema,
  FuluDataColumnSidecarsSchema,
  GenesisTimeSchema,
  GloasAttestationSchema,
  GloasAttesterSlashingSchema,
  GloasBeaconBlockSchema,
  GloasBeaconStateSchema,
  GloasBlockContentsSchema,
  GloasBuilderEntrySchema,
  GloasBuilderPendingPaymentsSchema,
  GloasBuilderPendingWithdrawalsSchema,
  GloasBuilderPreferencesEntrySchema,
  GloasDataColumnSidecarsSchema,
  GloasExecutionPayloadEnvelopeSchema,
  GloasLightClientBootstrapSchema,
  GloasLightClientFinalityUpdateSchema,
  GloasLightClientOptimisticUpdateSchema,
  GloasLightClientUpdateSchema,
  GloasPayloadAttestationDataSchema,
  GloasPayloadAttestationMessageSchema,
  GloasPayloadAttestationSchema,
  GloasPayloadTimelinessCommitteeSchema,
  GloasPendingConsolidationsSchema,
  GloasPendingDepositsSchema,
  GloasPendingPartialWithdrawalsSchema,
  GloasSignedAggregateAndProofSchema,
  GloasSignedBeaconBlockSchema,
  GloasSignedExecutionPayloadBidSchema,
  GloasSignedExecutionPayloadEnvelopeSchema,
  GloasSignedProposerPreferencesSchema,
  GraffitiSchema,
  NetworkIdentitySchema,
  NodeSchema,
  NodeV2Schema,
  PeerConnectionDirectionSchema,
  PeerConnectionStateSchema,
  PeerIdSchema,
  PeerSchema,
  Phase0AttestationDataSchema,
  Phase0AttestationSchema,
  Phase0AttesterSlashingSchema,
  Phase0BeaconBlockSchema,
  Phase0BeaconStateSchema,
  Phase0ProposerSlashingSchema,
  Phase0SignedAggregateAndProofSchema,
  Phase0SignedBeaconBlockHeaderSchema,
  Phase0SignedBeaconBlockSchema,
  Phase0SignedVoluntaryExitSchema,
  ProposerDutySchema,
  PtcDutySchema,
  RootSchema,
  SignatureSchema,
  SignedValidatorRegistrationSchema,
  SyncCommitteeRewardsSchema,
  SyncCommitteeSelectionSchema,
  Uint64Schema,
  ValidatorBalanceResponseSchema,
  ValidatorIdentityResponseSchema,
  ValidatorResponseSchema,
  ValidatorStatusSchema,
  VersionSchema,
  VersionedHashSchema,
} from '../components'

export const getEthV1BeaconGenesis = os
  .route({
    method: 'GET',
    path: '/eth/v1/beacon/genesis',
    tags: ['Beacon', 'ValidatorRequiredApi'],
    summary: "Retrieve details of the chain's genesis.",
    description: "Retrieve details of the chain's genesis which can be used to identify chain.",
    successDescription: 'Request successful',
  })
  .output(
    v.object({
      data: v.object({
        genesis_time: GenesisTimeSchema,
        genesis_validators_root: RootSchema,
        genesis_fork_version: ForkVersionSchema,
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1BeaconStatesStateIdRoot = os
  .route({
    method: 'GET',
    path: '/eth/v1/beacon/states/{state_id}/root',
    tags: ['Beacon'],
    summary: 'Get state SSZ HashTreeRoot',
    description:
      "Calculates HashTreeRoot for state with given 'stateId'. If stateId is root, same value will be returned.",
    successDescription: 'Success',
  })
  .input(v.object({ state_id: v.string() }))
  .output(
    v.object({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: v.object({
        root: v.pipe(RootSchema, v.description('HashTreeRoot of BeaconState object')),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1BeaconStatesStateIdFork = os
  .route({
    method: 'GET',
    path: '/eth/v1/beacon/states/{state_id}/fork',
    tags: ['Beacon', 'ValidatorRequiredApi'],
    summary: 'Get Fork object for requested state',
    description:
      "Returns [Fork](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#fork) object for state with given 'stateId'.",
    successDescription: 'Success',
  })
  .input(v.object({ state_id: v.string() }))
  .output(
    v.object({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: ForkSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1BeaconStatesStateIdFinalityCheckpoints = os
  .route({
    method: 'GET',
    path: '/eth/v1/beacon/states/{state_id}/finality_checkpoints',
    tags: ['Beacon'],
    summary: 'Get state finality checkpoints',
    description:
      "Returns finality checkpoints for state with given 'stateId'.\nIn case finality is not yet achieved, checkpoint should return epoch 0 and ZERO_HASH as root.\n",
    successDescription: 'Success',
  })
  .input(v.object({ state_id: v.string() }))
  .output(
    v.object({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: v.object({
        previous_justified: CheckpointSchema,
        current_justified: CheckpointSchema,
        finalized: CheckpointSchema,
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1BeaconStatesStateIdValidators = os
  .route({
    method: 'GET',
    path: '/eth/v1/beacon/states/{state_id}/validators',
    tags: ['Beacon'],
    summary: 'Get validators from state',
    description:
      'Returns filterable list of validators with their balance, status and index.\n\nInformation will be returned for all indices or public key that match known validators.  If an index or public key does not\nmatch any known validator, no information will be returned but this will not cause an error.  There are no guarantees for the\nreturned data in terms of ordering; both the index and public key are returned for each validator, and can be used to confirm\nfor which inputs a response has been returned.\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      state_id: v.string(),
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({
            type: 'array',
            maxItems: 64,
            uniqueItems: true,
            items: {
              description:
                'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
              type: 'string',
            },
          }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.description(
                'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
              ),
            ),
          ),
          v.maxLength(64),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.union([
              ValidatorStatusSchema,
              v.picklist(['active', 'pending', 'exited', 'withdrawal']),
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .output(
    v.object({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: v.array(ValidatorResponseSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEthV1BeaconStatesStateIdValidators = os
  .route({
    method: 'POST',
    path: '/eth/v1/beacon/states/{state_id}/validators',
    tags: ['Beacon'],
    summary: 'Get validators from state',
    description:
      'Returns filterable list of validators with their balance, status and index.\n\nInformation will be returned for all indices or public key that match known validators.  If an index or public key does not\nmatch any known validator, no information will be returned but this will not cause an error.  There are no guarantees for the\nreturned data in terms of ordering; both the index and public key are returned for each validator, and can be used to confirm\nfor which inputs a response has been returned.\n\nThe POST variant of this endpoint has the same semantics as the GET endpoint but passes\nthe lists of IDs and statuses via a POST body in order to enable larger requests.\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      state_id: v.string(),
      ids: v.optional(
        v.pipe(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            'An array of values, with each value either a hex encoded public key (any bytes48 with 0x prefix) or a validator index.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then all validators will be returned.\n',
          ),
        ),
      ),
      statuses: v.optional(
        v.pipe(
          v.pipe(
            v.array(
              v.union([
                ValidatorStatusSchema,
                v.picklist(['active', 'pending', 'exited', 'withdrawal']),
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            'An array of validator statuses to filter on.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then validators with all statuses will be returned.\n',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: v.array(ValidatorResponseSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1BeaconStatesStateIdValidatorsValidatorId = os
  .route({
    method: 'GET',
    path: '/eth/v1/beacon/states/{state_id}/validators/{validator_id}',
    tags: ['Beacon', 'ValidatorRequiredApi'],
    summary: 'Get validator from state by id',
    description:
      'Returns validator specified by state and id or public key along with status and balance.',
    successDescription: 'Success',
  })
  .input(v.object({ state_id: v.string(), validator_id: v.string() }))
  .output(
    v.object({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: ValidatorResponseSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1BeaconStatesStateIdValidatorBalances = os
  .route({
    method: 'GET',
    path: '/eth/v1/beacon/states/{state_id}/validator_balances',
    tags: ['Beacon'],
    summary: 'Get validator balances from state',
    description:
      'Returns filterable list of validators balances.\n\nBalances will be returned for all indices or public key that match known validators. If an index or public key does not\nmatch any known validator, no balance will be returned but this will not cause an error. There are no guarantees for the\nreturned data in terms of ordering; the index is returned for each balance, and can be used to confirm for which inputs a\nresponse has been returned.\n\nDepending on `Accept` header data can be returned either as JSON or as bytes serialized by SSZ.\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      state_id: v.string(),
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({
            type: 'array',
            maxItems: 64,
            uniqueItems: true,
            items: {
              description:
                'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
              type: 'string',
            },
          }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.description(
                'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
              ),
            ),
          ),
          v.maxLength(64),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .output(
    v.object({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: v.array(ValidatorBalanceResponseSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEthV1BeaconStatesStateIdValidatorBalances = os
  .route({
    method: 'POST',
    path: '/eth/v1/beacon/states/{state_id}/validator_balances',
    tags: ['Beacon'],
    summary: 'Get validator balances from state',
    description:
      'Returns filterable list of validators balances.\n\nBalances will be returned for all indices or public keys that match known validators. If an index or public key does not\nmatch any known validator, no balance will be returned but this will not cause an error. There are no guarantees for the\nreturned data in terms of ordering; the index is returned for each balance, and can be used to confirm for which inputs a\nresponse has been returned.\n\nDepending on `Accept` header data can be returned either as JSON or as bytes serialized by SSZ.\n',
    successDescription: 'Success',
  })
  .input(v.object({ state_id: v.string() }))
  .output(
    v.object({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: v.array(ValidatorBalanceResponseSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEthV1BeaconStatesStateIdValidatorIdentities = os
  .route({
    method: 'POST',
    path: '/eth/v1/beacon/states/{state_id}/validator_identities',
    tags: ['Beacon'],
    summary: 'Get validator identities from state',
    description:
      'Returns filterable list of validators identities.\n\nIdentities will be returned for all indices or public keys that match known validators. If an index or public key does not\nmatch any known validator, no identity will be returned but this will not cause an error. There are no guarantees for the\nreturned data in terms of ordering.\n\n Depending on `Accept` header data can be returned either as JSON or as bytes serialized by SSZ.\n',
    successDescription: 'Success',
  })
  .input(v.object({ state_id: v.string() }))
  .output(
    v.object({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: v.array(ValidatorIdentityResponseSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEthV1BeaconStatesStateIdBuilders = os
  .route({
    method: 'POST',
    path: '/eth/v1/beacon/states/{state_id}/builders',
    tags: ['Beacon'],
    summary: 'Get builders from state',
    description:
      'Returns filterable list of builders with their status and index.\n\nInformation will be returned for all indices or public keys that match known builders. If an index or public key does not\nmatch any known builder, no information will be returned but this will not cause an error. There are no guarantees for the\nreturned data in terms of ordering; both the index and public key are returned for each builder, and can be used to confirm\nfor which inputs a response has been returned.\n\nReturns 400 if the requested state is prior to Gloas.\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      state_id: v.string(),
      ids: v.optional(
        v.pipe(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            'An array of values, with each value either a hex encoded public key (any bytes48 with 0x prefix) or a builder index.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then all builders will be returned.\n',
          ),
        ),
      ),
      statuses: v.optional(
        v.pipe(
          v.pipe(
            v.array(BuilderStatusSchema),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.description(
            'An array of builder statuses to filter on.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then builders with all statuses will be returned.\n',
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: v.array(BuilderResponseSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1BeaconStatesStateIdCommittees = os
  .route({
    method: 'GET',
    path: '/eth/v1/beacon/states/{state_id}/committees',
    tags: ['Beacon'],
    summary: 'Get all committees for a state.',
    description: 'Retrieves the committees for the given state.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      state_id: v.string(),
      epoch: v.optional(Uint64Schema),
      index: v.optional(Uint64Schema),
      slot: v.optional(Uint64Schema),
    }),
  )
  .output(
    v.object({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: v.array(CommitteeSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1BeaconStatesStateIdSyncCommittees = os
  .route({
    method: 'GET',
    path: '/eth/v1/beacon/states/{state_id}/sync_committees',
    tags: ['Beacon'],
    summary: 'Get sync committees for a state.',
    description:
      'Retrieves the sync committee of the requested epoch for the given state, which is the current or the next sync committee of the state. Also returns the subcommittee assignments.',
    successDescription: 'Success',
  })
  .input(v.object({ state_id: v.string(), epoch: v.optional(Uint64Schema) }))
  .output(
    v.object({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: AltairSyncCommitteeSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1BeaconStatesStateIdPtc = os
  .route({
    method: 'GET',
    path: '/eth/v1/beacon/states/{state_id}/ptc',
    tags: ['Beacon'],
    summary: 'Get the payload timeliness committee for a slot.',
    description:
      'Returns the [payload timeliness committee](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/beacon-chain.md#new-get_ptc) for the requested slot from the state with the given `state_id`.\nShould return 400 if the state retrieved or the requested slot is prior to Gloas.\n',
    successDescription: 'Success',
  })
  .input(v.object({ state_id: v.string(), slot: v.optional(Uint64Schema) }))
  .output(
    v.object({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: v.object({ slot: Uint64Schema, validators: GloasPayloadTimelinessCommitteeSchema }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1BeaconStatesStateIdRandao = os
  .route({
    method: 'GET',
    path: '/eth/v1/beacon/states/{state_id}/randao',
    tags: ['Beacon'],
    summary: 'Get the RANDAO mix for some epoch in a specified state.',
    description:
      "Fetch the RANDAO mix for the requested epoch from the state identified by `state_id`.\n\nIf an epoch is not specified then the RANDAO mix for the state's current epoch will be returned.\n\nBy adjusting the `state_id` parameter you can query for any historic value of the RANDAO mix.\nOrdinarily states from the same epoch will mutate the RANDAO mix for that epoch as blocks are\napplied.\n",
    successDescription: 'Success',
  })
  .input(v.object({ state_id: v.string(), epoch: v.optional(Uint64Schema) }))
  .output(
    v.object({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: v.object({
        randao: v.pipe(RootSchema, v.description('RANDAO mix for requested epoch in state.')),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1BeaconStatesStateIdPendingConsolidations = os
  .route({
    method: 'GET',
    path: '/eth/v1/beacon/states/{state_id}/pending_consolidations',
    tags: ['Beacon'],
    summary: 'Get State Pending Consolidations',
    description:
      "Returns pending consolidations for state with given 'stateId'. Should return 400 if the state retrieved is prior to Electra.\n",
    successDescription: 'Success',
  })
  .input(v.object({ state_id: v.string() }))
  .output(
    v.object({
      version: v.pipe(ConsensusVersionSchema, v.metadata({ examples: ['gloas'] })),
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: v.union([GloasPendingConsolidationsSchema, ElectraPendingConsolidationsSchema]),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1BeaconStatesStateIdPendingDeposits = os
  .route({
    method: 'GET',
    path: '/eth/v1/beacon/states/{state_id}/pending_deposits',
    tags: ['Beacon'],
    summary: 'Get State Pending Deposits',
    description:
      "Returns pending deposits for state with given 'stateId'. Should return 400 if the state retrieved is prior to Electra.\n",
    successDescription: 'Success',
  })
  .input(v.object({ state_id: v.string() }))
  .output(
    v.object({
      version: v.pipe(ConsensusVersionSchema, v.metadata({ examples: ['gloas'] })),
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: v.union([GloasPendingDepositsSchema, ElectraPendingDepositsSchema]),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1BeaconStatesStateIdPendingPartialWithdrawals = os
  .route({
    method: 'GET',
    path: '/eth/v1/beacon/states/{state_id}/pending_partial_withdrawals',
    tags: ['Beacon'],
    summary: 'Get State Pending Partial Withdrawals',
    description:
      "Returns pending partial withdrawals for state with given 'stateId'. Should return 400 if the state retrieved is prior to Electra.\n",
    successDescription: 'Success',
  })
  .input(v.object({ state_id: v.string() }))
  .output(
    v.object({
      version: v.pipe(ConsensusVersionSchema, v.metadata({ examples: ['gloas'] })),
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: v.union([GloasPendingPartialWithdrawalsSchema, ElectraPendingPartialWithdrawalsSchema]),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1BeaconStatesStateIdProposerLookahead = os
  .route({
    method: 'GET',
    path: '/eth/v1/beacon/states/{state_id}/proposer_lookahead',
    tags: ['Beacon'],
    summary: 'Get State Proposer Lookahead',
    description:
      'Returns [proposer lookahead](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/fulu/beacon-chain.md#new-proposerlookahead) for the state with the given `state_id`.\nShould return 400 if the state retrieved is prior to Fulu.\n',
    successDescription: 'Success',
  })
  .input(v.object({ state_id: v.string() }))
  .output(
    v.object({
      version: v.pipe(ConsensusVersionSchema, v.metadata({ examples: ['gloas'] })),
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: v.pipe(v.array(Uint64Schema), v.length(64)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1BeaconStatesStateIdBuilderPendingWithdrawals = os
  .route({
    method: 'GET',
    path: '/eth/v1/beacon/states/{state_id}/builder_pending_withdrawals',
    tags: ['Beacon'],
    summary: 'Get State Builder Pending Withdrawals',
    description:
      "Returns pending builder withdrawals for state with given 'stateId'. Should return 400 if the state retrieved is prior to Gloas.\n",
    successDescription: 'Success',
  })
  .input(v.object({ state_id: v.string() }))
  .output(
    v.object({
      version: v.pipe(ConsensusVersionSchema, v.metadata({ examples: ['gloas'] })),
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: GloasBuilderPendingWithdrawalsSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1BeaconStatesStateIdBuilderPendingPayments = os
  .route({
    method: 'GET',
    path: '/eth/v1/beacon/states/{state_id}/builder_pending_payments',
    tags: ['Beacon'],
    summary: 'Get State Builder Pending Payments',
    description:
      "Returns pending builder payments for state with given 'stateId'. Should return 400 if the state retrieved is prior to Gloas.\n",
    successDescription: 'Success',
  })
  .input(v.object({ state_id: v.string() }))
  .output(
    v.object({
      version: v.pipe(ConsensusVersionSchema, v.metadata({ examples: ['gloas'] })),
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: GloasBuilderPendingPaymentsSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1BeaconHeaders = os
  .route({
    method: 'GET',
    path: '/eth/v1/beacon/headers',
    tags: ['Beacon'],
    summary: 'Get block headers',
    description:
      'Retrieves block headers matching given query. By default it will fetch current head slot blocks.',
    successDescription: 'Success',
  })
  .input(v.object({ slot: v.optional(Uint64Schema), parent_root: v.optional(RootSchema) }))
  .output(
    v.object({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: v.array(
        v.object({
          root: RootSchema,
          canonical: v.boolean(),
          header: Phase0SignedBeaconBlockHeaderSchema,
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1BeaconHeadersBlockId = os
  .route({
    method: 'GET',
    path: '/eth/v1/beacon/headers/{block_id}',
    tags: ['Beacon'],
    summary: 'Get block header',
    description: 'Retrieves block header for given block id.',
    successDescription: 'Success',
  })
  .input(v.object({ block_id: v.string() }))
  .output(
    v.object({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: v.object({
        root: RootSchema,
        canonical: v.boolean(),
        header: Phase0SignedBeaconBlockHeaderSchema,
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEthV2BeaconBlindedBlocks = os
  .route({
    method: 'POST',
    path: '/eth/v2/beacon/blinded_blocks',
    tags: ['Beacon', 'ValidatorRequiredApi'],
    summary: 'Publish a signed block.',
    description:
      'Instructs the beacon node to use the components of the `SignedBlindedBeaconBlock` to construct and publish a \n`SignedBeaconBlock` by swapping out the `transactions_root` for the corresponding full list of `transactions`.\nThe beacon node should broadcast a newly constructed `SignedBeaconBlock` to the beacon network,\nto be included in the beacon chain. The beacon node is not required to validate the signed\n`BeaconBlock`, and a successful response (20X) only indicates that the broadcast has been\nsuccessful. The beacon node is expected to integrate the new block into its state, and\ntherefore validate the block internally, however blocks which fail the validation are still\nbroadcast but a different status code is returned (202). Before Bellatrix, this endpoint will accept \na `SignedBeaconBlock`. The broadcast behaviour may be adjusted via the `broadcast_validation`\nquery parameter.\n\nThis endpoint only supports forks through Fulu. Gloas blocks do not have a blinded form and\nMUST be published through `POST /eth/v2/beacon/blocks`.\n',
    deprecated: true,
    successDescription:
      "The block was validated successfully and has been broadcast. It has also been integrated into the beacon node's database.",
  })
  .input(v.object({ broadcast_validation: v.optional(BroadcastValidationSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEthV2BeaconBlocks = os
  .route({
    method: 'POST',
    path: '/eth/v2/beacon/blocks',
    tags: ['Beacon', 'ValidatorRequiredApi'],
    summary: 'Publish a signed block.',
    description:
      'Instructs the beacon node to broadcast a newly signed beacon block to the beacon network,\nto be included in the beacon chain. A success response (20x) indicates that the block\npassed gossip validation and was successfully broadcast onto the network.\nThe beacon node is also expected to integrate the block into the state, but may broadcast it\nbefore doing so, so as to aid timely delivery of the block. Should the block fail full\nvalidation, a separate success response code (202) is used to indicate that the block was\nsuccessfully broadcast but failed integration. For Deneb/Electra/Fulu, this additionally instructs\nthe beacon node to broadcast all given blobs. For Gloas and later, blobs are broadcast as part\nof the `ExecutionPayloadEnvelope` and are not submitted with the block. The broadcast behaviour\nmay be adjusted via the `broadcast_validation` query parameter.\n',
    successDescription:
      "The block was validated successfully and has been broadcast. It has also been integrated into the beacon node's database.",
  })
  .input(v.object({ broadcast_validation: v.optional(BroadcastValidationSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEthV1BeaconExecutionPayloadBids = os
  .route({
    method: 'POST',
    path: '/eth/v1/beacon/execution_payload_bids',
    tags: ['Beacon'],
    summary: 'Publish signed execution payload bid',
    description:
      'Instructs the beacon node to broadcast a signed execution payload bid to the network,\nto be gossiped for potential inclusion in block building. The beacon node SHOULD run gossip\nvalidation on the bid before broadcasting it, but MAY skip validation for bids submitted by a\nlocally configured builder to reduce publishing latency. A success response (20x) indicates\nthat the bid was successfully broadcast onto the network.\n',
    successDescription: 'The bid has been broadcast.',
  })
  .input(GloasSignedExecutionPayloadBidSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEthV1BeaconExecutionPayloadEnvelopes = os
  .route({
    method: 'POST',
    path: '/eth/v1/beacon/execution_payload_envelopes',
    tags: ['Beacon', 'ValidatorRequiredApi'],
    summary: 'Publish signed execution payload envelope',
    description:
      'Instructs the beacon node to broadcast a signed execution payload envelope to the network,\nto be gossiped for payload validation. A success response (20x) indicates\nthat the envelope passed gossip validation and was successfully broadcast onto the network.\nThe beacon node is also expected to integrate the envelope into the state, but may broadcast it\nbefore doing so, so as to aid timely delivery of the envelope. Should the envelope fail full\nvalidation, a separate success response code (202) is used to indicate that the envelope was\nsuccessfully broadcast but failed integration. The broadcast behaviour may be adjusted via\nthe `broadcast_validation` query parameter.\n\nThe request body can be either form, distinguished by the `Eth-Blob-Data-Included`\nheader:\n- A `SignedExecutionPayloadEnvelopeContents` object (header `true`) containing the signed\n  envelope along with blobs and KZG proofs. This is used in stateless operation (multi-BN\n  setups, distributed validators, failover) where the receiving beacon node does not have\n  the blobs cached.\n- A `SignedExecutionPayloadEnvelope` object (header `false`) containing only the signed\n  envelope. This is used in stateful operation where the beacon node has the blobs and\n  KZG proofs cached from block production and attaches them before broadcasting.\n',
    successDescription:
      "The envelope was validated successfully and has been broadcast. It has also been integrated into the beacon node's database.",
  })
  .input(v.object({ broadcast_validation: v.optional(BroadcastValidationSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1BeaconExecutionPayloadEnvelopesBlockId = os
  .route({
    method: 'GET',
    path: '/eth/v1/beacon/execution_payload_envelopes/{block_id}',
    tags: ['Beacon'],
    summary: 'Get signed execution payload envelope',
    description:
      'Retrieves signed execution payload envelope for a given block id.\nDepending on `Accept` header it can be returned either as json or as bytes serialized by SSZ.\n',
    successDescription: 'Successful response',
  })
  .input(v.object({ block_id: v.string() }))
  .output(
    v.object({
      version: v.pipe(v.literal('gloas'), v.metadata({ examples: ['gloas'] })),
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: GloasSignedExecutionPayloadEnvelopeSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1BeaconProposerPreferences = os
  .route({
    method: 'GET',
    path: '/eth/v1/beacon/proposer_preferences',
    tags: ['Beacon'],
    summary: 'Get signed proposer preferences',
    description:
      'Retrieves signed proposer preferences known by the node for upcoming proposal slots.\n\nSigned proposer preferences are only broadcast once per proposal slot and dependent root.\nThis allows builders to retrieve the ones that were broadcast before they subscribed to the\n`proposer_preferences` event.\n',
    successDescription: 'Successful response',
  })
  .input(v.object({ slot: v.optional(Uint64Schema), dependent_root: v.optional(RootSchema) }))
  .output(
    v.object({
      version: v.pipe(v.literal('gloas'), v.metadata({ examples: ['gloas'] })),
      data: v.array(GloasSignedProposerPreferencesSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV2BeaconBlocksBlockId = os
  .route({
    method: 'GET',
    path: '/eth/v2/beacon/blocks/{block_id}',
    tags: ['Beacon'],
    summary: 'Get block',
    description:
      'Retrieves block details for given block id.\nDepending on `Accept` header it can be returned either as json or as bytes serialized by SSZ\n',
    successDescription: 'Successful response',
  })
  .input(v.object({ block_id: v.string() }))
  .output(
    v.object({
      version: v.pipe(
        v.picklist([
          'phase0',
          'altair',
          'bellatrix',
          'capella',
          'deneb',
          'electra',
          'fulu',
          'gloas',
        ]),
        v.metadata({ examples: ['gloas'] }),
      ),
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: v.union([
        GloasSignedBeaconBlockSchema,
        ElectraSignedBeaconBlockSchema,
        DenebSignedBeaconBlockSchema,
        CapellaSignedBeaconBlockSchema,
        BellatrixSignedBeaconBlockSchema,
        AltairSignedBeaconBlockSchema,
        Phase0SignedBeaconBlockSchema,
      ]),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1BeaconBlocksBlockIdRoot = os
  .route({
    method: 'GET',
    path: '/eth/v1/beacon/blocks/{block_id}/root',
    tags: ['Beacon'],
    summary: 'Get block root',
    description: 'Retrieves hashTreeRoot of BeaconBlock/BeaconBlockHeader',
    successDescription: 'Success',
  })
  .input(v.object({ block_id: v.string() }))
  .output(
    v.object({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: v.object({
        root: v.pipe(
          RootSchema,
          v.description('HashTreeRoot of BeaconBlock/BeaconBlockHeader object'),
        ),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV2BeaconBlocksBlockIdAttestations = os
  .route({
    method: 'GET',
    path: '/eth/v2/beacon/blocks/{block_id}/attestations',
    tags: ['Beacon'],
    summary: 'Get block attestations',
    description: 'Retrieves attestation included in requested block.',
    successDescription: 'Success',
  })
  .input(v.object({ block_id: v.string() }))
  .output(
    v.object({
      version: v.pipe(
        v.picklist([
          'phase0',
          'altair',
          'bellatrix',
          'capella',
          'deneb',
          'electra',
          'fulu',
          'gloas',
        ]),
        v.metadata({ examples: ['gloas'] }),
      ),
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: v.union([
        v.array(GloasAttestationSchema),
        v.array(ElectraAttestationSchema),
        v.array(Phase0AttestationSchema),
      ]),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1BeaconBlobsBlockId = os
  .route({
    method: 'GET',
    path: '/eth/v1/beacon/blobs/{block_id}',
    tags: ['Beacon'],
    summary: 'Get blobs',
    description:
      'Retrieves blobs for a given block id.\nDepending on `Accept` header it can be returned either as json or as bytes serialized by SSZ.\n\nIf the `versioned_hashes` parameter is specified, only the blobs for the specified versioned hashes will be returned.\nThe response contains one blob for each requested versioned hash that matches a KZG commitment in the block, also\nwhen the block contains that commitment at more than one index. Blobs are returned as an ordered list matching the\norder of the first occurrence of their corresponding KZG commitments in the block.\n\nAfter the Fulu fork, only supernodes (which custody all data columns) are required to return blobs. Clients may implement\nblob reconstruction logic for non-super nodes.\n',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      block_id: v.string(),
      versioned_hashes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(VersionedHashSchema),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .output(
    v.object({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: BlobsSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1DebugBeaconDataColumnSidecarsBlockId = os
  .route({
    method: 'GET',
    path: '/eth/v1/debug/beacon/data_column_sidecars/{block_id}',
    tags: ['Debug'],
    summary: 'Get data column sidecars',
    description:
      'Retrieves data column sidecars for a given block id.\nDepending on `Accept` header it can be returned either as json or as bytes serialized by SSZ.\n\nIf the `indices` parameter is specified, only the data column sidecars with the specified indices will be returned. There are no guarantees\nfor the returned data column sidecars in terms of ordering.\n',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      block_id: v.string(),
      indices: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(Uint64Schema),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .output(
    v.object({
      version: v.pipe(v.picklist(['fulu', 'gloas']), v.metadata({ examples: ['gloas'] })),
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: v.union([GloasDataColumnSidecarsSchema, FuluDataColumnSidecarsSchema]),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEthV1BeaconRewardsSyncCommitteeBlockId = os
  .route({
    method: 'POST',
    path: '/eth/v1/beacon/rewards/sync_committee/{block_id}',
    tags: ['Beacon', 'Rewards'],
    summary: 'Get sync committee rewards',
    description:
      'Retrieves rewards info for sync committee members specified by array of public keys or validator index. If no array is provided, return reward info for every committee member.',
    successDescription: 'Success',
  })
  .input(v.object({ block_id: v.string() }))
  .output(
    v.object({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: SyncCommitteeRewardsSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1BeaconRewardsBlocksBlockId = os
  .route({
    method: 'GET',
    path: '/eth/v1/beacon/rewards/blocks/{block_id}',
    tags: ['Beacon', 'Rewards'],
    summary: 'Get block rewards',
    description:
      'Retrieve block reward info for a single block. The rewards value is the sum\nof values of the proposer rewards from attestations, sync committees and\nslashings included in the proposal.\n',
    successDescription: 'Success',
  })
  .input(v.object({ block_id: v.string() }))
  .output(
    v.object({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: BlockRewardsSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEthV1BeaconRewardsAttestationsEpoch = os
  .route({
    method: 'POST',
    path: '/eth/v1/beacon/rewards/attestations/{epoch}',
    tags: ['Beacon', 'Rewards'],
    summary: 'Get attestations rewards',
    description:
      'Retrieve attestation reward info for validators specified by array of public keys or validator index. If no array is provided, return reward info for every validator.',
    successDescription: 'Success',
  })
  .input(v.object({ epoch: Uint64Schema }))
  .output(
    v.object({
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: AttestationsRewardsSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1BeaconBlindedBlocksBlockId = os
  .route({
    method: 'GET',
    path: '/eth/v1/beacon/blinded_blocks/{block_id}',
    tags: ['Beacon'],
    summary: 'Get blinded block',
    description:
      'Retrieves blinded block for given block ID.\nDepending on `Accept` header it can be returned either as JSON or as bytes serialized by SSZ.\n\nThis endpoint only supports forks through Fulu. Gloas blocks do not have a blinded form.\nUse `GET /eth/v2/beacon/blocks/{block_id}` instead.\n',
    deprecated: true,
    successDescription: 'Successful response',
  })
  .input(v.object({ block_id: v.string() }))
  .output(
    v.object({
      version: v.pipe(
        v.picklist(['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu']),
        v.metadata({ examples: ['fulu'] }),
      ),
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: v.union([
        ElectraSignedBlindedBeaconBlockSchema,
        DenebSignedBlindedBeaconBlockSchema,
        CapellaSignedBlindedBeaconBlockSchema,
        BellatrixSignedBlindedBeaconBlockSchema,
        AltairSignedBeaconBlockSchema,
        Phase0SignedBeaconBlockSchema,
      ]),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1BeaconLightClientBootstrapBlockRoot = os
  .route({
    method: 'GET',
    path: '/eth/v1/beacon/light_client/bootstrap/{block_root}',
    tags: ['Beacon'],
    summary: 'Get `LightClientBootstrap` structure for a requested block root',
    description:
      "Requests the [`LightClientBootstrap`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/sync-protocol.md#lightclientbootstrap) structure corresponding to a given post-Altair beacon block root.\nDepending on the `Accept` header it can be returned either as JSON or SSZ-serialized bytes.\n\nServers SHOULD provide results as defined in [`create_light_client_bootstrap`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/full-node.md#create_light_client_bootstrap). To fulfill a request, the requested block's post state needs to be known.\n",
    successDescription: 'Success',
  })
  .input(v.object({ block_root: RootSchema }))
  .output(
    v.object({
      version: ConsensusVersionSchema,
      data: v.union([
        GloasLightClientBootstrapSchema,
        ElectraLightClientBootstrapSchema,
        DenebLightClientBootstrapSchema,
        CapellaLightClientBootstrapSchema,
        AltairLightClientBootstrapSchema,
      ]),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1BeaconLightClientUpdates = os
  .route({
    method: 'GET',
    path: '/eth/v1/beacon/light_client/updates',
    tags: ['Beacon'],
    summary: 'Get `LightClientUpdate` instances in a requested sync committee period range',
    description:
      'Requests the [`LightClientUpdate`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/sync-protocol.md#lightclientupdate) instances in the sync committee period range `[start_period, start_period + count)`, leading up to the current head sync committee period as selected by fork choice.\nDepending on the `Accept` header they can be returned either as JSON or SSZ-serialized bytes.\n\nServers SHOULD provide results as defined in [`create_light_client_update`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/full-node.md#create_light_client_update). They MUST respond with at least the earliest known result within the requested range, and MUST send results in consecutive order (by period). The response MUST NOT contain more than [`min(MAX_REQUEST_LIGHT_CLIENT_UPDATES, count)`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/p2p-interface.md#configuration) results.\n',
    successDescription: 'Success',
  })
  .input(v.object({ start_period: Uint64Schema, count: Uint64Schema }))
  .output(
    v.array(
      v.object({
        version: ConsensusVersionSchema,
        data: v.union([
          GloasLightClientUpdateSchema,
          ElectraLightClientUpdateSchema,
          DenebLightClientUpdateSchema,
          CapellaLightClientUpdateSchema,
          AltairLightClientUpdateSchema,
        ]),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1BeaconLightClientFinalityUpdate = os
  .route({
    method: 'GET',
    path: '/eth/v1/beacon/light_client/finality_update',
    tags: ['Beacon'],
    summary: 'Get the latest known `LightClientFinalityUpdate`',
    description:
      'Requests the latest [`LightClientFinalityUpdate`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/sync-protocol.md#lightclientfinalityupdate) known by the server.\nDepending on the `Accept` header it can be returned either as JSON or SSZ-serialized bytes.\n\nServers SHOULD provide results as defined in [`create_light_client_finality_update`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/full-node.md#create_light_client_finality_update).\n',
    successDescription: 'Success',
  })
  .output(
    v.object({
      version: ConsensusVersionSchema,
      data: v.union([
        GloasLightClientFinalityUpdateSchema,
        ElectraLightClientFinalityUpdateSchema,
        DenebLightClientFinalityUpdateSchema,
        CapellaLightClientFinalityUpdateSchema,
        AltairLightClientFinalityUpdateSchema,
      ]),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1BeaconLightClientOptimisticUpdate = os
  .route({
    method: 'GET',
    path: '/eth/v1/beacon/light_client/optimistic_update',
    tags: ['Beacon'],
    summary: 'Get the latest known `LightClientOptimisticUpdate`',
    description:
      'Requests the latest [`LightClientOptimisticUpdate`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/sync-protocol.md#lightclientoptimisticupdate) known by the server.\nDepending on the `Accept` header it can be returned either as JSON or SSZ-serialized bytes.\n\nServers SHOULD provide results as defined in [`create_light_client_optimistic_update`](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/light-client/full-node.md#create_light_client_optimistic_update).\n',
    successDescription: 'Success',
  })
  .output(
    v.object({
      version: ConsensusVersionSchema,
      data: v.union([
        GloasLightClientOptimisticUpdateSchema,
        ElectraLightClientOptimisticUpdateSchema,
        DenebLightClientOptimisticUpdateSchema,
        CapellaLightClientOptimisticUpdateSchema,
        AltairLightClientOptimisticUpdateSchema,
      ]),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV2BeaconPoolAttestations = os
  .route({
    method: 'GET',
    path: '/eth/v2/beacon/pool/attestations',
    tags: ['Beacon'],
    summary: 'Get attestations from operations pool',
    description:
      'Retrieves attestations known by the node but not necessarily incorporated into any block',
    successDescription: 'Successful response',
  })
  .input(v.object({ slot: v.optional(Uint64Schema), committee_index: v.optional(Uint64Schema) }))
  .output(
    v.object({
      version: v.pipe(
        v.picklist([
          'phase0',
          'altair',
          'bellatrix',
          'capella',
          'deneb',
          'electra',
          'fulu',
          'gloas',
        ]),
        v.metadata({ examples: ['gloas'] }),
      ),
      data: v.union([
        v.array(GloasAttestationSchema),
        v.array(ElectraAttestationSchema),
        v.array(Phase0AttestationSchema),
      ]),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEthV2BeaconPoolAttestations = os
  .route({
    method: 'POST',
    path: '/eth/v2/beacon/pool/attestations',
    tags: ['Beacon', 'ValidatorRequiredApi'],
    summary: 'Submit Attestation objects to node',
    description:
      'Submits attestations to the node. Each attestation in the request body is processed individually.\n\nIf an attestation is validated successfully, the node MUST publish that attestation on the appropriate subnet.\n\nIf one or more attestations fail validation, the node MUST return a 400 error with details of which attestations have failed, and why.\n\nPrior to the Electra hard fork, this endpoint MUST be sent Attestation objects only.  At and after the Electra hard fork, this endpoint MUST be sent SingleAttestation objects only.\n',
    successDescription: 'Attestations are stored in pool and broadcast on the appropriate subnet',
  })
  .input(v.union([v.array(ElectraSingleAttestationSchema), v.array(Phase0AttestationSchema)]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1BeaconPoolPayloadAttestations = os
  .route({
    method: 'GET',
    path: '/eth/v1/beacon/pool/payload_attestations',
    tags: ['Beacon'],
    summary: 'Get payload attestations from operations pool',
    description:
      'Retrieves payload attestations known by the node but not necessarily incorporated into any block',
    successDescription: 'Successful response',
  })
  .input(v.object({ slot: v.optional(Uint64Schema) }))
  .output(
    v.object({
      version: v.pipe(v.literal('gloas'), v.metadata({ examples: ['gloas'] })),
      data: v.array(GloasPayloadAttestationSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEthV1BeaconPoolPayloadAttestations = os
  .route({
    method: 'POST',
    path: '/eth/v1/beacon/pool/payload_attestations',
    tags: ['Beacon', 'ValidatorRequiredApi'],
    summary: 'Submit payload attestation messages',
    description:
      'Submits payload attestation messages to the beacon node.\n\nThe beacon node will validate each payload attestation message according to the gossip validation rules\nand, if valid, store it in the pool and broadcast it globally to the network.\n\nA success response indicates that the payload attestation message passed validation and was\nsuccessfully stored and broadcast.\n\nIf one or more payload attestation messages fail validation, the node MUST return a 400 error with details of which messages have failed, and why.\n',
    successDescription:
      'Payload attestation messages are stored in pool and broadcasted to the network',
  })
  .input(v.array(GloasPayloadAttestationMessageSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV2BeaconPoolAttesterSlashings = os
  .route({
    method: 'GET',
    path: '/eth/v2/beacon/pool/attester_slashings',
    tags: ['Beacon'],
    summary: 'Get attester slashings from operations pool',
    description:
      'Retrieves attester slashings known by the node but not necessarily incorporated into any block',
    successDescription: 'Successful response',
  })
  .output(
    v.object({
      version: v.pipe(
        v.picklist([
          'phase0',
          'altair',
          'bellatrix',
          'capella',
          'deneb',
          'electra',
          'fulu',
          'gloas',
        ]),
        v.metadata({ examples: ['gloas'] }),
      ),
      data: v.union([
        v.array(GloasAttesterSlashingSchema),
        v.array(ElectraAttesterSlashingSchema),
        v.array(Phase0AttesterSlashingSchema),
      ]),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEthV2BeaconPoolAttesterSlashings = os
  .route({
    method: 'POST',
    path: '/eth/v2/beacon/pool/attester_slashings',
    tags: ['Beacon'],
    summary: "Submit AttesterSlashing object to node's pool",
    description:
      "Submits AttesterSlashing object to node's pool. Upon successful validation the node MUST broadcast it to network.",
    successDescription: 'Success',
  })
  .input(
    v.union([
      GloasAttesterSlashingSchema,
      ElectraAttesterSlashingSchema,
      Phase0AttesterSlashingSchema,
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1BeaconPoolProposerSlashings = os
  .route({
    method: 'GET',
    path: '/eth/v1/beacon/pool/proposer_slashings',
    tags: ['Beacon'],
    summary: 'Get ProposerSlashings from operations pool',
    description:
      'Retrieves proposer slashings known by the node but not necessarily incorporated into any block',
    successDescription: 'Successful response',
  })
  .output(v.object({ data: v.array(Phase0ProposerSlashingSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEthV1BeaconPoolProposerSlashings = os
  .route({
    method: 'POST',
    path: '/eth/v1/beacon/pool/proposer_slashings',
    tags: ['Beacon'],
    summary: "Submit ProposerSlashing object to node's pool",
    description:
      "Submits ProposerSlashing object to node's pool and if passes validation  node MUST broadcast it to network.",
    successDescription: 'Success',
  })
  .input(Phase0ProposerSlashingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEthV1BeaconPoolSyncCommittees = os
  .route({
    method: 'POST',
    path: '/eth/v1/beacon/pool/sync_committees',
    tags: ['Beacon', 'ValidatorRequiredApi'],
    summary: 'Submit sync committee signatures to node',
    description:
      'Submits sync committee signature objects to the node.\n\nSync committee signatures are not present in phase0, but are required for Altair networks.\n\nIf a sync committee signature is validated successfully the node MUST publish that sync committee signature on all applicable subnets.\n\nIf one or more sync committee signatures fail validation the node MUST return a 400 error with details of which sync committee signatures have failed, and why.\n',
    successDescription:
      'Sync committee signatures are stored in pool and broadcast on appropriate subnet',
  })
  .input(v.array(AltairSyncCommitteeSignatureSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1BeaconPoolVoluntaryExits = os
  .route({
    method: 'GET',
    path: '/eth/v1/beacon/pool/voluntary_exits',
    tags: ['Beacon'],
    summary: 'Get SignedVoluntaryExit from operations pool',
    description:
      'Retrieves voluntary exits known by the node but not necessarily incorporated into any block',
    successDescription: 'Successful response',
  })
  .output(v.object({ data: v.array(Phase0SignedVoluntaryExitSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEthV1BeaconPoolVoluntaryExits = os
  .route({
    method: 'POST',
    path: '/eth/v1/beacon/pool/voluntary_exits',
    tags: ['Beacon'],
    summary: "Submit SignedVoluntaryExit object to node's pool",
    description:
      "Submits SignedVoluntaryExit object to node's pool and if passes validation node MUST broadcast it to network.",
    successDescription: 'Voluntary exit is stored in node and broadcasted to network',
  })
  .input(Phase0SignedVoluntaryExitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1BeaconPoolBlsToExecutionChanges = os
  .route({
    method: 'GET',
    path: '/eth/v1/beacon/pool/bls_to_execution_changes',
    tags: ['Beacon'],
    summary: 'Get SignedBLSToExecutionChange from operations pool',
    description:
      'Retrieves BLS to execution changes known by the node but not necessarily incorporated into any block',
    successDescription: 'Successful response',
  })
  .output(v.object({ data: v.array(CapellaSignedBLSToExecutionChangeSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEthV1BeaconPoolBlsToExecutionChanges = os
  .route({
    method: 'POST',
    path: '/eth/v1/beacon/pool/bls_to_execution_changes',
    tags: ['Beacon'],
    summary: "Submit SignedBLSToExecutionChange object to node's pool",
    description:
      "Submits a list of SignedBLSToExecutionChange objects to node's pool. Any that pass validation MUST be broadcast to the network.",
    successDescription:
      'BLS to execution changes were all stored to the pool and broadcast on the appropriate subnet.',
  })
  .input(v.array(CapellaSignedBLSToExecutionChangeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV2DebugBeaconStatesStateId = os
  .route({
    method: 'GET',
    path: '/eth/v2/debug/beacon/states/{state_id}',
    tags: ['Debug'],
    summary: 'Get full BeaconState object',
    description:
      'Returns full BeaconState object for given stateId.\nDepending on `Accept` header it can be returned either as json or as bytes serialized by SSZ\n',
    successDescription: 'Success',
  })
  .input(v.object({ state_id: v.string() }))
  .output(
    v.object({
      version: v.pipe(
        v.picklist([
          'phase0',
          'altair',
          'bellatrix',
          'capella',
          'deneb',
          'electra',
          'fulu',
          'gloas',
        ]),
        v.metadata({ examples: ['gloas'] }),
      ),
      execution_optimistic: ExecutionOptimisticSchema,
      finalized: FinalizedSchema,
      data: v.union([
        GloasBeaconStateSchema,
        FuluBeaconStateSchema,
        ElectraBeaconStateSchema,
        DenebBeaconStateSchema,
        CapellaBeaconStateSchema,
        BellatrixBeaconStateSchema,
        AltairBeaconStateSchema,
        Phase0BeaconStateSchema,
      ]),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV2DebugBeaconHeads = os
  .route({
    method: 'GET',
    path: '/eth/v2/debug/beacon/heads',
    tags: ['Debug'],
    summary: 'Get fork choice leaves',
    description:
      'Retrieves all possible chain heads (leaves of fork choice tree).\n\nFrom Gloas onwards, a leaf is a `(root, payload_status)` node, so a block can be returned twice,\nonce as its `empty` and once as its `full` node. `payload_status` is optional for compatibility\nwith existing implementations, but beacon nodes should include it. If present, it must be `full`\nfor pre-Gloas leaves.\n',
    successDescription: 'Success',
  })
  .output(
    v.object({
      data: v.array(
        v.object({
          root: RootSchema,
          slot: Uint64Schema,
          execution_optimistic: ExecutionOptimisticSchema,
          payload_status: v.optional(
            v.pipe(
              v.picklist(['empty', 'full']),
              v.description(
                '- `empty`: the node representing this block without its execution payload, even if the payload has been received.\n- `full`: the node representing this block with its execution payload.\n',
              ),
            ),
          ),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1DebugForkChoice = os
  .route({
    method: 'GET',
    path: '/eth/v1/debug/fork_choice',
    tags: ['Debug'],
    summary: 'Get fork choice array',
    description:
      'Retrieves all current fork choice context.\n\nUse `GET /eth/v2/debug/fork_choice` for Gloas and later forks.\n',
    deprecated: true,
    successDescription: 'Success',
  })
  .output(
    v.pipe(
      v.object({
        justified_checkpoint: CheckpointSchema,
        finalized_checkpoint: CheckpointSchema,
        fork_choice_nodes: v.pipe(
          v.pipe(v.array(NodeSchema), v.minLength(1)),
          v.description('Fork choice nodes'),
        ),
        extra_data: v.optional(ExtraDataSchema),
      }),
      v.description('Debugging context of fork choice'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV2DebugForkChoice = os
  .route({
    method: 'GET',
    path: '/eth/v2/debug/fork_choice',
    tags: ['Debug'],
    summary: 'Get fork choice array',
    description:
      'Retrieves all current fork choice context, with one node per `(block_root, payload_status)` pair.\nParent links follow the [fork choice tree](https://github.com/ethereum/consensus-specs/blob/v1.7.0-beta.3/specs/gloas/fork-choice.md#modified-get_node_children).\nEach pre-Gloas block has a single `full` node.\n\nPayload Timeliness Committee (PTC) counts are per committee position, including repeated validator\nindices, and are the same for all nodes of a block. They are zero for pre-Gloas blocks.\n',
    successDescription: 'Success',
  })
  .output(
    v.object({
      data: v.object({
        justified_checkpoint: CheckpointSchema,
        finalized_checkpoint: CheckpointSchema,
        fork_choice_nodes: v.pipe(v.array(NodeV2Schema), v.minLength(1)),
        extra_data: ExtraDataSchema,
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1NodeIdentity = os
  .route({
    method: 'GET',
    path: '/eth/v1/node/identity',
    tags: ['Node'],
    summary: 'Get node network identity',
    description: "Retrieves data about the node's network presence",
    successDescription: 'Request successful',
  })
  .output(v.object({ data: NetworkIdentitySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1NodePeers = os
  .route({
    method: 'GET',
    path: '/eth/v1/node/peers',
    tags: ['Node'],
    summary: 'Get node network peers',
    description:
      "Retrieves data about the node's network peers. By default this returns all peers. Multiple query params are combined using AND conditions",
    successDescription: 'Request successful',
  })
  .input(
    v.object({
      state: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(PeerConnectionStateSchema),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      direction: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(PeerConnectionDirectionSchema),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .output(
    v.object({
      data: v.array(PeerSchema),
      meta: v.object({
        count: v.pipe(
          v.number(),
          v.description('Total number of items'),
          v.metadata({ examples: [1] }),
        ),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1NodePeersPeerId = os
  .route({
    method: 'GET',
    path: '/eth/v1/node/peers/{peer_id}',
    tags: ['Node'],
    summary: 'Get peer',
    description: 'Retrieves data about the given peer',
    successDescription: 'Request successful',
  })
  .input(v.object({ peer_id: PeerIdSchema }))
  .output(v.object({ data: PeerSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1NodePeerCount = os
  .route({
    method: 'GET',
    path: '/eth/v1/node/peer_count',
    tags: ['Node'],
    summary: 'Get peer count',
    description: 'Retrieves number of known peers.',
    successDescription: 'Request successful',
  })
  .output(
    v.object({
      data: v.object({
        disconnected: v.pipe(Uint64Schema, v.metadata({ examples: ['12'] })),
        connecting: v.pipe(Uint64Schema, v.metadata({ examples: ['34'] })),
        connected: v.pipe(Uint64Schema, v.metadata({ examples: ['56'] })),
        disconnecting: v.pipe(Uint64Schema, v.metadata({ examples: ['5'] })),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1NodeVersion = os
  .route({
    method: 'GET',
    path: '/eth/v1/node/version',
    tags: ['Node'],
    summary: 'Get version string of the running beacon node.',
    description:
      'Requests that the beacon node identify information about its implementation in a format similar to a  [HTTP User-Agent](https://tools.ietf.org/html/rfc7231#section-5.5.3) field.',
    deprecated: true,
    successDescription: 'Request successful',
  })
  .output(v.object({ data: v.object({ version: VersionSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV2NodeVersion = os
  .route({
    method: 'GET',
    path: '/eth/v2/node/version',
    tags: ['Node'],
    summary: 'Get version information for the beacon node and execution client.',
    description:
      'Retrieves structured information about the version of the beacon node\nand its attached execution client in the same format as used on the\n[Engine API](https://github.com/ethereum/execution-apis/blob/dc4dbca37ef8697d782f431af19120beaf5517f5/src/engine/identification.md).\n\nVersion information about the execution client may not be available\nat all times and is therefore optional.\n\nIf the beacon node receives multiple values from `engine_getClientVersionV1`, the\nfirst value should be returned on this endpoint.\n',
    successDescription: 'Request successful',
  })
  .output(
    v.object({
      data: v.object({
        beacon_node: ClientVersionV1Schema,
        execution_client: v.optional(ClientVersionV1Schema),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1NodeSyncing = os
  .route({
    method: 'GET',
    path: '/eth/v1/node/syncing',
    tags: ['Node', 'ValidatorRequiredApi'],
    summary: 'Get node syncing status',
    description:
      "Requests the beacon node to describe if it's currently syncing or not, and if it is, what block it is up to.",
    successDescription: 'Request successful',
  })
  .output(
    v.object({
      data: v.object({
        head_slot: v.pipe(Uint64Schema, v.description('Head slot node is trying to reach')),
        sync_distance: v.pipe(
          Uint64Schema,
          v.description('How many slots node needs to process to reach head. 0 if synced.'),
        ),
        is_syncing: v.pipe(
          v.boolean(),
          v.description('Set to true if the node is syncing, false if the node is synced.'),
        ),
        is_optimistic: v.pipe(
          v.boolean(),
          v.description('Set to true if the node is optimistically tracking head.'),
        ),
        el_offline: v.pipe(
          v.boolean(),
          v.description('Set to true if the execution client is offline.'),
        ),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1NodeHealth = os
  .route({
    method: 'GET',
    path: '/eth/v1/node/health',
    tags: ['Node'],
    summary: 'Get health check',
    description: 'Returns node health status in http status codes. Useful for load balancers.',
    successDescription: 'Node is ready',
  })
  .input(
    v.object({
      syncing_status: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 100, maximum: 599 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(100),
          v.maxValue(599),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1ConfigForkSchedule = os
  .route({
    method: 'GET',
    path: '/eth/v1/config/fork_schedule',
    tags: ['Config'],
    summary: 'Get scheduled upcoming forks.',
    description: 'Retrieve all forks, past present and future, of which this node is aware.',
    successDescription: 'Success',
  })
  .output(v.object({ data: v.array(ForkSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1ConfigSpec = os
  .route({
    method: 'GET',
    path: '/eth/v1/config/spec',
    tags: ['Config', 'ValidatorRequiredApi'],
    summary: 'Get spec params.',
    description:
      'Retrieve specification configuration used on this node.  The configuration should include:\n  - Constants for all hard forks known by the beacon node, for example the [phase 0](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/phase0/beacon-chain.md#constants) and [altair](https://github.com/ethereum/consensus-specs/blob/v1.3.0/specs/altair/beacon-chain.md#constants) values\n  - Presets for all hard forks supplied to the beacon node, for example the [phase 0](https://github.com/ethereum/consensus-specs/blob/v1.3.0/presets/mainnet/phase0.yaml) and [altair](https://github.com/ethereum/consensus-specs/blob/v1.3.0/presets/mainnet/altair.yaml) values\n  - Configuration for the beacon node, for example the [mainnet](https://github.com/ethereum/consensus-specs/blob/v1.3.0/configs/mainnet.yaml) values\n\nValues are returned with following format:\n  - any value starting with 0x in the spec is returned as a hex string\n  - numeric values are returned as a quoted integer\n  - array values are returned as a JSON array\n',
    successDescription: 'Success',
  })
  .output(
    v.object({
      data: v.pipe(
        v.object({}),
        v.description(
          'Key value mapping of all constants, presets and configuration values for all known hard forks\nValues are returned with following format:\n  - any value starting with 0x in the spec is returned as a hex string\n  - numeric values are returned as a quoted integer\n',
        ),
        v.metadata({
          examples: [
            {
              DEPOSIT_CONTRACT_ADDRESS: '0x00000000219ab540356cBB839Cbe05303d7705Fa',
              DEPOSIT_NETWORK_ID: '1',
              DOMAIN_AGGREGATE_AND_PROOF: '0x06000000',
              INACTIVITY_PENALTY_QUOTIENT: '67108864',
              INACTIVITY_PENALTY_QUOTIENT_ALTAIR: '50331648',
              BLOB_SCHEDULE: [
                { EPOCH: '269568', MAX_BLOBS_PER_BLOCK: '6' },
                { EPOCH: '364032', MAX_BLOBS_PER_BLOCK: '9' },
              ],
            },
          ],
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1ConfigDepositContract = os
  .route({
    method: 'GET',
    path: '/eth/v1/config/deposit_contract',
    tags: ['Config'],
    summary: 'Get deposit contract address.',
    description: 'Retrieve Eth1 deposit contract address and chain ID.',
    successDescription: 'Success',
  })
  .output(
    v.object({
      data: v.object({
        chain_id: v.pipe(
          Uint64Schema,
          v.description('Id of Eth1 chain on which contract is deployed.'),
          v.metadata({ examples: ['1'] }),
        ),
        address: v.pipe(
          ExecutionAddressSchema,
          v.description('Hex encoded deposit contract address with 0x prefix'),
          v.metadata({ examples: ['0x00000000219ab540356cBB839Cbe05303d7705Fa'] }),
        ),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEthV1ValidatorDutiesAttesterEpoch = os
  .route({
    method: 'POST',
    path: '/eth/v1/validator/duties/attester/{epoch}',
    tags: ['ValidatorRequiredApi', 'Validator'],
    summary: 'Get attester duties',
    description:
      'Requests the beacon node to provide a set of attestation duties, which should be performed by validators, for a particular epoch.\nDuties should only need to be checked once per epoch, however a chain reorganization (of > MIN_SEED_LOOKAHEAD epochs) could occur, resulting in a change of duties. For full safety, you should monitor head_v2 events and confirm the dependent root in this response matches:\n- event.current_epoch_dependent_root when `compute_epoch_at_slot(event.slot) == epoch`\n- event.next_epoch_dependent_root when `compute_epoch_at_slot(event.slot) + 1 == epoch`\n\nThe dependent_root value is `get_block_root_at_slot(state, compute_start_slot_at_epoch(epoch - 1) - 1)` or the genesis block root in the case of underflow.',
    successDescription: 'Success response',
  })
  .input(v.object({ epoch: Uint64Schema }))
  .output(
    v.object({
      dependent_root: DependentRootSchema,
      execution_optimistic: ExecutionOptimisticSchema,
      data: v.array(AttesterDutySchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1ValidatorDutiesProposerEpoch = os
  .route({
    method: 'GET',
    path: '/eth/v1/validator/duties/proposer/{epoch}',
    tags: ['ValidatorRequiredApi', 'Validator'],
    summary: 'Get block proposers duties',
    description:
      'Request beacon node to provide all validators that are scheduled to propose a block in the given epoch.\nDuties should only need to be checked once per epoch, however a chain reorganization could occur that results in a change of duties. For full safety, you should monitor head events and confirm the dependent root in this response matches:\n- event.current_duty_dependent_root when `compute_epoch_at_slot(event.slot) == epoch`\n- event.block otherwise\n\nThe dependent_root value is `get_block_root_at_slot(state, compute_start_slot_at_epoch(epoch) - 1)` or the genesis block root in the case of underflow.',
    deprecated: true,
    successDescription: 'Success response',
  })
  .input(v.object({ epoch: Uint64Schema }))
  .output(
    v.object({
      dependent_root: DependentRootSchema,
      execution_optimistic: ExecutionOptimisticSchema,
      data: v.array(ProposerDutySchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV2ValidatorDutiesProposerEpoch = os
  .route({
    method: 'GET',
    path: '/eth/v2/validator/duties/proposer/{epoch}',
    tags: ['ValidatorRequiredApi', 'Validator'],
    summary: 'Get block proposers duties',
    description:
      'Request beacon node to provide all validators that are scheduled to propose a block in the given epoch.\nDuties should only need to be checked once per epoch, however a chain reorganization could occur that results in a change of duties. For full safety, you should monitor head_v2 events and confirm the dependent root in this response matches:\n- event.current_epoch_dependent_root when `compute_epoch_at_slot(event.slot) == epoch`\n- event.next_epoch_dependent_root when `compute_epoch_at_slot(event.slot) + 1 == epoch`\n\nThe dependent_root value is `get_block_root_at_slot(state, compute_start_slot_at_epoch(epoch - 1) - 1)` or the genesis block root in the case of underflow.',
    successDescription: 'Success response',
  })
  .input(v.object({ epoch: Uint64Schema }))
  .output(
    v.object({
      dependent_root: DependentRootSchema,
      execution_optimistic: ExecutionOptimisticSchema,
      data: v.array(ProposerDutySchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEthV1ValidatorDutiesSyncEpoch = os
  .route({
    method: 'POST',
    path: '/eth/v1/validator/duties/sync/{epoch}',
    tags: ['ValidatorRequiredApi', 'Validator'],
    summary: 'Get sync committee duties',
    description:
      'Requests the beacon node to provide a set of sync committee duties for a particular epoch.',
    successDescription: 'Success response',
  })
  .input(v.object({ epoch: Uint64Schema }))
  .output(
    v.object({
      execution_optimistic: ExecutionOptimisticSchema,
      data: v.array(AltairSyncDutySchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEthV1ValidatorDutiesPtcEpoch = os
  .route({
    method: 'POST',
    path: '/eth/v1/validator/duties/ptc/{epoch}',
    tags: ['Validator', 'ValidatorRequiredApi'],
    summary: 'Get PTC duties',
    description:
      'Requests the beacon node to provide a set of Payload Timeliness Committee (PTC) duties, which should be performed by validators, for a particular epoch.\nDuties should only need to be checked once per epoch, however a chain reorganization (of > MIN_SEED_LOOKAHEAD epochs) could occur, resulting in a change of duties. For full safety, you should monitor head_v2 events and confirm that, for `epoch > GLOAS_FORK_EPOCH`, the dependent root in this response matches:\n- event.current_epoch_dependent_root when `compute_epoch_at_slot(event.slot) == epoch`\n- event.next_epoch_dependent_root when `compute_epoch_at_slot(event.slot) + 1 == epoch`\n\nFor `epoch > GLOAS_FORK_EPOCH`, the dependent_root value is `get_block_root_at_slot(state, compute_start_slot_at_epoch(epoch - 1) - 1)` or the genesis block root in the case of underflow.\n\nThe PTC of `GLOAS_FORK_EPOCH` is computed at the fork from effective balances that are updated at the end of the previous epoch, so its duties can change until the last slot before the fork. For `epoch == GLOAS_FORK_EPOCH`, the dependent_root value is `get_block_root_at_slot(state, compute_start_slot_at_epoch(epoch) - 1)` or the genesis block root in the case of underflow, and matches event.next_epoch_dependent_root when `compute_epoch_at_slot(event.slot) == epoch`. Duties for this epoch are not available before the fork.',
    successDescription: 'Success response',
  })
  .input(v.object({ epoch: Uint64Schema }))
  .output(
    v.object({
      dependent_root: DependentRootSchema,
      execution_optimistic: ExecutionOptimisticSchema,
      data: v.array(PtcDutySchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV3ValidatorBlocksSlot = os
  .route({
    method: 'GET',
    path: '/eth/v3/validator/blocks/{slot}',
    tags: ['ValidatorRequiredApi', 'Validator'],
    summary: 'Produce a new block, without signature.',
    description:
      'Requests a beacon node to produce a valid block, which can then be signed by a validator. The\nreturned block may be blinded or unblinded, depending on the current state of the network as\ndecided by the execution and beacon nodes.\n\nThe beacon node must return an unblinded block if it obtains the execution payload from its\npaired execution node. It must only return a blinded block if it obtains the execution payload\nheader from an MEV relay.\n\nMetadata in the response indicates the type of block produced.\n\nThis endpoint only supports forks through Fulu. Use `POST /eth/v4/validator/blocks/{slot}`\nfor Gloas and later forks.\n',
    deprecated: true,
    successDescription: 'Success response',
  })
  .input(
    v.object({
      slot: Uint64Schema,
      randao_reveal: SignatureSchema,
      graffiti: v.optional(GraffitiSchema),
      skip_randao_verification: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ type: 'string', minLength: 0, maxLength: 0 }),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.codePoints(0),
        ),
      ),
      builder_boost_factor: v.optional(Uint64Schema),
    }),
  )
  .output(
    v.object({
      version: v.pipe(
        v.picklist(['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu']),
        v.metadata({ examples: ['fulu'] }),
      ),
      execution_payload_blinded: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      execution_payload_value: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
      consensus_block_value: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
      data: v.union([
        FuluBlockContentsSchema,
        ElectraBlockContentsSchema,
        ElectraBlindedBeaconBlockSchema,
        DenebBlockContentsSchema,
        DenebBlindedBeaconBlockSchema,
        CapellaBeaconBlockSchema,
        CapellaBlindedBeaconBlockSchema,
        BellatrixBeaconBlockSchema,
        BellatrixBlindedBeaconBlockSchema,
        AltairBeaconBlockSchema,
        Phase0BeaconBlockSchema,
      ]),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEthV4ValidatorBlocksSlot = os
  .route({
    method: 'POST',
    path: '/eth/v4/validator/blocks/{slot}',
    tags: ['Validator', 'ValidatorRequiredApi'],
    summary: 'Produce a new block, without signature.',
    description:
      "Requests a beacon node to produce a valid block, which the validator then signs.\n\nThe beacon node always builds a local payload and MAY consider a p2p bid, so a block is returned\neven when no builder bid is available. The validator client supplies a `BuilderConfig` in the\nrequest body: a list of `BuilderEntry` objects in its `builders` field, one per bid request,\nplus a top-level `min_bid` and `builder_boost_factor` that apply to p2p bids. Each entry\nrequests a bid from its `url`, and the entry applies to the bid that request returns; an empty\n`builder_pubkeys` list accepts any builder, and a bid MUST NOT be accepted unless signed by\none of a non-empty list.\n\nA bid's total payment counts its `execution_payment` at most at the `max_execution_payment`\nthat applies to it; payment above that cap adds nothing to the bid's chances, though the\nproposer still receives it if the builder honors the bid. A builder bid, over the builder API\nor p2p, is rejected if its total payment falls below the `min_bid` that applies to it. Every\nsurviving bid is then weighted by the `builder_boost_factor` that applies to it, and the\nhighest weighted value competes with the local build's value weighted by `100`. The local\nbuild wins a tie.\n\nThe response carries the full block contents only when the beacon node self-built the block and\n`include_payload` is `true`; in every other case, including any builder bid win, it carries\nonly the `BeaconBlock`.\n\nEvery block is published via `POST /eth/v2/beacon/blocks`. A self-built block carries\n`BUILDER_INDEX_SELF_BUILD` as its `builder_index`, and the validator client publishes its\nexecution payload envelope via `POST /eth/v1/beacon/execution_payload_envelopes`. When a\nbuilder bid won, the winning builder releases the envelope instead, and the validator client\nechoes `Eth-Builder-Url` if one was returned.\n\nThis endpoint is specific to the post-Gloas forks and is not backwards compatible with previous\nforks.\n",
    successDescription: 'Success response',
  })
  .input(
    v.object({
      slot: Uint64Schema,
      randao_reveal: SignatureSchema,
      graffiti: v.optional(GraffitiSchema),
      skip_randao_verification: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ type: 'string', minLength: 0, maxLength: 0 }),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.codePoints(0),
        ),
      ),
      include_payload: v.pipe(
        v.string(),
        v.metadata({ type: 'boolean' }),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      min_bid: v.intersect([
        Uint64Schema,
        v.pipe(
          v.any(),
          v.description(
            'Minimum total payment, in Gwei, accepted from a p2p bid. A bid whose `value` plus `execution_payment` is below this MUST be rejected.',
          ),
          v.metadata({ examples: ['10000000'] }),
        ),
      ]),
      builder_boost_factor: v.intersect([
        Uint64Schema,
        v.pipe(
          v.any(),
          v.description(
            "Percentage multiplier applied to a p2p bid, exactly as a `BuilderEntry`'s\n`builder_boost_factor` is applied to a bid from that entry: `0` prefers the local\npayload, `100` is profit maximization, and `2**64 - 1` prefers the bid, each unless\nan error or health check makes the preferred payload unviable.\n",
          ),
          v.metadata({ examples: ['100'] }),
        ),
      ]),
      builders: v.pipe(
        v.pipe(v.array(GloasBuilderEntrySchema), v.maxLength(64)),
        v.description(
          'The builders to request bids from, one `BuilderEntry` each. Empty means request none, so only p2p bids are considered.',
        ),
      ),
    }),
  )
  .output(
    v.object({
      version: v.pipe(v.literal('gloas'), v.metadata({ examples: ['gloas'] })),
      consensus_block_value: v.pipe(
        v.string(),
        v.description('Consensus rewards for this block in Wei'),
        v.metadata({ examples: ['12345'] }),
      ),
      execution_payload_value: v.pipe(
        v.string(),
        v.description(
          'Execution payload value in Wei. The value of the local execution payload when\nself-building, or the total value of the builder bid when committing to one.\n',
        ),
        v.metadata({ examples: ['12345'] }),
      ),
      execution_payload_included: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the execution payload envelope is included in the response.\nWhen `true`, the `data` field contains a `BlockContents` object with the\nbeacon block, execution payload envelope, KZG proofs, and blobs. When `false`,\nthe `data` field contains only a `BeaconBlock`.\n',
        ),
        v.metadata({ examples: [false] }),
      ),
      data: v.union([GloasBeaconBlockSchema, GloasBlockContentsSchema]),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1ValidatorAttestationData = os
  .route({
    method: 'GET',
    path: '/eth/v1/validator/attestation_data',
    tags: ['ValidatorRequiredApi', 'Validator'],
    summary: 'Produce an attestation data',
    description:
      'Requests that the beacon node produce an `AttestationData`.\n\nFor `slot`s in Electra and Fulu, this `AttestationData` must have an `index` of `0`.\n\nFor `slot`s in Gloas and later, the `index` in `AttestationData` is used to signal\npayload availability which is determined and set by the beacon node.\n\nA 503 error must be returned if the block identified by the response\n`beacon_block_root` is optimistic (i.e. the attestation attests to a block\nthat has not been fully verified by an execution engine).\n',
    successDescription: 'Success response',
  })
  .input(v.object({ slot: Uint64Schema, committee_index: v.optional(Uint64Schema) }))
  .output(v.object({ data: Phase0AttestationDataSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1ValidatorPayloadAttestationData = os
  .route({
    method: 'GET',
    path: '/eth/v1/validator/payload_attestation_data',
    tags: ['ValidatorRequiredApi', 'Validator'],
    summary: 'Produce payload attestation data',
    description:
      'Requests that the beacon node produce a `PayloadAttestationData`.\n\nThis endpoint is used by PTC validators to obtain the data structure they need to attest to\nregarding payload presence and blob data availability for a specific slot.\n\nA 503 error must be returned if the beacon node is currently syncing.\n',
    successDescription: 'Success response',
  })
  .input(v.object({ slot: Uint64Schema }))
  .output(
    v.object({
      version: v.pipe(v.literal('gloas'), v.metadata({ examples: ['gloas'] })),
      data: GloasPayloadAttestationDataSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV2ValidatorAggregateAttestation = os
  .route({
    method: 'GET',
    path: '/eth/v2/validator/aggregate_attestation',
    tags: ['ValidatorRequiredApi', 'Validator'],
    summary: 'Get aggregated attestation',
    description:
      'Aggregates all attestations matching given attestation data root, slot and committee index.\n\nA 503 error must be returned if the block identified by the response\n`beacon_block_root` is optimistic (i.e. the aggregated attestation attests\nto a block that has not been fully verified by an execution engine).\n\nA 404 error must be returned if no attestation is available for the requested\n`attestation_data_root`.\n',
    successDescription:
      'Returns aggregated `Attestation` object with same `AttestationData` root, slot and committee index.',
  })
  .input(
    v.object({
      attestation_data_root: RootSchema,
      slot: Uint64Schema,
      committee_index: Uint64Schema,
    }),
  )
  .output(
    v.object({
      version: v.pipe(
        v.picklist([
          'phase0',
          'altair',
          'bellatrix',
          'capella',
          'deneb',
          'electra',
          'fulu',
          'gloas',
        ]),
        v.metadata({ examples: ['gloas'] }),
      ),
      data: v.union([GloasAttestationSchema, ElectraAttestationSchema, Phase0AttestationSchema]),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEthV2ValidatorAggregateAndProofs = os
  .route({
    method: 'POST',
    path: '/eth/v2/validator/aggregate_and_proofs',
    tags: ['ValidatorRequiredApi', 'Validator'],
    summary: 'Publish multiple aggregate and proofs',
    description:
      'Verifies given aggregate and proofs and publishes them on appropriate gossipsub topic.',
    successDescription: 'Successful response',
  })
  .input(
    v.union([
      v.array(GloasSignedAggregateAndProofSchema),
      v.array(ElectraSignedAggregateAndProofSchema),
      v.array(Phase0SignedAggregateAndProofSchema),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEthV1ValidatorBeaconCommitteeSubscriptions = os
  .route({
    method: 'POST',
    path: '/eth/v1/validator/beacon_committee_subscriptions',
    tags: ['ValidatorRequiredApi', 'Validator'],
    summary: 'Signal beacon node to prepare for a committee subnet',
    description:
      "After beacon node receives this request,\nsearch using discv5 for peers related to this subnet\nand replace current peers with those ones if necessary\nIf validator `is_aggregator`, beacon node must:\n- announce subnet topic subscription on gossipsub\n- aggregate attestations received on that subnet\n\nBeacon nodes SHOULD use the set of validators that have submitted subscriptions via this\nendpoint to determine which validators are using the node for duties and to calculate the\nnode's required custody group count (CGC). Validator clients SHOULD submit one entry per\nattached active validator per attestation duty, including when multiple validators share\nthe same `(slot, committee_index)`, so the beacon node tracks every attached validator\nrather than only one per subnet.\n",
    successDescription:
      'Slot signature is valid and beacon node has prepared the attestation subnet.\n\nNote that we cannot be certain the Beacon node will find peers for that subnet for various reasons.\n',
  })
  .input(
    v.array(
      v.object({
        validator_index: Uint64Schema,
        committee_index: Uint64Schema,
        committees_at_slot: v.pipe(
          Uint64Schema,
          v.description('Number of committees at the returned slot'),
        ),
        slot: v.pipe(
          Uint64Schema,
          v.description('Should be slot at which validator is assigned to attest'),
        ),
        is_aggregator: v.pipe(
          v.boolean(),
          v.description(
            'Signals to BN that a validator on the VC has been chosen for aggregator role.',
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEthV1ValidatorSyncCommitteeSubscriptions = os
  .route({
    method: 'POST',
    path: '/eth/v1/validator/sync_committee_subscriptions',
    tags: ['ValidatorRequiredApi', 'Validator'],
    summary: 'Subscribe to sync committee subnets',
    description:
      'Subscribe to a number of sync committee subnets\n\nSync committees are not present in phase0, but are required for Altair networks.\n\nSubscribing to sync committee subnets is an action performed by VC to enable network participation in Altair networks, and only required if the VC has an active validator in an active sync committee.\n',
    successDescription: 'Successful response',
  })
  .input(v.array(AltairSyncCommitteeSubscriptionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEthV1ValidatorBeaconCommitteeSelections = os
  .route({
    method: 'POST',
    path: '/eth/v1/validator/beacon_committee_selections',
    tags: ['Validator'],
    summary: 'Determine if a distributed validator has been selected to aggregate attestations',
    description:
      'This endpoint should be used by a validator client running as part of a distributed validator cluster, and is \nimplemented by a distributed validator middleware client. This endpoint is used to exchange partial \nselection proofs for combined/aggregated selection proofs to allow a validator client \nto correctly determine if any of its validators has been selected to perform an attestation aggregation duty in a slot. \nValidator clients running in a distributed validator cluster must query this endpoint at the start of an epoch either for all slots of \nthe current epoch or for all slots of the current and all slots of the next epoch in two separate requests. In both cases it should be for \nall validators that have attester duties in the respective epoch. Consensus clients need not support this endpoint and may return a 501.\n',
    successDescription: 'Returns the threshold aggregated beacon committee selection proofs.\n',
  })
  .input(v.array(BeaconCommitteeSelectionSchema))
  .output(v.object({ data: v.array(BeaconCommitteeSelectionSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1ValidatorSyncCommitteeContribution = os
  .route({
    method: 'GET',
    path: '/eth/v1/validator/sync_committee_contribution',
    tags: ['ValidatorRequiredApi', 'Validator'],
    summary: 'Produce a sync committee contribution',
    description:
      'Requests that the beacon node produce a sync committee contribution.\n\nA 503 error must be returned if the block identified by the response\n`beacon_block_root` is optimistic (i.e. the sync committee contribution\nrefers to a block that has not been fully verified by an execution engine).\n\nA 404 error must be returned if no sync committee contribution is available\nfor the requested `beacon_block_root`.\n',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      slot: Uint64Schema,
      subcommittee_index: Uint64Schema,
      beacon_block_root: RootSchema,
    }),
  )
  .output(v.object({ data: AltairSyncCommitteeContributionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEthV1ValidatorSyncCommitteeSelections = os
  .route({
    method: 'POST',
    path: '/eth/v1/validator/sync_committee_selections',
    tags: ['Validator'],
    summary:
      'Determine if a distributed validator has been selected to make a sync committee contribution',
    description:
      'Submit sync committee selections to a DVT middleware client. It returns the threshold aggregated sync \ncommittee selection. This endpoint should be used by a validator client running as part of a distributed \nvalidator cluster, and is implemented by a distributed validator middleware client. This endpoint is \nused to exchange partial selection proofs (slot signatures) for combined/aggregated selection proofs to \nallow a validator client to correctly determine if any of its validators has been selected to perform a \nsync committee contribution (sync aggregation) duty in a slot. Validator clients running in a distributed validator cluster must query this endpoint\nat the start of each slot for all validators that are included in the current sync committee. The request\nmust only contain selections for the current slot. Consensus clients need not support this endpoint and\nmay return a 501.\n',
    successDescription:
      'Returns the threshold aggregated sync committee selection proofs. The response contains one aggregated\nselection for each selection in the request, in the same order.\n',
  })
  .input(v.array(SyncCommitteeSelectionSchema))
  .output(v.object({ data: v.array(SyncCommitteeSelectionSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEthV1ValidatorContributionAndProofs = os
  .route({
    method: 'POST',
    path: '/eth/v1/validator/contribution_and_proofs',
    tags: ['ValidatorRequiredApi', 'Validator'],
    summary: 'Publish multiple contribution and proofs',
    description: 'Publish multiple signed sync committee contribution and proofs',
    successDescription: 'Successful response',
  })
  .input(v.array(AltairSignedContributionAndProofSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEthV1ValidatorPrepareBeaconProposer = os
  .route({
    method: 'POST',
    path: '/eth/v1/validator/prepare_beacon_proposer',
    tags: ['ValidatorRequiredApi', 'Validator'],
    summary: 'Provide beacon node with proposals for the given validators.',
    description:
      'Deprecated from Gloas onwards in favor of\n`POST /eth/v1/validator/proposer_preferences`, which supersedes both fee recipient and\ngas limit preferences. Beacon node support for this endpoint pre-Gloas is REQUIRED;\npost-Gloas support is OPTIONAL and the endpoint MAY be removed.\n\nPrepares the beacon node for potential proposers by supplying information\nrequired when proposing blocks for the given validators.  The information\nsupplied for each validator index will persist through the epoch in which\nthe call is submitted and for a further two epochs after that, or until the\nbeacon node restarts.  It is expected that validator clients will send this\ninformation periodically, for example each epoch, to ensure beacon nodes have\ncorrect and timely fee recipient information.\n\nNote that there is no guarantee that the beacon node will use the supplied fee\nrecipient when creating a block proposal, so on receipt of a proposed block the\nvalidator should confirm that it finds the fee recipient within the block\nacceptable before signing it.\n\nAlso note that requests containing currently inactive or unknown validator\nindices will be accepted, as they may become active at a later epoch.\n',
    deprecated: true,
    successDescription: 'Preparation information has been received.\n',
  })
  .input(
    v.array(v.object({ validator_index: Uint64Schema, fee_recipient: ExecutionAddressSchema })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEthV1ValidatorRegisterValidator = os
  .route({
    method: 'POST',
    path: '/eth/v1/validator/register_validator',
    tags: ['Validator'],
    summary:
      'Provide beacon node with registrations for the given validators to the external builder network.',
    description:
      'Deprecated from Gloas onwards. Under Gloas, proposer fee recipient and gas limit preferences\nare expressed via `POST /eth/v1/validator/proposer_preferences` instead. Beacon node support\nfor this endpoint pre-Gloas is REQUIRED; post-Gloas support is OPTIONAL and the endpoint\nMAY be removed.\n\nPrepares the beacon node for engaging with external builders. The\ninformation must be sent by the beacon node to the builder network. It is\nexpected that the validator client will send this information periodically\nto ensure the beacon node has correct and timely registration information\nto provide to builders.\n\nNote that only registrations for active or pending validators must be sent to the builder network.\nRegistrations for unknown or exited validators must be filtered out and not sent to the builder network.\n',
    deprecated: true,
    successDescription: 'Registration information has been received.',
  })
  .input(v.array(SignedValidatorRegistrationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEthV1ValidatorProposerPreferences = os
  .route({
    method: 'POST',
    path: '/eth/v1/validator/proposer_preferences',
    tags: ['Validator', 'ValidatorRequiredApi'],
    summary: 'Submit signed proposer preferences',
    description:
      "Verifies given signed proposer preferences and publishes them on the `proposer_preferences`\ngossipsub topic.\n\nNotes:\n- Validator clients SHOULD begin submitting signed proposer preferences one epoch before the\n  Gloas fork activates, so the proposer preference caches kept by both beacon nodes and\n  builders are warm at the fork boundary, letting builders prepare valid bids for the first\n  Gloas slots.\n- Until the Gloas fork activates, beacon nodes MUST continue to honor fee recipient and gas\n  limit information supplied via `POST /eth/v1/validator/prepare_beacon_proposer` and\n  `POST /eth/v1/validator/register_validator`. From the Gloas fork onwards, signed proposer\n  preferences supersede both endpoints as the source of proposer fee recipient and gas\n  limit preferences.\n- For validators served by the beacon node, if no signed proposer preferences are available\n  for a given proposal slot, the beacon node SHOULD fall back to the parent block's gas limit\n  when preparing the local payload or accepting bids for that validator. On the p2p network,\n  bids whose fee recipient or gas limit do not match a validator's preferences are rejected at\n  gossip validation, while bids for a slot with no available preferences are ignored; applying\n  sensible defaults reduces missed proposals during the transition.\n",
    successDescription:
      'Signed proposer preferences are stored in pool and broadcasted to the network',
  })
  .input(v.array(GloasSignedProposerPreferencesSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEthV1ValidatorBuilderPreferences = os
  .route({
    method: 'POST',
    path: '/eth/v1/validator/builder_preferences',
    tags: ['Validator'],
    summary: 'Submit builder preferences',
    description:
      "Submits per-builder preferences for one or more proposers. The request body is a flat list of\n`BuilderPreferencesEntry` objects, each naming the proposer in `proposer_pubkey`; the beacon\nnode submits each to the builder-API `submitBuilderPreferences` endpoint at the entry's `url`.\nApplicable from the Gloas fork onwards.\n\nNotes:\n- Each entry targets one builder `url`, to which the beacon node makes one submission.\n- Entries are identified by `proposer_pubkey`, so several proposers MAY submit to the same `url`.\n- The beacon node routes each entry by its `url` and submits to that builder's\n  `submitBuilderPreferences` for the entry's `proposer_pubkey`, forwarding the `auth` and\n  `max_execution_payment`.\n- Validators MAY submit in the epoch prior to proposing (from `state.proposer_lookahead`), so\n  builders hold the preferences before the bid request arrives.\n",
    successDescription: 'Every entry was submitted and its builder accepted it',
  })
  .input(v.pipe(v.array(GloasBuilderPreferencesEntrySchema), v.maxLength(4096)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEthV1ValidatorLivenessEpoch = os
  .route({
    method: 'POST',
    path: '/eth/v1/validator/liveness/{epoch}',
    tags: ['Validator'],
    summary: 'Indicates if a validator has been observed on the network',
    description:
      'Requests the beacon node to indicate if a validator has been observed to be live in a given epoch. The beacon node might detect liveness by observing messages from the validator on the network, in the beacon chain, from its API or from any other source. A beacon node SHOULD support the current and previous epoch, however it MAY support earlier epoch. It is important to note that the values returned by the beacon node are not canonical; they are best-effort and based upon a subjective view of the network. A beacon node that was recently started or suffered a network partition may indicate that a validator is not live when it actually is.',
    successDescription: 'Success response',
  })
  .input(v.object({ epoch: Uint64Schema }))
  .output(v.object({ data: v.array(v.object({ index: Uint64Schema, is_live: v.boolean() })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1ValidatorExecutionPayloadEnvelopesSlotBeaconBlockRoot = os
  .route({
    method: 'GET',
    path: '/eth/v1/validator/execution_payload_envelopes/{slot}/{beacon_block_root}',
    tags: ['Validator', 'ValidatorRequiredApi'],
    summary: 'Get execution payload envelope',
    description:
      "Retrieves the cached execution payload envelope for the current proposer's slot, to be\nsigned and published via `publishExecutionPayloadEnvelope`.\n\nThe beacon node only caches the envelope for the current slot's locally built payload.\nRequests for older slots or slots where no envelope has been cached will return a 404\nerror. This endpoint does not fetch payloads from the execution layer.\n\nDepending on `Accept` header, the response can be returned either as JSON or as bytes serialized by SSZ.\n",
    successDescription: 'Successful response',
  })
  .input(v.object({ slot: Uint64Schema, beacon_block_root: RootSchema }))
  .output(
    v.object({
      version: v.pipe(v.literal('gloas'), v.metadata({ examples: ['gloas'] })),
      data: GloasExecutionPayloadEnvelopeSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEthV1Events = os
  .route({
    method: 'GET',
    path: '/eth/v1/events',
    tags: ['Events', 'ValidatorRequiredApi'],
    summary: 'Subscribe to beacon node events',
    description:
      'Provides endpoint to subscribe to beacon node Server-Sent-Events stream.\nConsumers should use [eventsource](https://html.spec.whatwg.org/multipage/server-sent-events.html#the-eventsource-interface)\nimplementation to listen on those events.\n\nServers _may_ send SSE comments beginning with `:` for any purpose, including to keep the\nevent stream connection alive in the presence of proxy servers.\n',
    successDescription: 'Opened SSE stream.',
  })
  .input(
    v.object({
      topics: v.pipe(
        v.unknown(),
        v.metadata({
          type: 'array',
          uniqueItems: true,
          items: {
            type: 'string',
            enum: [
              'head',
              'head_v2',
              'block',
              'block_gossip',
              'attestation',
              'single_attestation',
              'voluntary_exit',
              'bls_to_execution_change',
              'proposer_slashing',
              'attester_slashing',
              'finalized_checkpoint',
              'chain_reorg',
              'contribution_and_proof',
              'light_client_finality_update',
              'light_client_optimistic_update',
              'payload_attributes',
              'data_column_sidecar',
              'execution_payload',
              'execution_payload_gossip',
              'execution_payload_available',
              'execution_payload_bid',
              'payload_attestation_message',
              'fast_confirmation',
              'proposer_preferences',
            ],
          },
        }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'head',
            'head_v2',
            'block',
            'block_gossip',
            'attestation',
            'single_attestation',
            'voluntary_exit',
            'bls_to_execution_change',
            'proposer_slashing',
            'attester_slashing',
            'finalized_checkpoint',
            'chain_reorg',
            'contribution_and_proof',
            'light_client_finality_update',
            'light_client_optimistic_update',
            'payload_attributes',
            'data_column_sidecar',
            'execution_payload',
            'execution_payload_gossip',
            'execution_payload_available',
            'execution_payload_bid',
            'payload_attestation_message',
            'fast_confirmation',
            'proposer_preferences',
          ]),
        ),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
