import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SubmissionSchema } from '../components'

const t = initTRPC.create()

export const formsRouter = t.router({
  getFormsFormIdSubmissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          form_id: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SubmissionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
