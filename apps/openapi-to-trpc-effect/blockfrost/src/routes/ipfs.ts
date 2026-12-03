import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const ipfsRouter = t.router({
  postIpfsAdd: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'Name of the file',
            jsonSchemaExamples: ['README.md'],
          }),
          ipfs_hash: Schema.String.annotate({
            description: 'IPFS hash of the file',
            jsonSchemaExamples: ['QmZbHqiCxKEVX7QfijzJTkZiSi3WEVTcvANgNAWzDYgZDr'],
          }),
          size: Schema.String.annotate({
            description: 'IPFS node size in Bytes',
            jsonSchemaExamples: ['125297'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpfsGatewayIPFSPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          IPFS_path: Schema.String.annotate({ description: 'Path to the IPFS object' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpfsPinAddIPFSPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          IPFS_path: Schema.String.annotate({ description: 'Path to the IPFS object' }),
          filecoin: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ipfs_hash: Schema.String.annotate({
            description: 'IPFS hash of the pinned object',
            jsonSchemaExamples: ['QmPojRfAXYAXV92Dof7gtSgaVuxEk64xx9CKvprqu9VwA8'],
          }),
          state: Schema.Literals(['queued', 'pinned', 'unpinned', 'failed', 'gc']).annotate({
            description: 'State of the pin action',
            jsonSchemaExamples: ['queued'],
          }),
          filecoin: Schema.Boolean.annotate({
            description: 'Whether filecoin was used to pin the resource.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpfsPinList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(21474836),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('asc')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            time_created: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Creation time of the IPFS object on our backends',
              jsonSchemaExamples: [1615551024],
            }),
            time_pinned: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Pin time of the IPFS object on our backends',
              jsonSchemaExamples: [1615551024],
            }),
            ipfs_hash: Schema.String.annotate({
              description: 'IPFS hash of the pinned object',
              jsonSchemaExamples: ['QmdVMnULrY95mth2XkwjxDtMHvzuzmvUPTotKE1tgqKbCx'],
            }),
            size: Schema.String.annotate({
              description: 'Size of the object in Bytes',
              jsonSchemaExamples: ['1615551024'],
            }),
            state: Schema.Literals(['queued', 'pinned', 'unpinned', 'failed', 'gc']).annotate({
              description:
                'State of the pinned object, which is `queued` when we are retriving object. If this\nis successful the state is changed to `pinned` or `failed` if not. The state `gc` means the\npinned item has been garbage collected due to account being over storage quota or after it has\nbeen moved to `unpinned` state by removing the object pin.\n',
              jsonSchemaExamples: ['pinned'],
            }),
            filecoin: Schema.Boolean.annotate({
              description: 'Whether filecoin was used to pin the resource.',
            }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpfsPinListIPFSPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          IPFS_path: Schema.String.annotate({ description: 'The path to the IPFS object' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          time_created: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Time of the creation of the IPFS object on our backends',
            jsonSchemaExamples: [1615551024],
          }),
          time_pinned: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Time of the pin of the IPFS object on our backends',
            jsonSchemaExamples: [1615551024],
          }),
          ipfs_hash: Schema.String.annotate({
            description: 'IPFS hash of the pinned object',
            jsonSchemaExamples: ['QmdVMnULrY95mth2XkwjxDtMHvzuzmvUPTotKE1tgqKbCx'],
          }),
          size: Schema.String.annotate({
            description: 'Size of the object in Bytes',
            jsonSchemaExamples: ['1615551024'],
          }),
          state: Schema.Literals(['queued', 'pinned', 'unpinned', 'failed', 'gc']).annotate({
            description:
              'State of the pinned object. We define 5 states: `queued`, `pinned`, `unpinned`, `failed`, `gc`.\nWhen the object is pending retrieval (i.e. after `/ipfs/pin/add/{IPFS_path}`), the state is `queued`.\nIf the object is already successfully retrieved, state is changed to `pinned` or `failed` otherwise.\nWhen object is unpinned (i.e. after `/ipfs/pin/remove/{IPFS_path}`) it is marked for garbage collection.\nState `gc` means that a previously `unpinned` item has been garbage collected due to account being over storage quota.\n',
            jsonSchemaExamples: ['pinned'],
          }),
          filecoin: Schema.Boolean.annotate({
            description: 'Whether filecoin was used to pin the resource.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpfsPinRemoveIPFSPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          IPFS_path: Schema.String.annotate({ description: 'The path to the IPFS object' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ipfs_hash: Schema.String.annotate({
            description: 'IPFS hash of the pinned object',
            jsonSchemaExamples: ['QmPojRfAXYAXV92Dof7gtSgaVuxEk64xx9CKvprqu9VwA8'],
          }),
          state: Schema.Literals(['queued', 'pinned', 'unpinned', 'failed', 'gc']).annotate({
            description: 'State of the pin action',
            jsonSchemaExamples: ['unpinned'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
