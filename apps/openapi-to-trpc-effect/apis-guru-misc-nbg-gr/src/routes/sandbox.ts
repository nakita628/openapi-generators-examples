import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SandboxRequestSchema, SandboxSchema } from '../components'

const t = initTRPC.create()

export const sandboxRouter = t.router({
  putSandbox: t.procedure.input(Schema.toStandardSchemaV1(SandboxSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSandbox: t.procedure
    .input(Schema.toStandardSchemaV1(SandboxRequestSchema))
    .output(Schema.toStandardSchemaV1(SandboxSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxSandboxId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.NullOr(Schema.String).annotate({ description: 'Sandbox Id' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SandboxSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSandboxSandboxId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxId: Schema.NullOr(Schema.String).annotate({ description: 'Sandbox Id' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
