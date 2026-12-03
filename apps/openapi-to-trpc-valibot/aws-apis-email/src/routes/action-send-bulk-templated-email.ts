import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AddressSchema, BulkEmailDestinationSchema, MessageTagSchema } from '../components'

const t = initTRPC.create()

export const ActionSendBulkTemplatedEmailRouter = t.router({
  getActionSendBulkTemplatedEmail: t.procedure
    .input(
      v.object({
        Source: v.string(),
        SourceArn: v.optional(v.string()),
        ReplyToAddresses: v.optional(v.array(AddressSchema)),
        ReturnPath: v.optional(v.string()),
        ReturnPathArn: v.optional(v.string()),
        ConfigurationSetName: v.optional(v.string()),
        DefaultTags: v.optional(v.array(MessageTagSchema)),
        Template: v.string(),
        TemplateArn: v.optional(v.string()),
        DefaultTemplateData: v.optional(v.pipe(v.string(), v.maxCodePoints(262144))),
        Destinations: v.array(BulkEmailDestinationSchema),
        Action: v.literal('SendBulkTemplatedEmail'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSendBulkTemplatedEmail: t.procedure
    .input(
      v.object({ Action: v.literal('SendBulkTemplatedEmail'), Version: v.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
