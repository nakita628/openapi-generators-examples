import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OCSMetaSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  postOcsV2PhpCloudShares: t.procedure
    .input(
      z.object({
        remote: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Address of the remote' })
          .exactOptional(),
        token: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Shared secret between servers' })
          .exactOptional(),
        name: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Name of the shared resource' })
          .exactOptional(),
        owner: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Display name of the receiver' })
          .exactOptional(),
        sharedBy: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Display name of the sender' })
          .exactOptional(),
        shareWith: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'ID of the user that receives the share' })
          .exactOptional(),
        remoteId: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'ID of the remote' })
          .exactOptional(),
        sharedByFederatedId: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Federated ID of the sender' })
          .exactOptional(),
        ownerFederatedId: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Federated ID of the receiver' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudSharesIdReshare: t.procedure
    .input(
      z.object({
        id: z.string(),
        token: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Shared secret between servers' })
          .exactOptional(),
        shareWith: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'ID of the user that receives the share' })
          .exactOptional(),
        remoteId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .default(0n)
          .meta({ description: 'ID of the remote' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({ token: z.string(), remoteId: z.string() }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudSharesIdPermissions: t.procedure
    .input(
      z.object({
        id: z.string(),
        token: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Shared secret between servers' })
          .exactOptional(),
        permissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .default(null)
          .meta({ description: 'New permissions' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudSharesIdAccept: t.procedure
    .input(
      z.object({
        id: z.string(),
        token: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Shared secret between servers' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudSharesIdDecline: t.procedure
    .input(
      z.object({
        id: z.string(),
        token: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Shared secret between servers' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudSharesIdUnshare: t.procedure
    .input(
      z.object({
        id: z.string(),
        token: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Shared secret between servers' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudSharesIdRevoke: t.procedure
    .input(
      z.object({
        id: z.string(),
        token: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Shared secret between servers' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudSharesIdMove: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        token: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Shared secret between servers' })
          .exactOptional(),
        remote: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Address of the remote' })
          .exactOptional(),
        remote_id: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'ID of the remote' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({ remote: z.string(), owner: z.string() }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
