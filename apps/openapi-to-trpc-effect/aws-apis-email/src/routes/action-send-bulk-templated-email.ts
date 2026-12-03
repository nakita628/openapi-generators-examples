import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AddressSchema, BulkEmailDestinationSchema, MessageTagSchema } from '../components'

const t = initTRPC.create()

export const ActionSendBulkTemplatedEmailRouter = t.router({
  getActionSendBulkTemplatedEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Source: Schema.String,
          SourceArn: Schema.optionalKey(Schema.String),
          ReplyToAddresses: Schema.optionalKey(Schema.Array(AddressSchema)),
          ReturnPath: Schema.optionalKey(Schema.String),
          ReturnPathArn: Schema.optionalKey(Schema.String),
          ConfigurationSetName: Schema.optionalKey(Schema.String),
          DefaultTags: Schema.optionalKey(Schema.Array(MessageTagSchema)),
          Template: Schema.String,
          TemplateArn: Schema.optionalKey(Schema.String),
          DefaultTemplateData: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 262144, {
                expected: 'a string of at most 262144 characters',
              }),
            ),
          ),
          Destinations: Schema.Array(BulkEmailDestinationSchema),
          Action: Schema.Literal('SendBulkTemplatedEmail'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSendBulkTemplatedEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('SendBulkTemplatedEmail'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
