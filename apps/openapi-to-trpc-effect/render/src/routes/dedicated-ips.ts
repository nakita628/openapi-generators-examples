import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DedicatedIPPOSTSchema, DedicatedIPSchema } from '../components'

const t = initTRPC.create()

export const dedicatedIpsRouter = t.router({
  getDedicatedIps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ownerId: Schema.String, environmentId: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DedicatedIPSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDedicatedIps: t.procedure
    .input(Schema.toStandardSchemaV1(DedicatedIPPOSTSchema))
    .output(Schema.toStandardSchemaV1(DedicatedIPSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDedicatedIpsDedicatedIpId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dedicatedIpId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DedicatedIPSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDedicatedIpsDedicatedIpId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dedicatedIpId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDedicatedIpsDedicatedIpId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dedicatedIpId: Schema.String,
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          environmentIds: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DedicatedIPSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
