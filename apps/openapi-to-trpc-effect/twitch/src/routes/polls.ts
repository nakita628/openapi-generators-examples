import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreatePollBodySchema,
  CreatePollResponseSchema,
  EndPollBodySchema,
  EndPollResponseSchema,
  GetPollsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const pollsRouter = t.router({
  getPolls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          broadcaster_id: Schema.String,
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          first: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPollsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPolls: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePollBodySchema))
    .output(Schema.toStandardSchemaV1(CreatePollResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPolls: t.procedure
    .input(Schema.toStandardSchemaV1(EndPollBodySchema))
    .output(Schema.toStandardSchemaV1(EndPollResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
