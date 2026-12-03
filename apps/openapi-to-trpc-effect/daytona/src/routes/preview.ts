import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const previewRouter = t.router({
  getPreviewSandboxIdPublic: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreviewSandboxIdValidateAuthToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxId: Schema.String, authToken: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreviewSandboxIdAccess: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPreviewSignedPreviewTokenPortSandboxId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ signedPreviewToken: Schema.String, port: Schema.Number }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
