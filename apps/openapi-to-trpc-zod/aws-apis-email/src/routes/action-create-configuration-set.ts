import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConfigurationSetNameSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateConfigurationSetRouter = t.router({
  getActionCreateConfigurationSet: t.procedure
    .input(
      z.object({
        ConfigurationSet: z
          .object({
            Name: z.intersection(
              ConfigurationSetNameSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>The name of the configuration set. The name must meet the following requirements:</p> <ul> <li> <p>Contain only letters (a-z, A-Z), numbers (0-9), underscores (_), or dashes (-).</p> </li> <li> <p>Contain 64 characters or fewer.</p> </li> </ul>',
                }),
            ),
          })
          .meta({
            description:
              '<p>The name of the configuration set.</p> <p>Configuration sets let you create groups of rules that you can apply to the emails you send using Amazon SES. For more information about using configuration sets, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/using-configuration-sets.html">Using Amazon SES Configuration Sets</a> in the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/">Amazon SES Developer Guide</a>.</p>',
          }),
        Action: z.literal('CreateConfigurationSet'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateConfigurationSet: t.procedure
    .input(
      z.object({ Action: z.literal('CreateConfigurationSet'), Version: z.literal('2010-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
