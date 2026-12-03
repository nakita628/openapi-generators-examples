import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AddressSchema, BulkEmailDestinationSchema, MessageTagSchema } from '../components'

const t = initTRPC.create()

export const ActionSendBulkTemplatedEmailRouter = t.router({
  getActionSendBulkTemplatedEmail: t.procedure
    .input(
      z.object({
        Source: z.string(),
        SourceArn: z.string().exactOptional(),
        ReplyToAddresses: z.array(AddressSchema).exactOptional(),
        ReturnPath: z.string().exactOptional(),
        ReturnPathArn: z.string().exactOptional(),
        ConfigurationSetName: z.string().exactOptional(),
        DefaultTags: z.array(MessageTagSchema).exactOptional(),
        Template: z.string(),
        TemplateArn: z.string().exactOptional(),
        DefaultTemplateData: z.string().max(262144).exactOptional(),
        Destinations: z.array(BulkEmailDestinationSchema),
        Action: z.literal('SendBulkTemplatedEmail'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSendBulkTemplatedEmail: t.procedure
    .input(
      z.object({ Action: z.literal('SendBulkTemplatedEmail'), Version: z.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
