import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        data: v.array(
          v.object({
            validating_pubkey: PubkeySchema,
            derivation_path: v.optional(
              v.pipe(
                v.string(),
                v.description('The derivation path (if present in the imported keystore).'),
                v.metadata({ examples: ['m/12381/3600/0/0/0'] }),
              ),
            ),
            readonly: v.optional(
              v.pipe(
                v.boolean(),
                v.description('The key associated with this pubkey cannot be deleted from the API'),
              ),
            ),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1Keystores: t.procedure
    .input(
      v.object({
        keystores: v.pipe(
          v.array(KeystoreSchema),
          v.description('JSON-encoded keystore files generated with the Launchpad.'),
        ),
        passwords: v.pipe(
          v.array(
            v.pipe(v.string(), v.metadata({ examples: ['ABCDEFGH01234567ABCDEFGH01234567'] })),
          ),
          v.description(
            'Passwords to unlock imported keystore files. `passwords[i]` must unlock `keystores[i]`.',
          ),
        ),
        slashing_protection: v.optional(SlashingProtectionDataSchema),
      }),
    )
    .output(
      v.object({
        data: v.pipe(
          v.array(
            v.object({
              status: v.pipe(
                v.picklist(['imported', 'duplicate', 'error']),
                v.description(
                  "- imported: Keystore successfully decrypted and imported to keymanager permanent storage\n- duplicate: Keystore's pubkey is already known to the keymanager\n- error: Any other status different to the above: decrypting error, I/O errors, etc.\n",
                ),
                v.metadata({ examples: ['imported'] }),
              ),
              message: v.optional(
                v.pipe(v.string(), v.description('error message if status == error')),
              ),
            }),
          ),
          v.description(
            'Status result of each `request.keystores` with same length and order of `request.keystores`',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEthV1Keystores: t.procedure
    .input(
      v.object({
        pubkeys: v.pipe(v.array(PubkeySchema), v.description('List of public keys to delete.')),
      }),
    )
    .output(
      v.object({
        data: v.pipe(
          v.array(
            v.object({
              status: v.pipe(
                v.picklist(['deleted', 'not_active', 'not_found', 'error']),
                v.description(
                  "- deleted: key was active and removed\n- not_active: slashing protection data returned but key was not active\n- not_found: key was not found to be removed, and no slashing data can be returned\n- error: unexpected condition meant the key could not be removed (the key was actually found, but we couldn't stop using it) - this would be a sign that making it active elsewhere would almost certainly cause you headaches / slashing conditions etc.\n",
                ),
                v.metadata({ examples: ['deleted'] }),
              ),
              message: v.optional(
                v.pipe(v.string(), v.description('error message if status == error')),
              ),
            }),
          ),
          v.description('Deletion status of all keys in `request.pubkeys` in the same order.'),
        ),
        slashing_protection: SlashingProtectionDataSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1Remotekeys: t.procedure
    .output(v.object({ data: v.array(SignerDefinitionSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1Remotekeys: t.procedure
    .input(v.object({ remote_keys: v.array(ImportRemoteSignerDefinitionSchema) }))
    .output(
      v.object({
        data: v.pipe(
          v.array(
            v.object({
              status: v.pipe(
                v.picklist(['imported', 'duplicate', 'error']),
                v.description(
                  "- imported: Remote key successfully imported to validator client permanent storage\n- duplicate: Remote key's pubkey is already known to the validator client\n- error: Any other status different to the above: I/O errors, etc.\n",
                ),
                v.metadata({ examples: ['imported'] }),
              ),
              message: v.optional(
                v.pipe(v.string(), v.description('error message if status == error')),
              ),
            }),
          ),
          v.description(
            'Status result of each `request.remote_keys` with same length and order of `request.remote_keys`',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEthV1Remotekeys: t.procedure
    .input(
      v.object({
        pubkeys: v.pipe(v.array(PubkeySchema), v.description('List of public keys to delete.')),
      }),
    )
    .output(
      v.object({
        data: v.pipe(
          v.array(
            v.object({
              status: v.pipe(
                v.picklist(['deleted', 'not_found', 'error']),
                v.description(
                  "- deleted: key was active and removed\n- not_found: key was not found to be removed\n- error: unexpected condition meant the key could not be removed (the key was actually found,\n  but we couldn't stop using it) - this would be a sign that making it active elsewhere would\n  almost certainly cause you headaches / slashing conditions etc.\n",
                ),
                v.metadata({ examples: ['deleted'] }),
              ),
              message: v.optional(
                v.pipe(v.string(), v.description('error message if status == error')),
              ),
            }),
          ),
          v.description('Deletion status of all keys in `request.pubkeys` in the same order.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorPubkeyBuilderConfig: t.procedure
    .input(v.object({ pubkey: PubkeySchema }))
    .output(v.object({ data: BuilderConfigSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorPubkeyBuilderConfig: t.procedure
    .input(
      v.object({
        pubkey: PubkeySchema,
        min_bid: v.optional(
          v.intersect([
            Uint64Schema,
            v.pipe(
              v.any(),
              v.description(
                "This key's default `min_bid`, in Gwei. Applies to any entry that omits its own, and to\np2p bids.\n",
              ),
              v.metadata({ examples: ['10000000'] }),
            ),
          ]),
        ),
        builder_boost_factor: v.optional(
          v.intersect([
            Uint64Schema,
            v.pipe(
              v.any(),
              v.description(
                "This key's default `builder_boost_factor`. Applies to any entry that omits its own, and\nto p2p bids.\n\n* `0`: prefer the local payload unless an error makes it unviable.\n* `100`: profit maximization; choose whichever pays more.\n* `2**64 - 1`: prefer the bid unless an error or health check makes it unviable.\n",
              ),
              v.metadata({ examples: ['100'] }),
            ),
          ]),
        ),
        builders: v.optional(
          v.pipe(
            v.pipe(v.array(BuilderEntrySchema), v.maxLength(64)),
            v.description(
              "The builders this key sources bids from, replacing any the validator client is configured\nwith. Omit this field to use the validator client's builders instead. Send an empty array to\nuse none, so no bid is requested from any builder and p2p bids remain this key's only\nsource.\n",
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEthV1ValidatorPubkeyBuilderConfig: t.procedure
    .input(v.object({ pubkey: PubkeySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorPubkeyFeerecipient: t.procedure
    .input(v.object({ pubkey: PubkeySchema }))
    .output(v.object({ data: FeeRecipientSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorPubkeyFeerecipient: t.procedure
    .input(v.object({ pubkey: PubkeySchema, ethaddress: EthAddressSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEthV1ValidatorPubkeyFeerecipient: t.procedure
    .input(v.object({ pubkey: PubkeySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorPubkeyGasLimit: t.procedure
    .input(v.object({ pubkey: PubkeySchema }))
    .output(v.object({ data: GasLimitSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorPubkeyGasLimit: t.procedure
    .input(v.object({ pubkey: PubkeySchema, gas_limit: Uint64Schema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEthV1ValidatorPubkeyGasLimit: t.procedure
    .input(v.object({ pubkey: PubkeySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorPubkeyGraffiti: t.procedure
    .input(v.object({ pubkey: PubkeySchema }))
    .output(
      v.object({ data: v.object({ pubkey: v.optional(PubkeySchema), graffiti: GraffitiSchema }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorPubkeyGraffiti: t.procedure
    .input(v.object({ pubkey: PubkeySchema, graffiti: GraffitiSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEthV1ValidatorPubkeyGraffiti: t.procedure
    .input(v.object({ pubkey: PubkeySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorPubkeyVoluntaryExit: t.procedure
    .input(v.object({ pubkey: PubkeySchema, epoch: v.optional(Uint64Schema) }))
    .output(v.object({ data: SignedVoluntaryExitSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
