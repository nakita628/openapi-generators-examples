import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StatusOKSchema } from '../components'

const t = initTRPC.create()

export const configRouter = t.router({
  getConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [21307] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            status: Schema.optionalKey(StatusOKSchema),
            path: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['/usr/lib/supertokens/config.yaml'] }),
            ),
          }),
          Schema.Struct({ status: Schema.optionalKey(Schema.Literal('NOT_ALLOWED')) }),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
