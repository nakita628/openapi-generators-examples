import { initTRPC, TRPCError } from '@trpc/server'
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
  DenebSignedBlockContentsSchema,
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
  ElectraSignedBlockContentsSchema,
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
  FuluSignedBlockContentsSchema,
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
  GloasSignedExecutionPayloadEnvelopeContentsSchema,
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

const t = initTRPC.create()

export const ethRouter = t.router({
  getEthV1BeaconGenesis: t.procedure
    .output(
      v.object({
        data: v.object({
          genesis_time: GenesisTimeSchema,
          genesis_validators_root: RootSchema,
          genesis_fork_version: ForkVersionSchema,
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdRoot: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdFork: t.procedure
    .input(v.object({ state_id: v.string() }))
    .output(
      v.object({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: ForkSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdFinalityCheckpoints: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdValidators: t.procedure
    .input(
      v.object({
        state_id: v.string(),
        id: v.optional(
          v.pipe(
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconStatesStateIdValidators: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdValidatorsValidatorId: t.procedure
    .input(v.object({ state_id: v.string(), validator_id: v.string() }))
    .output(
      v.object({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: ValidatorResponseSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdValidatorBalances: t.procedure
    .input(
      v.object({
        state_id: v.string(),
        id: v.optional(
          v.pipe(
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconStatesStateIdValidatorBalances: t.procedure
    .input(
      v.object({
        state_id: v.string(),
        body: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.description(
                'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
              ),
            ),
          ),
          v.check((input) => new Set(input).size === input.length),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconStatesStateIdValidatorIdentities: t.procedure
    .input(
      v.object({
        state_id: v.string(),
        body: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.description(
                'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
              ),
            ),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .output(
      v.object({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: v.array(ValidatorIdentityResponseSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconStatesStateIdBuilders: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdCommittees: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdSyncCommittees: t.procedure
    .input(v.object({ state_id: v.string(), epoch: v.optional(Uint64Schema) }))
    .output(
      v.object({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: AltairSyncCommitteeSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdPtc: t.procedure
    .input(v.object({ state_id: v.string(), slot: v.optional(Uint64Schema) }))
    .output(
      v.object({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: v.object({ slot: Uint64Schema, validators: GloasPayloadTimelinessCommitteeSchema }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdRandao: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdPendingConsolidations: t.procedure
    .input(v.object({ state_id: v.string() }))
    .output(
      v.object({
        version: v.pipe(ConsensusVersionSchema, v.metadata({ examples: ['gloas'] })),
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: v.union([GloasPendingConsolidationsSchema, ElectraPendingConsolidationsSchema]),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdPendingDeposits: t.procedure
    .input(v.object({ state_id: v.string() }))
    .output(
      v.object({
        version: v.pipe(ConsensusVersionSchema, v.metadata({ examples: ['gloas'] })),
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: v.union([GloasPendingDepositsSchema, ElectraPendingDepositsSchema]),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdPendingPartialWithdrawals: t.procedure
    .input(v.object({ state_id: v.string() }))
    .output(
      v.object({
        version: v.pipe(ConsensusVersionSchema, v.metadata({ examples: ['gloas'] })),
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: v.union([
          GloasPendingPartialWithdrawalsSchema,
          ElectraPendingPartialWithdrawalsSchema,
        ]),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdProposerLookahead: t.procedure
    .input(v.object({ state_id: v.string() }))
    .output(
      v.object({
        version: v.pipe(ConsensusVersionSchema, v.metadata({ examples: ['gloas'] })),
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: v.pipe(v.array(Uint64Schema), v.length(64)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdBuilderPendingWithdrawals: t.procedure
    .input(v.object({ state_id: v.string() }))
    .output(
      v.object({
        version: v.pipe(ConsensusVersionSchema, v.metadata({ examples: ['gloas'] })),
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: GloasBuilderPendingWithdrawalsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdBuilderPendingPayments: t.procedure
    .input(v.object({ state_id: v.string() }))
    .output(
      v.object({
        version: v.pipe(ConsensusVersionSchema, v.metadata({ examples: ['gloas'] })),
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: GloasBuilderPendingPaymentsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconHeaders: t.procedure
    .input(v.partial(v.object({ slot: Uint64Schema, parent_root: RootSchema })))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconHeadersBlockId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV2BeaconBlindedBlocks: t.procedure
    .input(
      v.object({
        broadcast_validation: v.optional(BroadcastValidationSchema),
        body: v.union([
          ElectraSignedBlindedBeaconBlockSchema,
          DenebSignedBlindedBeaconBlockSchema,
          CapellaSignedBlindedBeaconBlockSchema,
          BellatrixSignedBlindedBeaconBlockSchema,
          AltairSignedBeaconBlockSchema,
          Phase0SignedBeaconBlockSchema,
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV2BeaconBlocks: t.procedure
    .input(
      v.object({
        broadcast_validation: v.optional(BroadcastValidationSchema),
        body: v.union([
          GloasSignedBeaconBlockSchema,
          FuluSignedBlockContentsSchema,
          ElectraSignedBlockContentsSchema,
          DenebSignedBlockContentsSchema,
          CapellaSignedBeaconBlockSchema,
          BellatrixSignedBeaconBlockSchema,
          AltairSignedBeaconBlockSchema,
          Phase0SignedBeaconBlockSchema,
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconExecutionPayloadBids: t.procedure
    .input(GloasSignedExecutionPayloadBidSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconExecutionPayloadEnvelopes: t.procedure
    .input(
      v.object({
        broadcast_validation: v.optional(BroadcastValidationSchema),
        body: v.union([
          GloasSignedExecutionPayloadEnvelopeContentsSchema,
          GloasSignedExecutionPayloadEnvelopeSchema,
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconExecutionPayloadEnvelopesBlockId: t.procedure
    .input(v.object({ block_id: v.string() }))
    .output(
      v.object({
        version: v.pipe(v.literal('gloas'), v.metadata({ examples: ['gloas'] })),
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: GloasSignedExecutionPayloadEnvelopeSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconProposerPreferences: t.procedure
    .input(v.partial(v.object({ slot: Uint64Schema, dependent_root: RootSchema })))
    .output(
      v.object({
        version: v.pipe(v.literal('gloas'), v.metadata({ examples: ['gloas'] })),
        data: v.array(GloasSignedProposerPreferencesSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2BeaconBlocksBlockId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconBlocksBlockIdRoot: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2BeaconBlocksBlockIdAttestations: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconBlobsBlockId: t.procedure
    .input(
      v.object({
        block_id: v.string(),
        versioned_hashes: v.optional(
          v.pipe(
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1DebugBeaconDataColumnSidecarsBlockId: t.procedure
    .input(
      v.object({
        block_id: v.string(),
        indices: v.optional(
          v.pipe(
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconRewardsSyncCommitteeBlockId: t.procedure
    .input(
      v.object({
        block_id: v.string(),
        body: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.description(
                'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
              ),
            ),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .output(
      v.object({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: SyncCommitteeRewardsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconRewardsBlocksBlockId: t.procedure
    .input(v.object({ block_id: v.string() }))
    .output(
      v.object({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: BlockRewardsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconRewardsAttestationsEpoch: t.procedure
    .input(
      v.object({
        epoch: Uint64Schema,
        body: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.description(
                'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
              ),
            ),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .output(
      v.object({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: AttestationsRewardsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconBlindedBlocksBlockId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconLightClientBootstrapBlockRoot: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconLightClientUpdates: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconLightClientFinalityUpdate: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconLightClientOptimisticUpdate: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2BeaconPoolAttestations: t.procedure
    .input(v.partial(v.object({ slot: Uint64Schema, committee_index: Uint64Schema })))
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV2BeaconPoolAttestations: t.procedure
    .input(v.union([v.array(ElectraSingleAttestationSchema), v.array(Phase0AttestationSchema)]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconPoolPayloadAttestations: t.procedure
    .input(v.partial(v.object({ slot: Uint64Schema })))
    .output(
      v.object({
        version: v.pipe(v.literal('gloas'), v.metadata({ examples: ['gloas'] })),
        data: v.array(GloasPayloadAttestationSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconPoolPayloadAttestations: t.procedure
    .input(v.array(GloasPayloadAttestationMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2BeaconPoolAttesterSlashings: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV2BeaconPoolAttesterSlashings: t.procedure
    .input(
      v.union([
        GloasAttesterSlashingSchema,
        ElectraAttesterSlashingSchema,
        Phase0AttesterSlashingSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconPoolProposerSlashings: t.procedure
    .output(v.object({ data: v.array(Phase0ProposerSlashingSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconPoolProposerSlashings: t.procedure
    .input(Phase0ProposerSlashingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconPoolSyncCommittees: t.procedure
    .input(v.array(AltairSyncCommitteeSignatureSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconPoolVoluntaryExits: t.procedure
    .output(v.object({ data: v.array(Phase0SignedVoluntaryExitSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconPoolVoluntaryExits: t.procedure
    .input(Phase0SignedVoluntaryExitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconPoolBlsToExecutionChanges: t.procedure
    .output(v.object({ data: v.array(CapellaSignedBLSToExecutionChangeSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconPoolBlsToExecutionChanges: t.procedure
    .input(v.array(CapellaSignedBLSToExecutionChangeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2DebugBeaconStatesStateId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2DebugBeaconHeads: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1DebugForkChoice: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2DebugForkChoice: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1NodeIdentity: t.procedure.output(v.object({ data: NetworkIdentitySchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEthV1NodePeers: t.procedure
    .input(
      v.partial(
        v.object({
          state: v.pipe(
            v.array(PeerConnectionStateSchema),
            v.check((input) => new Set(input).size === input.length),
          ),
          direction: v.pipe(
            v.array(PeerConnectionDirectionSchema),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1NodePeersPeerId: t.procedure
    .input(v.object({ peer_id: PeerIdSchema }))
    .output(v.object({ data: PeerSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1NodePeerCount: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1NodeVersion: t.procedure
    .output(v.object({ data: v.object({ version: VersionSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2NodeVersion: t.procedure
    .output(
      v.object({
        data: v.object({
          beacon_node: ClientVersionV1Schema,
          execution_client: v.optional(ClientVersionV1Schema),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1NodeSyncing: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1NodeHealth: t.procedure
    .input(
      v.partial(
        v.object({
          syncing_status: v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(599)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ConfigForkSchedule: t.procedure
    .output(v.object({ data: v.array(ForkSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ConfigSpec: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ConfigDepositContract: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorDutiesAttesterEpoch: t.procedure
    .input(v.object({ epoch: Uint64Schema, body: v.pipe(v.array(Uint64Schema), v.minLength(1)) }))
    .output(
      v.object({
        dependent_root: DependentRootSchema,
        execution_optimistic: ExecutionOptimisticSchema,
        data: v.array(AttesterDutySchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorDutiesProposerEpoch: t.procedure
    .input(v.object({ epoch: Uint64Schema }))
    .output(
      v.object({
        dependent_root: DependentRootSchema,
        execution_optimistic: ExecutionOptimisticSchema,
        data: v.array(ProposerDutySchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2ValidatorDutiesProposerEpoch: t.procedure
    .input(v.object({ epoch: Uint64Schema }))
    .output(
      v.object({
        dependent_root: DependentRootSchema,
        execution_optimistic: ExecutionOptimisticSchema,
        data: v.array(ProposerDutySchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorDutiesSyncEpoch: t.procedure
    .input(v.object({ epoch: Uint64Schema, body: v.pipe(v.array(Uint64Schema), v.minLength(1)) }))
    .output(
      v.object({
        execution_optimistic: ExecutionOptimisticSchema,
        data: v.array(AltairSyncDutySchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorDutiesPtcEpoch: t.procedure
    .input(
      v.object({
        epoch: Uint64Schema,
        body: v.pipe(
          v.array(Uint64Schema),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    )
    .output(
      v.object({
        dependent_root: DependentRootSchema,
        execution_optimistic: ExecutionOptimisticSchema,
        data: v.array(PtcDutySchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV3ValidatorBlocksSlot: t.procedure
    .input(
      v.object({
        slot: Uint64Schema,
        randao_reveal: SignatureSchema,
        graffiti: v.optional(GraffitiSchema),
        skip_randao_verification: v.optional(v.pipe(v.string(), v.codePoints(0))),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV4ValidatorBlocksSlot: t.procedure
    .input(
      v.object({
        slot: Uint64Schema,
        randao_reveal: SignatureSchema,
        graffiti: v.optional(GraffitiSchema),
        skip_randao_verification: v.optional(v.pipe(v.string(), v.codePoints(0))),
        include_payload: v.boolean(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorAttestationData: t.procedure
    .input(v.object({ slot: Uint64Schema, committee_index: v.optional(Uint64Schema) }))
    .output(v.object({ data: Phase0AttestationDataSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorPayloadAttestationData: t.procedure
    .input(v.object({ slot: Uint64Schema }))
    .output(
      v.object({
        version: v.pipe(v.literal('gloas'), v.metadata({ examples: ['gloas'] })),
        data: GloasPayloadAttestationDataSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2ValidatorAggregateAttestation: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV2ValidatorAggregateAndProofs: t.procedure
    .input(
      v.union([
        v.array(GloasSignedAggregateAndProofSchema),
        v.array(ElectraSignedAggregateAndProofSchema),
        v.array(Phase0SignedAggregateAndProofSchema),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorBeaconCommitteeSubscriptions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorSyncCommitteeSubscriptions: t.procedure
    .input(v.array(AltairSyncCommitteeSubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorBeaconCommitteeSelections: t.procedure
    .input(v.array(BeaconCommitteeSelectionSchema))
    .output(v.object({ data: v.array(BeaconCommitteeSelectionSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorSyncCommitteeContribution: t.procedure
    .input(
      v.object({
        slot: Uint64Schema,
        subcommittee_index: Uint64Schema,
        beacon_block_root: RootSchema,
      }),
    )
    .output(v.object({ data: AltairSyncCommitteeContributionSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorSyncCommitteeSelections: t.procedure
    .input(v.array(SyncCommitteeSelectionSchema))
    .output(v.object({ data: v.array(SyncCommitteeSelectionSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorContributionAndProofs: t.procedure
    .input(v.array(AltairSignedContributionAndProofSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorPrepareBeaconProposer: t.procedure
    .input(
      v.array(v.object({ validator_index: Uint64Schema, fee_recipient: ExecutionAddressSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorRegisterValidator: t.procedure
    .input(v.array(SignedValidatorRegistrationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorProposerPreferences: t.procedure
    .input(v.array(GloasSignedProposerPreferencesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorBuilderPreferences: t.procedure
    .input(v.pipe(v.array(GloasBuilderPreferencesEntrySchema), v.maxLength(4096)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorLivenessEpoch: t.procedure
    .input(v.object({ epoch: Uint64Schema, body: v.pipe(v.array(Uint64Schema), v.minLength(1)) }))
    .output(v.object({ data: v.array(v.object({ index: Uint64Schema, is_live: v.boolean() })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorExecutionPayloadEnvelopesSlotBeaconBlockRoot: t.procedure
    .input(v.object({ slot: Uint64Schema, beacon_block_root: RootSchema }))
    .output(
      v.object({
        version: v.pipe(v.literal('gloas'), v.metadata({ examples: ['gloas'] })),
        data: GloasExecutionPayloadEnvelopeSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1Events: t.procedure
    .input(
      v.object({
        topics: v.pipe(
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
