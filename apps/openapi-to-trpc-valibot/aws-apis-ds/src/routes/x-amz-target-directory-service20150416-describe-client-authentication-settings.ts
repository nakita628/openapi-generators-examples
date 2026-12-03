import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
        v.object({
          Limit: v.optional(v.string()),
          NextToken: v.optional(v.string()),
          DirectoryId: v.intersect([
            DirectoryIdSchema,
            v.pipe(
              v.any(),
              v.description('The identifier of the directory for which to retrieve information.'),
            ),
          ]),
          Type: v.optional(
            v.intersect([
              ClientAuthenticationTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The type of client authentication for which to retrieve information. If no type is specified, a list of all client authentication types that are supported for the specified directory is retrieved.',
                ),
              ),
            ]),
          ),
        }),
      )
      .output(DescribeClientAuthenticationSettingsResultSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
