import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ReceiptFilterNameSchema, ReceiptIpFilterSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateReceiptFilterRouter = t.router({
  getActionCreateReceiptFilter: t.procedure
    .input(
      z.object({
        Filter: z
          .object({
            Name: z.intersection(
              ReceiptFilterNameSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The name of the IP address filter. The name must:</p> <ul> <li> <p>This value can only contain ASCII letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Start and end with a letter or number.</p> </li> <li> <p>Contain less than 64 characters.</p> </li> </ul>',
                }),
            ),
            IpFilter: z.intersection(
              ReceiptIpFilterSchema,
              z
                .any()
                .meta({
                  description:
                    'A structure that provides the IP addresses to block or allow, and whether to block or allow incoming mail from them.',
                }),
            ),
          })
          .meta({
            description:
              '<p>A receipt IP address filter enables you to specify whether to accept or reject mail originating from an IP address or range of IP addresses.</p> <p>For information about setting up IP address filters, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-ip-filters.html">Amazon SES Developer Guide</a>.</p>',
          }),
        Action: z.literal('CreateReceiptFilter'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateReceiptFilter: t.procedure
    .input(z.object({ Action: z.literal('CreateReceiptFilter'), Version: z.literal('2010-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
