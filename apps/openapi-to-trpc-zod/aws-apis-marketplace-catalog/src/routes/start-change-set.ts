import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ChangeSchema, StartChangeSetResponseSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const StartChangeSetRouter = t.router({
  postStartChangeSet: t.procedure
    .input(
      z.object({
        Catalog: z
          .string()
          .regex(/^[a-zA-Z]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'The catalog related to the request. Fixed value: <code>AWSMarketplace</code> ',
          }),
        ChangeSet: z
          .array(ChangeSchema)
          .min(1)
          .max(20)
          .meta({ description: 'Array of <code>change</code> object.' }),
        ChangeSetName: z
          .string()
          .regex(/^[\w\s+=.:@-]+$/)
          .min(1)
          .max(100)
          .meta({
            description:
              'Optional case sensitive string of up to 100 ASCII characters. The change set name can be used to filter the list of change sets. ',
          })
          .exactOptional(),
        ClientRequestToken: z
          .string()
          .regex(/^[!-~]+$/)
          .min(1)
          .max(64)
          .meta({ description: 'A unique token to identify the request to ensure idempotency.' })
          .exactOptional(),
        ChangeSetTags: z
          .array(TagSchema)
          .min(1)
          .max(200)
          .meta({
            description:
              'A list of objects specifying each key name and value for the <code>ChangeSetTags</code> property.',
          })
          .exactOptional(),
      }),
    )
    .output(StartChangeSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
