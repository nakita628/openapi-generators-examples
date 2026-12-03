import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        data: z.array(
          z.object({
            validating_pubkey: PubkeySchema,
            derivation_path: z
              .string()
              .meta({
                description: 'The derivation path (if present in the imported keystore).',
                examples: ['m/12381/3600/0/0/0'],
              })
              .exactOptional(),
            readonly: z
              .boolean()
              .meta({
                description: 'The key associated with this pubkey cannot be deleted from the API',
              })
              .exactOptional(),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1Keystores: t.procedure
    .input(
      z.object({
        keystores: z
          .array(KeystoreSchema)
          .meta({ description: 'JSON-encoded keystore files generated with the Launchpad.' }),
        passwords: z
          .array(z.string().meta({ examples: ['ABCDEFGH01234567ABCDEFGH01234567'] }))
          .meta({
            description:
              'Passwords to unlock imported keystore files. `passwords[i]` must unlock `keystores[i]`.',
          }),
        slashing_protection: SlashingProtectionDataSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .array(
            z.object({
              status: z
                .enum(['imported', 'duplicate', 'error'])
                .meta({
                  description:
                    "- imported: Keystore successfully decrypted and imported to keymanager permanent storage\n- duplicate: Keystore's pubkey is already known to the keymanager\n- error: Any other status different to the above: decrypting error, I/O errors, etc.\n",
                  examples: ['imported'],
                }),
              message: z
                .string()
                .meta({ description: 'error message if status == error' })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Status result of each `request.keystores` with same length and order of `request.keystores`',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEthV1Keystores: t.procedure
    .input(
      z.object({
        pubkeys: z.array(PubkeySchema).meta({ description: 'List of public keys to delete.' }),
      }),
    )
    .output(
      z.object({
        data: z
          .array(
            z.object({
              status: z
                .enum(['deleted', 'not_active', 'not_found', 'error'])
                .meta({
                  description:
                    "- deleted: key was active and removed\n- not_active: slashing protection data returned but key was not active\n- not_found: key was not found to be removed, and no slashing data can be returned\n- error: unexpected condition meant the key could not be removed (the key was actually found, but we couldn't stop using it) - this would be a sign that making it active elsewhere would almost certainly cause you headaches / slashing conditions etc.\n",
                  examples: ['deleted'],
                }),
              message: z
                .string()
                .meta({ description: 'error message if status == error' })
                .exactOptional(),
            }),
          )
          .meta({
            description: 'Deletion status of all keys in `request.pubkeys` in the same order.',
          }),
        slashing_protection: SlashingProtectionDataSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1Remotekeys: t.procedure
    .output(z.object({ data: z.array(SignerDefinitionSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1Remotekeys: t.procedure
    .input(z.object({ remote_keys: z.array(ImportRemoteSignerDefinitionSchema) }))
    .output(
      z.object({
        data: z
          .array(
            z.object({
              status: z
                .enum(['imported', 'duplicate', 'error'])
                .meta({
                  description:
                    "- imported: Remote key successfully imported to validator client permanent storage\n- duplicate: Remote key's pubkey is already known to the validator client\n- error: Any other status different to the above: I/O errors, etc.\n",
                  examples: ['imported'],
                }),
              message: z
                .string()
                .meta({ description: 'error message if status == error' })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Status result of each `request.remote_keys` with same length and order of `request.remote_keys`',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEthV1Remotekeys: t.procedure
    .input(
      z.object({
        pubkeys: z.array(PubkeySchema).meta({ description: 'List of public keys to delete.' }),
      }),
    )
    .output(
      z.object({
        data: z
          .array(
            z.object({
              status: z
                .enum(['deleted', 'not_found', 'error'])
                .meta({
                  description:
                    "- deleted: key was active and removed\n- not_found: key was not found to be removed\n- error: unexpected condition meant the key could not be removed (the key was actually found,\n  but we couldn't stop using it) - this would be a sign that making it active elsewhere would\n  almost certainly cause you headaches / slashing conditions etc.\n",
                  examples: ['deleted'],
                }),
              message: z
                .string()
                .meta({ description: 'error message if status == error' })
                .exactOptional(),
            }),
          )
          .meta({
            description: 'Deletion status of all keys in `request.pubkeys` in the same order.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorPubkeyBuilderConfig: t.procedure
    .input(z.object({ pubkey: PubkeySchema }))
    .output(z.object({ data: BuilderConfigSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorPubkeyBuilderConfig: t.procedure
    .input(
      z.object({
        pubkey: PubkeySchema,
        min_bid: z
          .intersection(
            Uint64Schema,
            z
              .any()
              .meta({
                description:
                  "This key's default `min_bid`, in Gwei. Applies to any entry that omits its own, and to\np2p bids.\n",
                examples: ['10000000'],
              }),
          )
          .exactOptional(),
        builder_boost_factor: z
          .intersection(
            Uint64Schema,
            z
              .any()
              .meta({
                description:
                  "This key's default `builder_boost_factor`. Applies to any entry that omits its own, and\nto p2p bids.\n\n* `0`: prefer the local payload unless an error makes it unviable.\n* `100`: profit maximization; choose whichever pays more.\n* `2**64 - 1`: prefer the bid unless an error or health check makes it unviable.\n",
                examples: ['100'],
              }),
          )
          .exactOptional(),
        builders: z
          .array(BuilderEntrySchema)
          .max(64)
          .meta({
            description:
              "The builders this key sources bids from, replacing any the validator client is configured\nwith. Omit this field to use the validator client's builders instead. Send an empty array to\nuse none, so no bid is requested from any builder and p2p bids remain this key's only\nsource.\n",
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEthV1ValidatorPubkeyBuilderConfig: t.procedure
    .input(z.object({ pubkey: PubkeySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorPubkeyFeerecipient: t.procedure
    .input(z.object({ pubkey: PubkeySchema }))
    .output(z.object({ data: FeeRecipientSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorPubkeyFeerecipient: t.procedure
    .input(z.object({ pubkey: PubkeySchema, ethaddress: EthAddressSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEthV1ValidatorPubkeyFeerecipient: t.procedure
    .input(z.object({ pubkey: PubkeySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorPubkeyGasLimit: t.procedure
    .input(z.object({ pubkey: PubkeySchema }))
    .output(z.object({ data: GasLimitSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorPubkeyGasLimit: t.procedure
    .input(z.object({ pubkey: PubkeySchema, gas_limit: Uint64Schema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEthV1ValidatorPubkeyGasLimit: t.procedure
    .input(z.object({ pubkey: PubkeySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEthV1ValidatorPubkeyGraffiti: t.procedure
    .input(z.object({ pubkey: PubkeySchema }))
    .output(
      z.object({
        data: z.object({ pubkey: PubkeySchema.exactOptional(), graffiti: GraffitiSchema }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorPubkeyGraffiti: t.procedure
    .input(z.object({ pubkey: PubkeySchema, graffiti: GraffitiSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEthV1ValidatorPubkeyGraffiti: t.procedure
    .input(z.object({ pubkey: PubkeySchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEthV1ValidatorPubkeyVoluntaryExit: t.procedure
    .input(z.object({ pubkey: PubkeySchema, epoch: Uint64Schema.exactOptional() }))
    .output(z.object({ data: SignedVoluntaryExitSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
