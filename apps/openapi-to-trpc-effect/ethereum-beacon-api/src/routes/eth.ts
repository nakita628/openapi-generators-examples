import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Struct({
            genesis_time: GenesisTimeSchema,
            genesis_validators_root: RootSchema,
            genesis_fork_version: ForkVersionSchema,
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdRoot: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          execution_optimistic: ExecutionOptimisticSchema,
          finalized: FinalizedSchema,
          data: Schema.Struct({
            root: RootSchema.annotate({ description: 'HashTreeRoot of BeaconState object' }),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdFork: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          execution_optimistic: ExecutionOptimisticSchema,
          finalized: FinalizedSchema,
          data: ForkSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdFinalityCheckpoints: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          execution_optimistic: ExecutionOptimisticSchema,
          finalized: FinalizedSchema,
          data: Schema.Struct({
            previous_justified: CheckpointSchema,
            current_justified: CheckpointSchema,
            finalized: CheckpointSchema,
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdValidators: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state_id: Schema.String,
          id: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description:
                  'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
              }),
            ).check(Schema.isMaxLength(64), Schema.isUnique()),
          ),
          status: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                ValidatorStatusSchema,
                Schema.Literals(['active', 'pending', 'exited', 'withdrawal']),
              ]),
            ).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          execution_optimistic: ExecutionOptimisticSchema,
          finalized: FinalizedSchema,
          data: Schema.Array(ValidatorResponseSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconStatesStateIdValidators: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state_id: Schema.String,
          ids: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isUnique())
              .annotate({
                description:
                  'An array of values, with each value either a hex encoded public key (any bytes48 with 0x prefix) or a validator index.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then all validators will be returned.\n',
              }),
          ),
          statuses: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                ValidatorStatusSchema,
                Schema.Literals(['active', 'pending', 'exited', 'withdrawal']),
              ]),
            )
              .check(Schema.isUnique())
              .annotate({
                description:
                  'An array of validator statuses to filter on.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then validators with all statuses will be returned.\n',
              }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          execution_optimistic: ExecutionOptimisticSchema,
          finalized: FinalizedSchema,
          data: Schema.Array(ValidatorResponseSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdValidatorsValidatorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ state_id: Schema.String, validator_id: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          execution_optimistic: ExecutionOptimisticSchema,
          finalized: FinalizedSchema,
          data: ValidatorResponseSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdValidatorBalances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state_id: Schema.String,
          id: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description:
                  'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
              }),
            ).check(Schema.isMaxLength(64), Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          execution_optimistic: ExecutionOptimisticSchema,
          finalized: FinalizedSchema,
          data: Schema.Array(ValidatorBalanceResponseSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconStatesStateIdValidatorBalances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state_id: Schema.String,
          body: Schema.Array(
            Schema.String.annotate({
              description:
                'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
            }),
          ).check(Schema.isUnique()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          execution_optimistic: ExecutionOptimisticSchema,
          finalized: FinalizedSchema,
          data: Schema.Array(ValidatorBalanceResponseSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconStatesStateIdValidatorIdentities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state_id: Schema.String,
          body: Schema.Array(
            Schema.String.annotate({
              description:
                'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
            }),
          ).check(Schema.isUnique()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          execution_optimistic: ExecutionOptimisticSchema,
          finalized: FinalizedSchema,
          data: Schema.Array(ValidatorIdentityResponseSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconStatesStateIdBuilders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state_id: Schema.String,
          ids: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isUnique())
              .annotate({
                description:
                  'An array of values, with each value either a hex encoded public key (any bytes48 with 0x prefix) or a builder index.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then all builders will be returned.\n',
              }),
          ),
          statuses: Schema.optionalKey(
            Schema.Array(BuilderStatusSchema)
              .check(Schema.isUnique())
              .annotate({
                description:
                  'An array of builder statuses to filter on.\n\nIf the supplied list is empty (i.e. the value is `[]`) or the property is omitted then builders with all statuses will be returned.\n',
              }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          execution_optimistic: ExecutionOptimisticSchema,
          finalized: FinalizedSchema,
          data: Schema.Array(BuilderResponseSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdCommittees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state_id: Schema.String,
          epoch: Schema.optionalKey(Uint64Schema),
          index: Schema.optionalKey(Uint64Schema),
          slot: Schema.optionalKey(Uint64Schema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          execution_optimistic: ExecutionOptimisticSchema,
          finalized: FinalizedSchema,
          data: Schema.Array(CommitteeSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdSyncCommittees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ state_id: Schema.String, epoch: Schema.optionalKey(Uint64Schema) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          execution_optimistic: ExecutionOptimisticSchema,
          finalized: FinalizedSchema,
          data: AltairSyncCommitteeSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdPtc: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ state_id: Schema.String, slot: Schema.optionalKey(Uint64Schema) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          execution_optimistic: ExecutionOptimisticSchema,
          finalized: FinalizedSchema,
          data: Schema.Struct({
            slot: Uint64Schema,
            validators: GloasPayloadTimelinessCommitteeSchema,
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdRandao: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ state_id: Schema.String, epoch: Schema.optionalKey(Uint64Schema) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          execution_optimistic: ExecutionOptimisticSchema,
          finalized: FinalizedSchema,
          data: Schema.Struct({
            randao: RootSchema.annotate({
              description: 'RANDAO mix for requested epoch in state.',
            }),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdPendingConsolidations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: ConsensusVersionSchema.annotate({ jsonSchemaExamples: ['gloas'] }),
          execution_optimistic: ExecutionOptimisticSchema,
          finalized: FinalizedSchema,
          data: Schema.Union([
            GloasPendingConsolidationsSchema,
            ElectraPendingConsolidationsSchema,
          ]),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdPendingDeposits: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: ConsensusVersionSchema.annotate({ jsonSchemaExamples: ['gloas'] }),
          execution_optimistic: ExecutionOptimisticSchema,
          finalized: FinalizedSchema,
          data: Schema.Union([GloasPendingDepositsSchema, ElectraPendingDepositsSchema]),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdPendingPartialWithdrawals: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: ConsensusVersionSchema.annotate({ jsonSchemaExamples: ['gloas'] }),
          execution_optimistic: ExecutionOptimisticSchema,
          finalized: FinalizedSchema,
          data: Schema.Union([
            GloasPendingPartialWithdrawalsSchema,
            ElectraPendingPartialWithdrawalsSchema,
          ]),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdProposerLookahead: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: ConsensusVersionSchema.annotate({ jsonSchemaExamples: ['gloas'] }),
          execution_optimistic: ExecutionOptimisticSchema,
          finalized: FinalizedSchema,
          data: Schema.Array(Uint64Schema).check(Schema.isBetweenLength(64, 64)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdBuilderPendingWithdrawals: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: ConsensusVersionSchema.annotate({ jsonSchemaExamples: ['gloas'] }),
          execution_optimistic: ExecutionOptimisticSchema,
          finalized: FinalizedSchema,
          data: GloasBuilderPendingWithdrawalsSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconStatesStateIdBuilderPendingPayments: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: ConsensusVersionSchema.annotate({ jsonSchemaExamples: ['gloas'] }),
          execution_optimistic: ExecutionOptimisticSchema,
          finalized: FinalizedSchema,
          data: GloasBuilderPendingPaymentsSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconHeaders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slot: Schema.optionalKey(Uint64Schema),
          parent_root: Schema.optionalKey(RootSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          execution_optimistic: ExecutionOptimisticSchema,
          finalized: FinalizedSchema,
          data: Schema.Array(
            Schema.Struct({
              root: RootSchema,
              canonical: Schema.Boolean,
              header: Phase0SignedBeaconBlockHeaderSchema,
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconHeadersBlockId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          execution_optimistic: ExecutionOptimisticSchema,
          finalized: FinalizedSchema,
          data: Schema.Struct({
            root: RootSchema,
            canonical: Schema.Boolean,
            header: Phase0SignedBeaconBlockHeaderSchema,
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV2BeaconBlindedBlocks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcast_validation: Schema.optionalKey(BroadcastValidationSchema),
          body: Schema.Union([
            ElectraSignedBlindedBeaconBlockSchema,
            DenebSignedBlindedBeaconBlockSchema,
            CapellaSignedBlindedBeaconBlockSchema,
            BellatrixSignedBlindedBeaconBlockSchema,
            AltairSignedBeaconBlockSchema,
            Phase0SignedBeaconBlockSchema,
          ]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV2BeaconBlocks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcast_validation: Schema.optionalKey(BroadcastValidationSchema),
          body: Schema.Union([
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconExecutionPayloadBids: t.procedure
    .input(Schema.toStandardSchemaV1(GloasSignedExecutionPayloadBidSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconExecutionPayloadEnvelopes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcast_validation: Schema.optionalKey(BroadcastValidationSchema),
          body: Schema.Union([
            GloasSignedExecutionPayloadEnvelopeContentsSchema,
            GloasSignedExecutionPayloadEnvelopeSchema,
          ]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconExecutionPayloadEnvelopesBlockId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.Literal('gloas').annotate({ jsonSchemaExamples: ['gloas'] }),
          execution_optimistic: ExecutionOptimisticSchema,
          finalized: FinalizedSchema,
          data: GloasSignedExecutionPayloadEnvelopeSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconProposerPreferences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slot: Schema.optionalKey(Uint64Schema),
          dependent_root: Schema.optionalKey(RootSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.Literal('gloas').annotate({ jsonSchemaExamples: ['gloas'] }),
          data: Schema.Array(GloasSignedProposerPreferencesSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2BeaconBlocksBlockId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.Literals([
            'phase0',
            'altair',
            'bellatrix',
            'capella',
            'deneb',
            'electra',
            'fulu',
            'gloas',
          ]).annotate({ jsonSchemaExamples: ['gloas'] }),
          execution_optimistic: ExecutionOptimisticSchema,
          finalized: FinalizedSchema,
          data: Schema.Union([
            GloasSignedBeaconBlockSchema,
            ElectraSignedBeaconBlockSchema,
            DenebSignedBeaconBlockSchema,
            CapellaSignedBeaconBlockSchema,
            BellatrixSignedBeaconBlockSchema,
            AltairSignedBeaconBlockSchema,
            Phase0SignedBeaconBlockSchema,
          ]),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconBlocksBlockIdRoot: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          execution_optimistic: ExecutionOptimisticSchema,
          finalized: FinalizedSchema,
          data: Schema.Struct({
            root: RootSchema.annotate({
              description: 'HashTreeRoot of BeaconBlock/BeaconBlockHeader object',
            }),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2BeaconBlocksBlockIdAttestations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.Literals([
            'phase0',
            'altair',
            'bellatrix',
            'capella',
            'deneb',
            'electra',
            'fulu',
            'gloas',
          ]).annotate({ jsonSchemaExamples: ['gloas'] }),
          execution_optimistic: ExecutionOptimisticSchema,
          finalized: FinalizedSchema,
          data: Schema.Union([
            Schema.Array(GloasAttestationSchema),
            Schema.Array(ElectraAttestationSchema),
            Schema.Array(Phase0AttestationSchema),
          ]),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconBlobsBlockId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          block_id: Schema.String,
          versioned_hashes: Schema.optionalKey(
            Schema.Array(VersionedHashSchema).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          execution_optimistic: ExecutionOptimisticSchema,
          finalized: FinalizedSchema,
          data: BlobsSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1DebugBeaconDataColumnSidecarsBlockId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          block_id: Schema.String,
          indices: Schema.optionalKey(Schema.Array(Uint64Schema).check(Schema.isUnique())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.Literals(['fulu', 'gloas']).annotate({ jsonSchemaExamples: ['gloas'] }),
          execution_optimistic: ExecutionOptimisticSchema,
          finalized: FinalizedSchema,
          data: Schema.Union([GloasDataColumnSidecarsSchema, FuluDataColumnSidecarsSchema]),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconRewardsSyncCommitteeBlockId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          block_id: Schema.String,
          body: Schema.Array(
            Schema.String.annotate({
              description:
                'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
            }),
          ).check(Schema.isUnique()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          execution_optimistic: ExecutionOptimisticSchema,
          finalized: FinalizedSchema,
          data: SyncCommitteeRewardsSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconRewardsBlocksBlockId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          execution_optimistic: ExecutionOptimisticSchema,
          finalized: FinalizedSchema,
          data: BlockRewardsSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconRewardsAttestationsEpoch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          epoch: Uint64Schema,
          body: Schema.Array(
            Schema.String.annotate({
              description:
                'Either hex encoded public key (any bytes48 with 0x prefix) or validator index',
            }),
          ).check(Schema.isUnique()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          execution_optimistic: ExecutionOptimisticSchema,
          finalized: FinalizedSchema,
          data: AttestationsRewardsSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconBlindedBlocksBlockId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ block_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.Literals([
            'phase0',
            'altair',
            'bellatrix',
            'capella',
            'deneb',
            'electra',
            'fulu',
          ]).annotate({ jsonSchemaExamples: ['fulu'] }),
          execution_optimistic: ExecutionOptimisticSchema,
          finalized: FinalizedSchema,
          data: Schema.Union([
            ElectraSignedBlindedBeaconBlockSchema,
            DenebSignedBlindedBeaconBlockSchema,
            CapellaSignedBlindedBeaconBlockSchema,
            BellatrixSignedBlindedBeaconBlockSchema,
            AltairSignedBeaconBlockSchema,
            Phase0SignedBeaconBlockSchema,
          ]),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconLightClientBootstrapBlockRoot: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ block_root: RootSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: ConsensusVersionSchema,
          data: Schema.Union([
            GloasLightClientBootstrapSchema,
            ElectraLightClientBootstrapSchema,
            DenebLightClientBootstrapSchema,
            CapellaLightClientBootstrapSchema,
            AltairLightClientBootstrapSchema,
          ]),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconLightClientUpdates: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ start_period: Uint64Schema, count: Uint64Schema })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            version: ConsensusVersionSchema,
            data: Schema.Union([
              GloasLightClientUpdateSchema,
              ElectraLightClientUpdateSchema,
              DenebLightClientUpdateSchema,
              CapellaLightClientUpdateSchema,
              AltairLightClientUpdateSchema,
            ]),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconLightClientFinalityUpdate: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: ConsensusVersionSchema,
          data: Schema.Union([
            GloasLightClientFinalityUpdateSchema,
            ElectraLightClientFinalityUpdateSchema,
            DenebLightClientFinalityUpdateSchema,
            CapellaLightClientFinalityUpdateSchema,
            AltairLightClientFinalityUpdateSchema,
          ]),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconLightClientOptimisticUpdate: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: ConsensusVersionSchema,
          data: Schema.Union([
            GloasLightClientOptimisticUpdateSchema,
            ElectraLightClientOptimisticUpdateSchema,
            DenebLightClientOptimisticUpdateSchema,
            CapellaLightClientOptimisticUpdateSchema,
            AltairLightClientOptimisticUpdateSchema,
          ]),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2BeaconPoolAttestations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slot: Schema.optionalKey(Uint64Schema),
          committee_index: Schema.optionalKey(Uint64Schema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.Literals([
            'phase0',
            'altair',
            'bellatrix',
            'capella',
            'deneb',
            'electra',
            'fulu',
            'gloas',
          ]).annotate({ jsonSchemaExamples: ['gloas'] }),
          data: Schema.Union([
            Schema.Array(GloasAttestationSchema),
            Schema.Array(ElectraAttestationSchema),
            Schema.Array(Phase0AttestationSchema),
          ]),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV2BeaconPoolAttestations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Array(ElectraSingleAttestationSchema),
          Schema.Array(Phase0AttestationSchema),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconPoolPayloadAttestations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ slot: Schema.optionalKey(Uint64Schema) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.Literal('gloas').annotate({ jsonSchemaExamples: ['gloas'] }),
          data: Schema.Array(GloasPayloadAttestationSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconPoolPayloadAttestations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(GloasPayloadAttestationMessageSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2BeaconPoolAttesterSlashings: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.Literals([
            'phase0',
            'altair',
            'bellatrix',
            'capella',
            'deneb',
            'electra',
            'fulu',
            'gloas',
          ]).annotate({ jsonSchemaExamples: ['gloas'] }),
          data: Schema.Union([
            Schema.Array(GloasAttesterSlashingSchema),
            Schema.Array(ElectraAttesterSlashingSchema),
            Schema.Array(Phase0AttesterSlashingSchema),
          ]),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV2BeaconPoolAttesterSlashings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          GloasAttesterSlashingSchema,
          ElectraAttesterSlashingSchema,
          Phase0AttesterSlashingSchema,
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconPoolProposerSlashings: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.Array(Phase0ProposerSlashingSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconPoolProposerSlashings: t.procedure
    .input(Schema.toStandardSchemaV1(Phase0ProposerSlashingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconPoolSyncCommittees: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(AltairSyncCommitteeSignatureSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconPoolVoluntaryExits: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.Array(Phase0SignedVoluntaryExitSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconPoolVoluntaryExits: t.procedure
    .input(Schema.toStandardSchemaV1(Phase0SignedVoluntaryExitSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1BeaconPoolBlsToExecutionChanges: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.Array(CapellaSignedBLSToExecutionChangeSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1BeaconPoolBlsToExecutionChanges: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(CapellaSignedBLSToExecutionChangeSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2DebugBeaconStatesStateId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ state_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.Literals([
            'phase0',
            'altair',
            'bellatrix',
            'capella',
            'deneb',
            'electra',
            'fulu',
            'gloas',
          ]).annotate({ jsonSchemaExamples: ['gloas'] }),
          execution_optimistic: ExecutionOptimisticSchema,
          finalized: FinalizedSchema,
          data: Schema.Union([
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2DebugBeaconHeads: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Array(
            Schema.Struct({
              root: RootSchema,
              slot: Uint64Schema,
              execution_optimistic: ExecutionOptimisticSchema,
              payload_status: Schema.optionalKey(
                Schema.Literals(['empty', 'full']).annotate({
                  description:
                    '- `empty`: the node representing this block without its execution payload, even if the payload has been received.\n- `full`: the node representing this block with its execution payload.\n',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1DebugForkChoice: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          justified_checkpoint: CheckpointSchema,
          finalized_checkpoint: CheckpointSchema,
          fork_choice_nodes: Schema.Array(NodeSchema)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'Fork choice nodes' }),
          extra_data: Schema.optionalKey(ExtraDataSchema),
        }).annotate({ description: 'Debugging context of fork choice' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2DebugForkChoice: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Struct({
            justified_checkpoint: CheckpointSchema,
            finalized_checkpoint: CheckpointSchema,
            fork_choice_nodes: Schema.Array(NodeV2Schema).check(Schema.isMinLength(1)),
            extra_data: ExtraDataSchema,
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1NodeIdentity: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: NetworkIdentitySchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1NodePeers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.optionalKey(
            Schema.Array(PeerConnectionStateSchema).check(Schema.isUnique()),
          ),
          direction: Schema.optionalKey(
            Schema.Array(PeerConnectionDirectionSchema).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Array(PeerSchema),
          meta: Schema.Struct({
            count: Schema.Number.annotate({
              description: 'Total number of items',
              jsonSchemaExamples: [1],
            }),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1NodePeersPeerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ peer_id: PeerIdSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: PeerSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1NodePeerCount: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Struct({
            disconnected: Uint64Schema.annotate({ jsonSchemaExamples: ['12'] }),
            connecting: Uint64Schema.annotate({ jsonSchemaExamples: ['34'] }),
            connected: Uint64Schema.annotate({ jsonSchemaExamples: ['56'] }),
            disconnecting: Uint64Schema.annotate({ jsonSchemaExamples: ['5'] }),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1NodeVersion: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.Struct({ version: VersionSchema }) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2NodeVersion: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Struct({
            beacon_node: ClientVersionV1Schema,
            execution_client: Schema.optionalKey(ClientVersionV1Schema),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1NodeSyncing: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Struct({
            head_slot: Uint64Schema.annotate({ description: 'Head slot node is trying to reach' }),
            sync_distance: Uint64Schema.annotate({
              description: 'How many slots node needs to process to reach head. 0 if synced.',
            }),
            is_syncing: Schema.Boolean.annotate({
              description: 'Set to true if the node is syncing, false if the node is synced.',
            }),
            is_optimistic: Schema.Boolean.annotate({
              description: 'Set to true if the node is optimistically tracking head.',
            }),
            el_offline: Schema.Boolean.annotate({
              description: 'Set to true if the execution client is offline.',
            }),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1NodeHealth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          syncing_status: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(100),
              Schema.isLessThanOrEqualTo(599),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ConfigForkSchedule: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.Array(ForkSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ConfigSpec: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Struct({}).annotate({
            description:
              'Key value mapping of all constants, presets and configuration values for all known hard forks\nValues are returned with following format:\n  - any value starting with 0x in the spec is returned as a hex string\n  - numeric values are returned as a quoted integer\n',
            jsonSchemaExamples: [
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ConfigDepositContract: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Struct({
            chain_id: Uint64Schema.annotate({
              description: 'Id of Eth1 chain on which contract is deployed.',
              jsonSchemaExamples: ['1'],
            }),
            address: ExecutionAddressSchema.annotate({
              description: 'Hex encoded deposit contract address with 0x prefix',
              jsonSchemaExamples: ['0x00000000219ab540356cBB839Cbe05303d7705Fa'],
            }),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorDutiesAttesterEpoch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          epoch: Uint64Schema,
          body: Schema.Array(Uint64Schema).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dependent_root: DependentRootSchema,
          execution_optimistic: ExecutionOptimisticSchema,
          data: Schema.Array(AttesterDutySchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorDutiesProposerEpoch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ epoch: Uint64Schema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dependent_root: DependentRootSchema,
          execution_optimistic: ExecutionOptimisticSchema,
          data: Schema.Array(ProposerDutySchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2ValidatorDutiesProposerEpoch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ epoch: Uint64Schema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dependent_root: DependentRootSchema,
          execution_optimistic: ExecutionOptimisticSchema,
          data: Schema.Array(ProposerDutySchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorDutiesSyncEpoch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          epoch: Uint64Schema,
          body: Schema.Array(Uint64Schema).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          execution_optimistic: ExecutionOptimisticSchema,
          data: Schema.Array(AltairSyncDutySchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorDutiesPtcEpoch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          epoch: Uint64Schema,
          body: Schema.Array(Uint64Schema).check(Schema.isMinLength(1), Schema.isUnique()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dependent_root: DependentRootSchema,
          execution_optimistic: ExecutionOptimisticSchema,
          data: Schema.Array(PtcDutySchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV3ValidatorBlocksSlot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slot: Uint64Schema,
          randao_reveal: SignatureSchema,
          graffiti: Schema.optionalKey(GraffitiSchema),
          skip_randao_verification: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length === 0, {
                expected: 'a string of 0 characters',
              }),
            ),
          ),
          builder_boost_factor: Schema.optionalKey(Uint64Schema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.Literals([
            'phase0',
            'altair',
            'bellatrix',
            'capella',
            'deneb',
            'electra',
            'fulu',
          ]).annotate({ jsonSchemaExamples: ['fulu'] }),
          execution_payload_blinded: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          execution_payload_value: Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          consensus_block_value: Schema.String.annotate({ jsonSchemaExamples: ['12345'] }),
          data: Schema.Union([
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV4ValidatorBlocksSlot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slot: Uint64Schema,
          randao_reveal: SignatureSchema,
          graffiti: Schema.optionalKey(GraffitiSchema),
          skip_randao_verification: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length === 0, {
                expected: 'a string of 0 characters',
              }),
            ),
          ),
          include_payload: Schema.Boolean,
          min_bid: (() => {
            const M0 = Uint64Schema
            const M1 = Schema.Unknown.annotate({
              description:
                'Minimum total payment, in Gwei, accepted from a p2p bid. A bid whose `value` plus `execution_payment` is below this MUST be rejected.',
              jsonSchemaExamples: ['10000000'],
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          builder_boost_factor: (() => {
            const M0 = Uint64Schema
            const M1 = Schema.Unknown.annotate({
              description:
                "Percentage multiplier applied to a p2p bid, exactly as a `BuilderEntry`'s\n`builder_boost_factor` is applied to a bid from that entry: `0` prefers the local\npayload, `100` is profit maximization, and `2**64 - 1` prefers the bid, each unless\nan error or health check makes the preferred payload unviable.\n",
              jsonSchemaExamples: ['100'],
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          builders: Schema.Array(GloasBuilderEntrySchema)
            .check(Schema.isMaxLength(64))
            .annotate({
              description:
                'The builders to request bids from, one `BuilderEntry` each. Empty means request none, so only p2p bids are considered.',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.Literal('gloas').annotate({ jsonSchemaExamples: ['gloas'] }),
          consensus_block_value: Schema.String.annotate({
            description: 'Consensus rewards for this block in Wei',
            jsonSchemaExamples: ['12345'],
          }),
          execution_payload_value: Schema.String.annotate({
            description:
              'Execution payload value in Wei. The value of the local execution payload when\nself-building, or the total value of the builder bid when committing to one.\n',
            jsonSchemaExamples: ['12345'],
          }),
          execution_payload_included: Schema.Boolean.annotate({
            description:
              'Indicates whether the execution payload envelope is included in the response.\nWhen `true`, the `data` field contains a `BlockContents` object with the\nbeacon block, execution payload envelope, KZG proofs, and blobs. When `false`,\nthe `data` field contains only a `BeaconBlock`.\n',
            jsonSchemaExamples: [false],
          }),
          data: Schema.Union([GloasBeaconBlockSchema, GloasBlockContentsSchema]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorAttestationData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ slot: Uint64Schema, committee_index: Schema.optionalKey(Uint64Schema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: Phase0AttestationDataSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorPayloadAttestationData: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ slot: Uint64Schema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.Literal('gloas').annotate({ jsonSchemaExamples: ['gloas'] }),
          data: GloasPayloadAttestationDataSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV2ValidatorAggregateAttestation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attestation_data_root: RootSchema,
          slot: Uint64Schema,
          committee_index: Uint64Schema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.Literals([
            'phase0',
            'altair',
            'bellatrix',
            'capella',
            'deneb',
            'electra',
            'fulu',
            'gloas',
          ]).annotate({ jsonSchemaExamples: ['gloas'] }),
          data: Schema.Union([
            GloasAttestationSchema,
            ElectraAttestationSchema,
            Phase0AttestationSchema,
          ]),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV2ValidatorAggregateAndProofs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Array(GloasSignedAggregateAndProofSchema),
          Schema.Array(ElectraSignedAggregateAndProofSchema),
          Schema.Array(Phase0SignedAggregateAndProofSchema),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorBeaconCommitteeSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            validator_index: Uint64Schema,
            committee_index: Uint64Schema,
            committees_at_slot: Uint64Schema.annotate({
              description: 'Number of committees at the returned slot',
            }),
            slot: Uint64Schema.annotate({
              description: 'Should be slot at which validator is assigned to attest',
            }),
            is_aggregator: Schema.Boolean.annotate({
              description:
                'Signals to BN that a validator on the VC has been chosen for aggregator role.',
            }),
          }),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorSyncCommitteeSubscriptions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(AltairSyncCommitteeSubscriptionSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorBeaconCommitteeSelections: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(BeaconCommitteeSelectionSchema)))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.Array(BeaconCommitteeSelectionSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorSyncCommitteeContribution: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slot: Uint64Schema,
          subcommittee_index: Uint64Schema,
          beacon_block_root: RootSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: AltairSyncCommitteeContributionSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorSyncCommitteeSelections: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(SyncCommitteeSelectionSchema)))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.Array(SyncCommitteeSelectionSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorContributionAndProofs: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(AltairSignedContributionAndProofSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorPrepareBeaconProposer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({ validator_index: Uint64Schema, fee_recipient: ExecutionAddressSchema }),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorRegisterValidator: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(SignedValidatorRegistrationSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorProposerPreferences: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(GloasSignedProposerPreferencesSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorBuilderPreferences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Array(GloasBuilderPreferencesEntrySchema).check(Schema.isMaxLength(4096)),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorLivenessEpoch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          epoch: Uint64Schema,
          body: Schema.Array(Uint64Schema).check(Schema.isMinLength(1)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Array(Schema.Struct({ index: Uint64Schema, is_live: Schema.Boolean })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorExecutionPayloadEnvelopesSlotBeaconBlockRoot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ slot: Uint64Schema, beacon_block_root: RootSchema }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.Literal('gloas').annotate({ jsonSchemaExamples: ['gloas'] }),
          data: GloasExecutionPayloadEnvelopeSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1Events: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topics: Schema.Array(
            Schema.Literals([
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
          ).check(Schema.isUnique()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
