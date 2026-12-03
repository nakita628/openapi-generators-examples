import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ipfsRouter = t.router({
  postIpfsAdd: t.procedure
    .output(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Name of the file'),
          v.metadata({ examples: ['README.md'] }),
        ),
        ipfs_hash: v.pipe(
          v.string(),
          v.description('IPFS hash of the file'),
          v.metadata({ examples: ['QmZbHqiCxKEVX7QfijzJTkZiSi3WEVTcvANgNAWzDYgZDr'] }),
        ),
        size: v.pipe(
          v.string(),
          v.description('IPFS node size in Bytes'),
          v.metadata({ examples: ['125297'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpfsGatewayIPFSPath: t.procedure
    .input(v.object({ IPFS_path: v.pipe(v.string(), v.description('Path to the IPFS object')) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpfsPinAddIPFSPath: t.procedure
    .input(
      v.object({
        IPFS_path: v.pipe(v.string(), v.description('Path to the IPFS object')),
        filecoin: v.optional(v.boolean()),
      }),
    )
    .output(
      v.object({
        ipfs_hash: v.pipe(
          v.string(),
          v.description('IPFS hash of the pinned object'),
          v.metadata({ examples: ['QmPojRfAXYAXV92Dof7gtSgaVuxEk64xx9CKvprqu9VwA8'] }),
        ),
        state: v.pipe(
          v.picklist(['queued', 'pinned', 'unpinned', 'failed', 'gc']),
          v.description('State of the pin action'),
          v.metadata({ examples: ['queued'] }),
        ),
        filecoin: v.pipe(
          v.boolean(),
          v.description('Whether filecoin was used to pin the resource.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpfsPinList: t.procedure
    .input(
      v.object({
        count: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(21474836)), 1),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
      }),
    )
    .output(
      v.array(
        v.object({
          time_created: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Creation time of the IPFS object on our backends'),
            v.metadata({ examples: [1615551024] }),
          ),
          time_pinned: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Pin time of the IPFS object on our backends'),
            v.metadata({ examples: [1615551024] }),
          ),
          ipfs_hash: v.pipe(
            v.string(),
            v.description('IPFS hash of the pinned object'),
            v.metadata({ examples: ['QmdVMnULrY95mth2XkwjxDtMHvzuzmvUPTotKE1tgqKbCx'] }),
          ),
          size: v.pipe(
            v.string(),
            v.description('Size of the object in Bytes'),
            v.metadata({ examples: ['1615551024'] }),
          ),
          state: v.pipe(
            v.picklist(['queued', 'pinned', 'unpinned', 'failed', 'gc']),
            v.description(
              'State of the pinned object, which is `queued` when we are retriving object. If this\nis successful the state is changed to `pinned` or `failed` if not. The state `gc` means the\npinned item has been garbage collected due to account being over storage quota or after it has\nbeen moved to `unpinned` state by removing the object pin.\n',
            ),
            v.metadata({ examples: ['pinned'] }),
          ),
          filecoin: v.pipe(
            v.boolean(),
            v.description('Whether filecoin was used to pin the resource.'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpfsPinListIPFSPath: t.procedure
    .input(
      v.object({ IPFS_path: v.pipe(v.string(), v.description('The path to the IPFS object')) }),
    )
    .output(
      v.object({
        time_created: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Time of the creation of the IPFS object on our backends'),
          v.metadata({ examples: [1615551024] }),
        ),
        time_pinned: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Time of the pin of the IPFS object on our backends'),
          v.metadata({ examples: [1615551024] }),
        ),
        ipfs_hash: v.pipe(
          v.string(),
          v.description('IPFS hash of the pinned object'),
          v.metadata({ examples: ['QmdVMnULrY95mth2XkwjxDtMHvzuzmvUPTotKE1tgqKbCx'] }),
        ),
        size: v.pipe(
          v.string(),
          v.description('Size of the object in Bytes'),
          v.metadata({ examples: ['1615551024'] }),
        ),
        state: v.pipe(
          v.picklist(['queued', 'pinned', 'unpinned', 'failed', 'gc']),
          v.description(
            'State of the pinned object. We define 5 states: `queued`, `pinned`, `unpinned`, `failed`, `gc`.\nWhen the object is pending retrieval (i.e. after `/ipfs/pin/add/{IPFS_path}`), the state is `queued`.\nIf the object is already successfully retrieved, state is changed to `pinned` or `failed` otherwise.\nWhen object is unpinned (i.e. after `/ipfs/pin/remove/{IPFS_path}`) it is marked for garbage collection.\nState `gc` means that a previously `unpinned` item has been garbage collected due to account being over storage quota.\n',
          ),
          v.metadata({ examples: ['pinned'] }),
        ),
        filecoin: v.pipe(
          v.boolean(),
          v.description('Whether filecoin was used to pin the resource.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpfsPinRemoveIPFSPath: t.procedure
    .input(
      v.object({ IPFS_path: v.pipe(v.string(), v.description('The path to the IPFS object')) }),
    )
    .output(
      v.object({
        ipfs_hash: v.pipe(
          v.string(),
          v.description('IPFS hash of the pinned object'),
          v.metadata({ examples: ['QmPojRfAXYAXV92Dof7gtSgaVuxEk64xx9CKvprqu9VwA8'] }),
        ),
        state: v.pipe(
          v.picklist(['queued', 'pinned', 'unpinned', 'failed', 'gc']),
          v.description('State of the pin action'),
          v.metadata({ examples: ['unpinned'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
