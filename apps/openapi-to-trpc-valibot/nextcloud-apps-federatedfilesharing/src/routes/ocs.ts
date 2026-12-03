import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OCSMetaSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  postOcsV2PhpCloudShares: t.procedure
    .input(
      v.object({
        remote: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Address of the remote'),
        ),
        token: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Shared secret between servers'),
        ),
        name: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Name of the shared resource'),
        ),
        owner: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Display name of the receiver'),
        ),
        sharedBy: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Display name of the sender'),
        ),
        shareWith: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('ID of the user that receives the share'),
        ),
        remoteId: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('ID of the remote'),
        ),
        sharedByFederatedId: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Federated ID of the sender'),
        ),
        ownerFederatedId: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Federated ID of the receiver'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudSharesIdReshare: t.procedure
    .input(
      v.object({
        id: v.string(),
        token: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Shared secret between servers'),
        ),
        shareWith: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('ID of the user that receives the share'),
        ),
        remoteId: v.pipe(
          v.optional(
            v.nullable(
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
            ),
            0n,
          ),
          v.description('ID of the remote'),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({ token: v.string(), remoteId: v.string() }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudSharesIdPermissions: t.procedure
    .input(
      v.object({
        id: v.string(),
        token: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Shared secret between servers'),
        ),
        permissions: v.pipe(
          v.optional(
            v.nullable(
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
            ),
            null,
          ),
          v.description('New permissions'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudSharesIdAccept: t.procedure
    .input(
      v.object({
        id: v.string(),
        token: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Shared secret between servers'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudSharesIdDecline: t.procedure
    .input(
      v.object({
        id: v.string(),
        token: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Shared secret between servers'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudSharesIdUnshare: t.procedure
    .input(
      v.object({
        id: v.string(),
        token: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Shared secret between servers'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudSharesIdRevoke: t.procedure
    .input(
      v.object({
        id: v.string(),
        token: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Shared secret between servers'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudSharesIdMove: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        token: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Shared secret between servers'),
        ),
        remote: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Address of the remote'),
        ),
        remote_id: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('ID of the remote'),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({ remote: v.string(), owner: v.string() }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
