import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DynamicFieldNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeIndexFieldsRouter = t.router({
  getActionDescribeIndexFields: t.procedure
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/[a-z][a-z0-9\-]+/)
          .min(3)
          .max(28)
          .meta({
            description:
              'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
        FieldNames: z.array(DynamicFieldNameSchema).exactOptional(),
        Deployed: z.boolean().exactOptional(),
        Action: z.literal('DescribeIndexFields'),
        Version: z.literal('2013-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeIndexFields: t.procedure
    .input(z.object({ Action: z.literal('DescribeIndexFields'), Version: z.literal('2013-01-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
