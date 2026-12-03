import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BooleanSchema,
  GetParameterHistoryResultSchema,
  PSParameterNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetParameterHistoryRouter = t.router({
  postXAmzTargetAmazonSSMGetParameterHistory: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Name: z.intersection(
          PSParameterNameSchema,
          z
            .any()
            .meta({
              description: 'The name of the parameter for which you want to review history.',
            }),
        ),
        WithDecryption: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Return decrypted values for secure string parameters. This flag is ignored for <code>String</code> and <code>StringList</code> parameter types.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetParameterHistoryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
