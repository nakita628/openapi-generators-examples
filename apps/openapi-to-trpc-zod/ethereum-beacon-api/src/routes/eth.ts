import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        data: z.object({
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
    .input(z.object({ state_id: z.string() }))
    .output(
      z.object({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: z.object({
          root: RootSchema.meta({ description: 'HashTreeRoot of BeaconState object' }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdFork: t.procedure
    .input(z.object({ state_id: z.string() }))
    .output(
      z.object({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: ForkSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdFinalityCheckpoints: t.procedure
    .input(z.object({ state_id: z.string() }))
    .output(
      z.object({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: z.object({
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
      z.object({
        state_id: z.string(),
        id: z
          .array(
            z
              .string()
              .meta({
                description:
                  'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
              }),
          )
          .max(64)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        status: z
          .array(
            z.xor([ValidatorStatusSchema, z.enum(['active', 'pending', 'exited', 'withdrawal'])]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: z.array(ValidatorResponseSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconStatesStateIdValidators: t.procedure
    .input(
      z.object({
        state_id: z.string(),
        ids: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'An array of values, with each value either a hex encoded public key (any bytes48 with 0x prefix) or a validator index.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then all validators will be returned.\n',
          })
          .exactOptional(),
        statuses: z
          .array(
            z.xor([ValidatorStatusSchema, z.enum(['active', 'pending', 'exited', 'withdrawal'])]),
          )
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'An array of validator statuses to filter on.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then validators with all statuses will be returned.\n',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: z.array(ValidatorResponseSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdValidatorsValidatorId: t.procedure
    .input(z.object({ state_id: z.string(), validator_id: z.string() }))
    .output(
      z.object({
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
      z.object({
        state_id: z.string(),
        id: z
          .array(
            z
              .string()
              .meta({
                description:
                  'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
              }),
          )
          .max(64)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: z.array(ValidatorBalanceResponseSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconStatesStateIdValidatorBalances: t.procedure
    .input(
      z.object({
        state_id: z.string(),
        body: z
          .array(
            z
              .string()
              .meta({
                description:
                  'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
              }),
          )
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(
      z.object({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: z.array(ValidatorBalanceResponseSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconStatesStateIdValidatorIdentities: t.procedure
    .input(
      z.object({
        state_id: z.string(),
        body: z
          .array(
            z
              .string()
              .meta({
                description:
                  'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
              }),
          )
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(
      z.object({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: z.array(ValidatorIdentityResponseSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconStatesStateIdBuilders: t.procedure
    .input(
      z.object({
        state_id: z.string(),
        ids: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'An array of values, with each value either a hex encoded public key (any bytes48 with 0x prefix) or a builder index.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then all builders will be returned.\n',
          })
          .exactOptional(),
        statuses: z
          .array(BuilderStatusSchema)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            description:
              'An array of builder statuses to filter on.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then builders with all statuses will be returned.\n',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: z.array(BuilderResponseSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdCommittees: t.procedure
    .input(
      z.object({
        state_id: z.string(),
        epoch: Uint64Schema.exactOptional(),
        index: Uint64Schema.exactOptional(),
        slot: Uint64Schema.exactOptional(),
      }),
    )
    .output(
      z.object({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: z.array(CommitteeSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdSyncCommittees: t.procedure
    .input(z.object({ state_id: z.string(), epoch: Uint64Schema.exactOptional() }))
    .output(
      z.object({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: AltairSyncCommitteeSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdPtc: t.procedure
    .input(z.object({ state_id: z.string(), slot: Uint64Schema.exactOptional() }))
    .output(
      z.object({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: z.object({ slot: Uint64Schema, validators: GloasPayloadTimelinessCommitteeSchema }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdRandao: t.procedure
    .input(z.object({ state_id: z.string(), epoch: Uint64Schema.exactOptional() }))
    .output(
      z.object({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: z.object({
          randao: RootSchema.meta({ description: 'RANDAO mix for requested epoch in state.' }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdPendingConsolidations: t.procedure
    .input(z.object({ state_id: z.string() }))
    .output(
      z.object({
        version: ConsensusVersionSchema.meta({ examples: ['gloas'] }),
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: z.union([GloasPendingConsolidationsSchema, ElectraPendingConsolidationsSchema]),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdPendingDeposits: t.procedure
    .input(z.object({ state_id: z.string() }))
    .output(
      z.object({
        version: ConsensusVersionSchema.meta({ examples: ['gloas'] }),
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: z.union([GloasPendingDepositsSchema, ElectraPendingDepositsSchema]),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdPendingPartialWithdrawals: t.procedure
    .input(z.object({ state_id: z.string() }))
    .output(
      z.object({
        version: ConsensusVersionSchema.meta({ examples: ['gloas'] }),
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: z.union([
          GloasPendingPartialWithdrawalsSchema,
          ElectraPendingPartialWithdrawalsSchema,
        ]),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdProposerLookahead: t.procedure
    .input(z.object({ state_id: z.string() }))
    .output(
      z.object({
        version: ConsensusVersionSchema.meta({ examples: ['gloas'] }),
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: z.array(Uint64Schema).length(64),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdBuilderPendingWithdrawals: t.procedure
    .input(z.object({ state_id: z.string() }))
    .output(
      z.object({
        version: ConsensusVersionSchema.meta({ examples: ['gloas'] }),
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: GloasBuilderPendingWithdrawalsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdBuilderPendingPayments: t.procedure
    .input(z.object({ state_id: z.string() }))
    .output(
      z.object({
        version: ConsensusVersionSchema.meta({ examples: ['gloas'] }),
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: GloasBuilderPendingPaymentsSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconHeaders: t.procedure
    .input(
      z.object({ slot: Uint64Schema.exactOptional(), parent_root: RootSchema.exactOptional() }),
    )
    .output(
      z.object({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: z.array(
          z.object({
            root: RootSchema,
            canonical: z.boolean(),
            header: Phase0SignedBeaconBlockHeaderSchema,
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconHeadersBlockId: t.procedure
    .input(z.object({ block_id: z.string() }))
    .output(
      z.object({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: z.object({
          root: RootSchema,
          canonical: z.boolean(),
          header: Phase0SignedBeaconBlockHeaderSchema,
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV2BeaconBlindedBlocks: t.procedure
    .input(
      z.object({
        broadcast_validation: BroadcastValidationSchema.exactOptional(),
        body: z.union([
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
      z.object({
        broadcast_validation: BroadcastValidationSchema.exactOptional(),
        body: z.union([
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
      z.object({
        broadcast_validation: BroadcastValidationSchema.exactOptional(),
        body: z.union([
          GloasSignedExecutionPayloadEnvelopeContentsSchema,
          GloasSignedExecutionPayloadEnvelopeSchema,
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconExecutionPayloadEnvelopesBlockId: t.procedure
    .input(z.object({ block_id: z.string() }))
    .output(
      z.object({
        version: z.literal('gloas').meta({ examples: ['gloas'] }),
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: GloasSignedExecutionPayloadEnvelopeSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconProposerPreferences: t.procedure
    .input(
      z.object({ slot: Uint64Schema.exactOptional(), dependent_root: RootSchema.exactOptional() }),
    )
    .output(
      z.object({
        version: z.literal('gloas').meta({ examples: ['gloas'] }),
        data: z.array(GloasSignedProposerPreferencesSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2BeaconBlocksBlockId: t.procedure
    .input(z.object({ block_id: z.string() }))
    .output(
      z.object({
        version: z
          .enum(['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu', 'gloas'])
          .meta({ examples: ['gloas'] }),
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: z.union([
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
    .input(z.object({ block_id: z.string() }))
    .output(
      z.object({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: z.object({
          root: RootSchema.meta({
            description: 'HashTreeRoot of BeaconBlock/BeaconBlockHeader object',
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2BeaconBlocksBlockIdAttestations: t.procedure
    .input(z.object({ block_id: z.string() }))
    .output(
      z.object({
        version: z
          .enum(['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu', 'gloas'])
          .meta({ examples: ['gloas'] }),
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: z.union([
          z.array(GloasAttestationSchema),
          z.array(ElectraAttestationSchema),
          z.array(Phase0AttestationSchema),
        ]),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconBlobsBlockId: t.procedure
    .input(
      z.object({
        block_id: z.string(),
        versioned_hashes: z
          .array(VersionedHashSchema)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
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
      z.object({
        block_id: z.string(),
        indices: z
          .array(Uint64Schema)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        version: z.enum(['fulu', 'gloas']).meta({ examples: ['gloas'] }),
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: z.union([GloasDataColumnSidecarsSchema, FuluDataColumnSidecarsSchema]),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconRewardsSyncCommitteeBlockId: t.procedure
    .input(
      z.object({
        block_id: z.string(),
        body: z
          .array(
            z
              .string()
              .meta({
                description:
                  'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
              }),
          )
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(
      z.object({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: SyncCommitteeRewardsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconRewardsBlocksBlockId: t.procedure
    .input(z.object({ block_id: z.string() }))
    .output(
      z.object({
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
      z.object({
        epoch: Uint64Schema,
        body: z
          .array(
            z
              .string()
              .meta({
                description:
                  'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
              }),
          )
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(
      z.object({
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: AttestationsRewardsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconBlindedBlocksBlockId: t.procedure
    .input(z.object({ block_id: z.string() }))
    .output(
      z.object({
        version: z
          .enum(['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu'])
          .meta({ examples: ['fulu'] }),
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: z.union([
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
    .input(z.object({ block_root: RootSchema }))
    .output(
      z.object({
        version: ConsensusVersionSchema,
        data: z.union([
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
    .input(z.object({ start_period: Uint64Schema, count: Uint64Schema }))
    .output(
      z.array(
        z.object({
          version: ConsensusVersionSchema,
          data: z.union([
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
      z.object({
        version: ConsensusVersionSchema,
        data: z.union([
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
      z.object({
        version: ConsensusVersionSchema,
        data: z.union([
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
    .input(
      z.object({
        slot: Uint64Schema.exactOptional(),
        committee_index: Uint64Schema.exactOptional(),
      }),
    )
    .output(
      z.object({
        version: z
          .enum(['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu', 'gloas'])
          .meta({ examples: ['gloas'] }),
        data: z.union([
          z.array(GloasAttestationSchema),
          z.array(ElectraAttestationSchema),
          z.array(Phase0AttestationSchema),
        ]),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV2BeaconPoolAttestations: t.procedure
    .input(z.xor([z.array(ElectraSingleAttestationSchema), z.array(Phase0AttestationSchema)]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconPoolPayloadAttestations: t.procedure
    .input(z.object({ slot: Uint64Schema.exactOptional() }))
    .output(
      z.object({
        version: z.literal('gloas').meta({ examples: ['gloas'] }),
        data: z.array(GloasPayloadAttestationSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconPoolPayloadAttestations: t.procedure
    .input(z.array(GloasPayloadAttestationMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2BeaconPoolAttesterSlashings: t.procedure
    .output(
      z.object({
        version: z
          .enum(['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu', 'gloas'])
          .meta({ examples: ['gloas'] }),
        data: z.union([
          z.array(GloasAttesterSlashingSchema),
          z.array(ElectraAttesterSlashingSchema),
          z.array(Phase0AttesterSlashingSchema),
        ]),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV2BeaconPoolAttesterSlashings: t.procedure
    .input(
      z.union([
        GloasAttesterSlashingSchema,
        ElectraAttesterSlashingSchema,
        Phase0AttesterSlashingSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconPoolProposerSlashings: t.procedure
    .output(z.object({ data: z.array(Phase0ProposerSlashingSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconPoolProposerSlashings: t.procedure
    .input(Phase0ProposerSlashingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconPoolSyncCommittees: t.procedure
    .input(z.array(AltairSyncCommitteeSignatureSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconPoolVoluntaryExits: t.procedure
    .output(z.object({ data: z.array(Phase0SignedVoluntaryExitSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconPoolVoluntaryExits: t.procedure
    .input(Phase0SignedVoluntaryExitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconPoolBlsToExecutionChanges: t.procedure
    .output(z.object({ data: z.array(CapellaSignedBLSToExecutionChangeSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconPoolBlsToExecutionChanges: t.procedure
    .input(z.array(CapellaSignedBLSToExecutionChangeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2DebugBeaconStatesStateId: t.procedure
    .input(z.object({ state_id: z.string() }))
    .output(
      z.object({
        version: z
          .enum(['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu', 'gloas'])
          .meta({ examples: ['gloas'] }),
        execution_optimistic: ExecutionOptimisticSchema,
        finalized: FinalizedSchema,
        data: z.union([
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
      z.object({
        data: z.array(
          z.object({
            root: RootSchema,
            slot: Uint64Schema,
            execution_optimistic: ExecutionOptimisticSchema,
            payload_status: z
              .enum(['empty', 'full'])
              .meta({
                description:
                  '- `empty`: the node representing this block without its execution payload, even if the payload has been received.\n- `full`: the node representing this block with its execution payload.\n',
              })
              .exactOptional(),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1DebugForkChoice: t.procedure
    .output(
      z
        .object({
          justified_checkpoint: CheckpointSchema,
          finalized_checkpoint: CheckpointSchema,
          fork_choice_nodes: z.array(NodeSchema).min(1).meta({ description: 'Fork choice nodes' }),
          extra_data: ExtraDataSchema.exactOptional(),
        })
        .meta({ description: 'Debugging context of fork choice' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2DebugForkChoice: t.procedure
    .output(
      z.object({
        data: z.object({
          justified_checkpoint: CheckpointSchema,
          finalized_checkpoint: CheckpointSchema,
          fork_choice_nodes: z.array(NodeV2Schema).min(1),
          extra_data: ExtraDataSchema,
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1NodeIdentity: t.procedure.output(z.object({ data: NetworkIdentitySchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEthV1NodePeers: t.procedure
    .input(
      z.object({
        state: z
          .array(PeerConnectionStateSchema)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        direction: z
          .array(PeerConnectionDirectionSchema)
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(PeerSchema),
        meta: z.object({
          count: z.number().meta({ description: 'Total number of items', examples: [1] }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1NodePeersPeerId: t.procedure
    .input(z.object({ peer_id: PeerIdSchema }))
    .output(z.object({ data: PeerSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1NodePeerCount: t.procedure
    .output(
      z.object({
        data: z.object({
          disconnected: Uint64Schema.meta({ examples: ['12'] }),
          connecting: Uint64Schema.meta({ examples: ['34'] }),
          connected: Uint64Schema.meta({ examples: ['56'] }),
          disconnecting: Uint64Schema.meta({ examples: ['5'] }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1NodeVersion: t.procedure
    .output(z.object({ data: z.object({ version: VersionSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2NodeVersion: t.procedure
    .output(
      z.object({
        data: z.object({
          beacon_node: ClientVersionV1Schema,
          execution_client: ClientVersionV1Schema.exactOptional(),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1NodeSyncing: t.procedure
    .output(
      z.object({
        data: z.object({
          head_slot: Uint64Schema.meta({ description: 'Head slot node is trying to reach' }),
          sync_distance: Uint64Schema.meta({
            description: 'How many slots node needs to process to reach head. 0 if synced.',
          }),
          is_syncing: z
            .boolean()
            .meta({
              description: 'Set to true if the node is syncing, false if the node is synced.',
            }),
          is_optimistic: z
            .boolean()
            .meta({ description: 'Set to true if the node is optimistically tracking head.' }),
          el_offline: z
            .boolean()
            .meta({ description: 'Set to true if the execution client is offline.' }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1NodeHealth: t.procedure
    .input(z.object({ syncing_status: z.int().min(100).max(599).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ConfigForkSchedule: t.procedure
    .output(z.object({ data: z.array(ForkSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ConfigSpec: t.procedure
    .output(
      z.object({
        data: z.object({}).meta({
          description:
            'Key value mapping of all constants, presets and configuration values for all known hard forks\nValues are returned with following format:\n  - any value starting with 0x in the spec is returned as a hex string\n  - numeric values are returned as a quoted integer\n',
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ConfigDepositContract: t.procedure
    .output(
      z.object({
        data: z.object({
          chain_id: Uint64Schema.meta({
            description: 'Id of Eth1 chain on which contract is deployed.',
            examples: ['1'],
          }),
          address: ExecutionAddressSchema.meta({
            description: 'Hex encoded deposit contract address with 0x prefix',
            examples: ['0x00000000219ab540356cBB839Cbe05303d7705Fa'],
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorDutiesAttesterEpoch: t.procedure
    .input(z.object({ epoch: Uint64Schema, body: z.array(Uint64Schema).min(1) }))
    .output(
      z.object({
        dependent_root: DependentRootSchema,
        execution_optimistic: ExecutionOptimisticSchema,
        data: z.array(AttesterDutySchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorDutiesProposerEpoch: t.procedure
    .input(z.object({ epoch: Uint64Schema }))
    .output(
      z.object({
        dependent_root: DependentRootSchema,
        execution_optimistic: ExecutionOptimisticSchema,
        data: z.array(ProposerDutySchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2ValidatorDutiesProposerEpoch: t.procedure
    .input(z.object({ epoch: Uint64Schema }))
    .output(
      z.object({
        dependent_root: DependentRootSchema,
        execution_optimistic: ExecutionOptimisticSchema,
        data: z.array(ProposerDutySchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorDutiesSyncEpoch: t.procedure
    .input(z.object({ epoch: Uint64Schema, body: z.array(Uint64Schema).min(1) }))
    .output(
      z.object({
        execution_optimistic: ExecutionOptimisticSchema,
        data: z.array(AltairSyncDutySchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorDutiesPtcEpoch: t.procedure
    .input(
      z.object({
        epoch: Uint64Schema,
        body: z
          .array(Uint64Schema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .output(
      z.object({
        dependent_root: DependentRootSchema,
        execution_optimistic: ExecutionOptimisticSchema,
        data: z.array(PtcDutySchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV3ValidatorBlocksSlot: t.procedure
    .input(
      z.object({
        slot: Uint64Schema,
        randao_reveal: SignatureSchema,
        graffiti: GraffitiSchema.exactOptional(),
        skip_randao_verification: z.string().length(0).exactOptional(),
        builder_boost_factor: Uint64Schema.exactOptional(),
      }),
    )
    .output(
      z.object({
        version: z
          .enum(['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu'])
          .meta({ examples: ['fulu'] }),
        execution_payload_blinded: z.boolean().meta({ examples: [false] }),
        execution_payload_value: z.string().meta({ examples: ['12345'] }),
        consensus_block_value: z.string().meta({ examples: ['12345'] }),
        data: z.union([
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
      z.object({
        slot: Uint64Schema,
        randao_reveal: SignatureSchema,
        graffiti: GraffitiSchema.exactOptional(),
        skip_randao_verification: z.string().length(0).exactOptional(),
        include_payload: z.boolean(),
        min_bid: z.intersection(
          Uint64Schema,
          z
            .any()
            .meta({
              description:
                'Minimum total payment, in Gwei, accepted from a p2p bid. A bid whose `value` plus `execution_payment` is below this MUST be rejected.',
              examples: ['10000000'],
            }),
        ),
        builder_boost_factor: z.intersection(
          Uint64Schema,
          z
            .any()
            .meta({
              description:
                "Percentage multiplier applied to a p2p bid, exactly as a `BuilderEntry`'s\n`builder_boost_factor` is applied to a bid from that entry: `0` prefers the local\npayload, `100` is profit maximization, and `2**64 - 1` prefers the bid, each unless\nan error or health check makes the preferred payload unviable.\n",
              examples: ['100'],
            }),
        ),
        builders: z
          .array(GloasBuilderEntrySchema)
          .max(64)
          .meta({
            description:
              'The builders to request bids from, one `BuilderEntry` each. Empty means request none, so only p2p bids are considered.',
          }),
      }),
    )
    .output(
      z.object({
        version: z.literal('gloas').meta({ examples: ['gloas'] }),
        consensus_block_value: z
          .string()
          .meta({ description: 'Consensus rewards for this block in Wei', examples: ['12345'] }),
        execution_payload_value: z
          .string()
          .meta({
            description:
              'Execution payload value in Wei. The value of the local execution payload when\nself-building, or the total value of the builder bid when committing to one.\n',
            examples: ['12345'],
          }),
        execution_payload_included: z
          .boolean()
          .meta({
            description:
              'Indicates whether the execution payload envelope is included in the response.\nWhen `true`, the `data` field contains a `BlockContents` object with the\nbeacon block, execution payload envelope, KZG proofs, and blobs. When `false`,\nthe `data` field contains only a `BeaconBlock`.\n',
            examples: [false],
          }),
        data: z.union([GloasBeaconBlockSchema, GloasBlockContentsSchema]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorAttestationData: t.procedure
    .input(z.object({ slot: Uint64Schema, committee_index: Uint64Schema.exactOptional() }))
    .output(z.object({ data: Phase0AttestationDataSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorPayloadAttestationData: t.procedure
    .input(z.object({ slot: Uint64Schema }))
    .output(
      z.object({
        version: z.literal('gloas').meta({ examples: ['gloas'] }),
        data: GloasPayloadAttestationDataSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2ValidatorAggregateAttestation: t.procedure
    .input(
      z.object({
        attestation_data_root: RootSchema,
        slot: Uint64Schema,
        committee_index: Uint64Schema,
      }),
    )
    .output(
      z.object({
        version: z
          .enum(['phase0', 'altair', 'bellatrix', 'capella', 'deneb', 'electra', 'fulu', 'gloas'])
          .meta({ examples: ['gloas'] }),
        data: z.union([GloasAttestationSchema, ElectraAttestationSchema, Phase0AttestationSchema]),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV2ValidatorAggregateAndProofs: t.procedure
    .input(
      z.union([
        z.array(GloasSignedAggregateAndProofSchema),
        z.array(ElectraSignedAggregateAndProofSchema),
        z.array(Phase0SignedAggregateAndProofSchema),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorBeaconCommitteeSubscriptions: t.procedure
    .input(
      z.array(
        z.object({
          validator_index: Uint64Schema,
          committee_index: Uint64Schema,
          committees_at_slot: Uint64Schema.meta({
            description: 'Number of committees at the returned slot',
          }),
          slot: Uint64Schema.meta({
            description: 'Should be slot at which validator is assigned to attest',
          }),
          is_aggregator: z
            .boolean()
            .meta({
              description:
                'Signals to BN that a validator on the VC has been chosen for aggregator role.',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorSyncCommitteeSubscriptions: t.procedure
    .input(z.array(AltairSyncCommitteeSubscriptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorBeaconCommitteeSelections: t.procedure
    .input(z.array(BeaconCommitteeSelectionSchema))
    .output(z.object({ data: z.array(BeaconCommitteeSelectionSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorSyncCommitteeContribution: t.procedure
    .input(
      z.object({
        slot: Uint64Schema,
        subcommittee_index: Uint64Schema,
        beacon_block_root: RootSchema,
      }),
    )
    .output(z.object({ data: AltairSyncCommitteeContributionSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorSyncCommitteeSelections: t.procedure
    .input(z.array(SyncCommitteeSelectionSchema))
    .output(z.object({ data: z.array(SyncCommitteeSelectionSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorContributionAndProofs: t.procedure
    .input(z.array(AltairSignedContributionAndProofSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorPrepareBeaconProposer: t.procedure
    .input(
      z.array(z.object({ validator_index: Uint64Schema, fee_recipient: ExecutionAddressSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorRegisterValidator: t.procedure
    .input(z.array(SignedValidatorRegistrationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorProposerPreferences: t.procedure
    .input(z.array(GloasSignedProposerPreferencesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorBuilderPreferences: t.procedure
    .input(z.array(GloasBuilderPreferencesEntrySchema).max(4096))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorLivenessEpoch: t.procedure
    .input(z.object({ epoch: Uint64Schema, body: z.array(Uint64Schema).min(1) }))
    .output(z.object({ data: z.array(z.object({ index: Uint64Schema, is_live: z.boolean() })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorExecutionPayloadEnvelopesSlotBeaconBlockRoot: t.procedure
    .input(z.object({ slot: Uint64Schema, beacon_block_root: RootSchema }))
    .output(
      z.object({
        version: z.literal('gloas').meta({ examples: ['gloas'] }),
        data: GloasExecutionPayloadEnvelopeSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1Events: t.procedure
    .input(
      z.object({
        topics: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
