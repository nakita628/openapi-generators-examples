import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const sksTemplateRouter = t.router({
  getSksTemplateKubeVersionVariant: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'kube-version': Schema.String,
          variant: Schema.Literals(['standard', 'nvidia']),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'active-template': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
