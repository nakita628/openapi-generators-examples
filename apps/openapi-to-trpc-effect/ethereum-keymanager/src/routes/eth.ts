import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  BuilderConfigSchema,
  BuilderEntrySchema,
  EthAddressSchema,
  FeeRecipientSchema,
  GasLimitSchema,
  GraffitiSchema,
  ImportRemoteSignerDefinitionSchema,
  KeystoreSchema,
  PubkeySchema,
  SignedVoluntaryExitSchema,
  SignerDefinitionSchema,
  SlashingProtectionDataSchema,
  Uint64Schema,
} from '../components'

const t = initTRPC.create()

export const ethRouter = t.router({
  getEthV1Keystores: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Array(
            Schema.Struct({
              validating_pubkey: PubkeySchema,
              derivation_path: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The derivation path (if present in the imported keystore).',
                  jsonSchemaExamples: ['m/12381/3600/0/0/0'],
                }),
              ),
              readonly: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'The key associated with this pubkey cannot be deleted from the API',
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
  postEthV1Keystores: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keystores: Schema.Array(KeystoreSchema).annotate({
            description: 'JSON-encoded keystore files generated with the Launchpad.',
          }),
          passwords: Schema.Array(
            Schema.String.annotate({ jsonSchemaExamples: ['ABCDEFGH01234567ABCDEFGH01234567'] }),
          ).annotate({
            description:
              'Passwords to unlock imported keystore files. `passwords[i]` must unlock `keystores[i]`.',
          }),
          slashing_protection: Schema.optionalKey(SlashingProtectionDataSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Array(
            Schema.Struct({
              status: Schema.Literals(['imported', 'duplicate', 'error']).annotate({
                description:
                  "- imported: Keystore successfully decrypted and imported to keymanager permanent storage\n- duplicate: Keystore's pubkey is already known to the keymanager\n- error: Any other status different to the above: decrypting error, I/O errors, etc.\n",
                jsonSchemaExamples: ['imported'],
              }),
              message: Schema.optionalKey(
                Schema.String.annotate({ description: 'error message if status == error' }),
              ),
            }),
          ).annotate({
            description:
              'Status result of each `request.keystores` with same length and order of `request.keystores`',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEthV1Keystores: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pubkeys: Schema.Array(PubkeySchema).annotate({
            description: 'List of public keys to delete.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Array(
            Schema.Struct({
              status: Schema.Literals(['deleted', 'not_active', 'not_found', 'error']).annotate({
                description:
                  "- deleted: key was active and removed\n- not_active: slashing protection data returned but key was not active\n- not_found: key was not found to be removed, and no slashing data can be returned\n- error: unexpected condition meant the key could not be removed (the key was actually found, but we couldn't stop using it) - this would be a sign that making it active elsewhere would almost certainly cause you headaches / slashing conditions etc.\n",
                jsonSchemaExamples: ['deleted'],
              }),
              message: Schema.optionalKey(
                Schema.String.annotate({ description: 'error message if status == error' }),
              ),
            }),
          ).annotate({
            description: 'Deletion status of all keys in `request.pubkeys` in the same order.',
          }),
          slashing_protection: SlashingProtectionDataSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1Remotekeys: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.Array(SignerDefinitionSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1Remotekeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ remote_keys: Schema.Array(ImportRemoteSignerDefinitionSchema) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Array(
            Schema.Struct({
              status: Schema.Literals(['imported', 'duplicate', 'error']).annotate({
                description:
                  "- imported: Remote key successfully imported to validator client permanent storage\n- duplicate: Remote key's pubkey is already known to the validator client\n- error: Any other status different to the above: I/O errors, etc.\n",
                jsonSchemaExamples: ['imported'],
              }),
              message: Schema.optionalKey(
                Schema.String.annotate({ description: 'error message if status == error' }),
              ),
            }),
          ).annotate({
            description:
              'Status result of each `request.remote_keys` with same length and order of `request.remote_keys`',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEthV1Remotekeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pubkeys: Schema.Array(PubkeySchema).annotate({
            description: 'List of public keys to delete.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Array(
            Schema.Struct({
              status: Schema.Literals(['deleted', 'not_found', 'error']).annotate({
                description:
                  "- deleted: key was active and removed\n- not_found: key was not found to be removed\n- error: unexpected condition meant the key could not be removed (the key was actually found,\n  but we couldn't stop using it) - this would be a sign that making it active elsewhere would\n  almost certainly cause you headaches / slashing conditions etc.\n",
                jsonSchemaExamples: ['deleted'],
              }),
              message: Schema.optionalKey(
                Schema.String.annotate({ description: 'error message if status == error' }),
              ),
            }),
          ).annotate({
            description: 'Deletion status of all keys in `request.pubkeys` in the same order.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorPubkeyBuilderConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pubkey: PubkeySchema })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: BuilderConfigSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorPubkeyBuilderConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pubkey: PubkeySchema,
          min_bid: Schema.optionalKey(
            (() => {
              const M0 = Uint64Schema
              const M1 = Schema.Unknown.annotate({
                description:
                  "This key's default `min_bid`, in Gwei. Applies to any entry that omits its own, and to\np2p bids.\n",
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
          ),
          builder_boost_factor: Schema.optionalKey(
            (() => {
              const M0 = Uint64Schema
              const M1 = Schema.Unknown.annotate({
                description:
                  "This key's default `builder_boost_factor`. Applies to any entry that omits its own, and\nto p2p bids.\n\n* `0`: prefer the local payload unless an error makes it unviable.\n* `100`: profit maximization; choose whichever pays more.\n* `2**64 - 1`: prefer the bid unless an error or health check makes it unviable.\n",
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
          ),
          builders: Schema.optionalKey(
            Schema.Array(BuilderEntrySchema)
              .check(Schema.isMaxLength(64))
              .annotate({
                description:
                  "The builders this key sources bids from, replacing any the validator client is configured\nwith. Omit this field to use the validator client's builders instead. Send an empty array to\nuse none, so no bid is requested from any builder and p2p bids remain this key's only\nsource.\n",
              }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEthV1ValidatorPubkeyBuilderConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pubkey: PubkeySchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorPubkeyFeerecipient: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pubkey: PubkeySchema })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: FeeRecipientSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorPubkeyFeerecipient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ pubkey: PubkeySchema, ethaddress: EthAddressSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEthV1ValidatorPubkeyFeerecipient: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pubkey: PubkeySchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorPubkeyGasLimit: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pubkey: PubkeySchema })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: GasLimitSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorPubkeyGasLimit: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ pubkey: PubkeySchema, gas_limit: Uint64Schema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEthV1ValidatorPubkeyGasLimit: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pubkey: PubkeySchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorPubkeyGraffiti: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pubkey: PubkeySchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Struct({
            pubkey: Schema.optionalKey(PubkeySchema),
            graffiti: GraffitiSchema,
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorPubkeyGraffiti: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ pubkey: PubkeySchema, graffiti: GraffitiSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEthV1ValidatorPubkeyGraffiti: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pubkey: PubkeySchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorPubkeyVoluntaryExit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ pubkey: PubkeySchema, epoch: Schema.optionalKey(Uint64Schema) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: SignedVoluntaryExitSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
