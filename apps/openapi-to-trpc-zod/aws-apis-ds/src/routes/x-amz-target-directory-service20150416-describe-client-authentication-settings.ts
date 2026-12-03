import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ClientAuthenticationTypeSchema,
  DescribeClientAuthenticationSettingsResultSchema,
  DirectoryIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DescribeClientAuthenticationSettingsRouter =
  t.router({
    postXAmzTargetDirectoryService20150416DescribeClientAuthenticationSettings: t.procedure
      .input(
        z.object({
          Limit: z.string().exactOptional(),
          NextToken: z.string().exactOptional(),
          DirectoryId: z.intersection(
            DirectoryIdSchema,
            z
              .any()
              .meta({
                description: 'The identifier of the directory for which to retrieve information.',
              }),
          ),
          Type: z
            .intersection(
              ClientAuthenticationTypeSchema,
              z
                .any()
                .meta({
                  description:
                    'The type of client authentication for which to retrieve information. If no type is specified, a list of all client authentication types that are supported for the specified directory is retrieved.',
                }),
            )
            .exactOptional(),
        }),
      )
      .output(DescribeClientAuthenticationSettingsResultSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
