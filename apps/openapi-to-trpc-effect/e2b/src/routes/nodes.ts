import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NodeDetailSchema, NodeSandboxesSchema, NodeSchema, NodeStatusSchema } from '../components'

const t = initTRPC.create()

export const nodesRouter = t.router({
  getNodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ clusterID: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NodeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeID: Schema.String,
          clusterID: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NodeDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNodesNodeID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeID: Schema.String,
          clusterID: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Identifier of the cluster',
            }),
          ),
          status: NodeStatusSchema,
          owner: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 63, {
                expected: 'a string of at most 63 characters',
              }),
            ).annotate({
              description:
                'Owner of a standby override; required to release a standby that carries one',
            }),
          ),
          force: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Apply the status and owner regardless of the recorded owner',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNodesNodeIDSandboxes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeID: Schema.String,
          clusterID: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NodeSandboxesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
