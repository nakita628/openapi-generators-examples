import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  EdgegroupsDecoratedEdgeGroupSchema,
  EdgegroupsEdgeGroupCreatePayloadSchema,
  PortainerEdgeGroupSchema,
} from '../components'

const t = initTRPC.create()

export const edgeGroupsRouter = t.router({
  getEdgeGroups: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(EdgegroupsDecoratedEdgeGroupSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEdgeGroups: t.procedure
    .input(Schema.toStandardSchemaV1(EdgegroupsEdgeGroupCreatePayloadSchema))
    .output(Schema.toStandardSchemaV1(PortainerEdgeGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEdgeGroupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(PortainerEdgeGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEdgeGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          Dynamic: Schema.optionalKey(Schema.Boolean),
          Endpoints: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          Name: Schema.optionalKey(Schema.String),
          PartialMatch: Schema.optionalKey(Schema.Boolean),
          TagIDs: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortainerEdgeGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEdgeGroupsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
