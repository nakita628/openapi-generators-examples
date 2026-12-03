import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ipfsRouter = t.router({
  postIpfsAdd: t.procedure
    .output(
      z.object({
        name: z.string().meta({ description: 'Name of the file', examples: ['README.md'] }),
        ipfs_hash: z
          .string()
          .meta({
            description: 'IPFS hash of the file',
            examples: ['QmZbHqiCxKEVX7QfijzJTkZiSi3WEVTcvANgNAWzDYgZDr'],
          }),
        size: z.string().meta({ description: 'IPFS node size in Bytes', examples: ['125297'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpfsGatewayIPFSPath: t.procedure
    .input(z.object({ IPFS_path: z.string().meta({ description: 'Path to the IPFS object' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpfsPinAddIPFSPath: t.procedure
    .input(
      z.object({
        IPFS_path: z.string().meta({ description: 'Path to the IPFS object' }),
        filecoin: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.object({
        ipfs_hash: z
          .string()
          .meta({
            description: 'IPFS hash of the pinned object',
            examples: ['QmPojRfAXYAXV92Dof7gtSgaVuxEk64xx9CKvprqu9VwA8'],
          }),
        state: z
          .enum(['queued', 'pinned', 'unpinned', 'failed', 'gc'])
          .meta({ description: 'State of the pin action', examples: ['queued'] }),
        filecoin: z
          .boolean()
          .meta({ description: 'Whether filecoin was used to pin the resource.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpfsPinList: t.procedure
    .input(
      z.object({
        count: z.int().min(1).max(100).default(100).exactOptional(),
        page: z.int().min(1).max(21474836).default(1).exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          time_created: z
            .int()
            .meta({
              description: 'Creation time of the IPFS object on our backends',
              examples: [1615551024],
            }),
          time_pinned: z
            .int()
            .meta({
              description: 'Pin time of the IPFS object on our backends',
              examples: [1615551024],
            }),
          ipfs_hash: z
            .string()
            .meta({
              description: 'IPFS hash of the pinned object',
              examples: ['QmdVMnULrY95mth2XkwjxDtMHvzuzmvUPTotKE1tgqKbCx'],
            }),
          size: z
            .string()
            .meta({ description: 'Size of the object in Bytes', examples: ['1615551024'] }),
          state: z
            .enum(['queued', 'pinned', 'unpinned', 'failed', 'gc'])
            .meta({
              description:
                'State of the pinned object, which is `queued` when we are retriving object. If this\nis successful the state is changed to `pinned` or `failed` if not. The state `gc` means the\npinned item has been garbage collected due to account being over storage quota or after it has\nbeen moved to `unpinned` state by removing the object pin.\n',
              examples: ['pinned'],
            }),
          filecoin: z
            .boolean()
            .meta({ description: 'Whether filecoin was used to pin the resource.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpfsPinListIPFSPath: t.procedure
    .input(z.object({ IPFS_path: z.string().meta({ description: 'The path to the IPFS object' }) }))
    .output(
      z.object({
        time_created: z
          .int()
          .meta({
            description: 'Time of the creation of the IPFS object on our backends',
            examples: [1615551024],
          }),
        time_pinned: z
          .int()
          .meta({
            description: 'Time of the pin of the IPFS object on our backends',
            examples: [1615551024],
          }),
        ipfs_hash: z
          .string()
          .meta({
            description: 'IPFS hash of the pinned object',
            examples: ['QmdVMnULrY95mth2XkwjxDtMHvzuzmvUPTotKE1tgqKbCx'],
          }),
        size: z
          .string()
          .meta({ description: 'Size of the object in Bytes', examples: ['1615551024'] }),
        state: z
          .enum(['queued', 'pinned', 'unpinned', 'failed', 'gc'])
          .meta({
            description:
              'State of the pinned object. We define 5 states: `queued`, `pinned`, `unpinned`, `failed`, `gc`.\nWhen the object is pending retrieval (i.e. after `/ipfs/pin/add/{IPFS_path}`), the state is `queued`.\nIf the object is already successfully retrieved, state is changed to `pinned` or `failed` otherwise.\nWhen object is unpinned (i.e. after `/ipfs/pin/remove/{IPFS_path}`) it is marked for garbage collection.\nState `gc` means that a previously `unpinned` item has been garbage collected due to account being over storage quota.\n',
            examples: ['pinned'],
          }),
        filecoin: z
          .boolean()
          .meta({ description: 'Whether filecoin was used to pin the resource.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpfsPinRemoveIPFSPath: t.procedure
    .input(z.object({ IPFS_path: z.string().meta({ description: 'The path to the IPFS object' }) }))
    .output(
      z.object({
        ipfs_hash: z
          .string()
          .meta({
            description: 'IPFS hash of the pinned object',
            examples: ['QmPojRfAXYAXV92Dof7gtSgaVuxEk64xx9CKvprqu9VwA8'],
          }),
        state: z
          .enum(['queued', 'pinned', 'unpinned', 'failed', 'gc'])
          .meta({ description: 'State of the pin action', examples: ['unpinned'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
