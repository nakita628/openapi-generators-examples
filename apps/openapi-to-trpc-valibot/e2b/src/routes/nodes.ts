import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NodeDetailSchema, NodeSandboxesSchema, NodeSchema, NodeStatusSchema } from '../components'

const t = initTRPC.create()

export const nodesRouter = t.router({
  getNodes: t.procedure
    .input(
      v.partial(
        v.object({
          clusterID: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    )
    .output(v.array(NodeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeID: t.procedure
    .input(
      v.object({
        nodeID: v.string(),
        clusterID: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    )
    .output(NodeDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodesNodeID: t.procedure
    .input(
      v.object({
        nodeID: v.string(),
        clusterID: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Identifier of the cluster'),
          ),
        ),
        status: NodeStatusSchema,
        owner: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/),
              v.minCodePoints(1),
              v.maxCodePoints(63),
            ),
            v.description(
              'Owner of a standby override; required to release a standby that carries one',
            ),
          ),
        ),
        force: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Apply the status and owner regardless of the recorded owner'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIDSandboxes: t.procedure
    .input(
      v.object({
        nodeID: v.string(),
        clusterID: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    )
    .output(NodeSandboxesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
