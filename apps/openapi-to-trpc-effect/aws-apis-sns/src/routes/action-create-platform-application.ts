import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionCreatePlatformApplicationRouter = t.router({
  getActionCreatePlatformApplication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.String,
          Platform: Schema.String,
          Attributes: Schema.Record(Schema.String, StringSchema),
          Action: Schema.Literal('CreatePlatformApplication'),
          Version: Schema.Literal('2010-03-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreatePlatformApplication: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreatePlatformApplication'),
          Version: Schema.Literal('2010-03-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
