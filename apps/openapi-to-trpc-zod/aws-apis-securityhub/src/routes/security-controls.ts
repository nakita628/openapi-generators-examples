import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BatchGetSecurityControlsResponseSchema,
  ListSecurityControlDefinitionsResponseSchema,
  NonEmptyStringSchema,
} from '../components'

const t = initTRPC.create()

export const securityControlsRouter = t.router({
  postSecurityControlsBatchGet: t.procedure
    .input(
      z.object({
        SecurityControlIds: z
          .array(NonEmptyStringSchema)
          .meta({
            description:
              ' A list of security controls (identified with <code>SecurityControlId</code>, <code>SecurityControlArn</code>, or a mix of both parameters). The security control ID or Amazon Resource Name (ARN) is the same across standards. ',
          }),
      }),
    )
    .output(BatchGetSecurityControlsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecurityControlsDefinitions: t.procedure
    .input(
      z.object({
        StandardsArn: z
          .string()
          .regex(/.*\S.*/)
          .exactOptional(),
        NextToken: z.string().exactOptional(),
        MaxResults: z.int().min(1).max(100).exactOptional(),
      }),
    )
    .output(ListSecurityControlDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
