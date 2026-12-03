import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeLDAPSSettingsResultSchema,
  DirectoryIdSchema,
  LDAPSTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DescribeLDAPSSettingsRouter = t.router({
  postXAmzTargetDirectoryService20150416DescribeLDAPSSettings: t.procedure
    .input(
      v.object({
        Limit: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        DirectoryId: v.intersect([
          DirectoryIdSchema,
          v.pipe(v.any(), v.description('The identifier of the directory.')),
        ]),
        Type: v.optional(
          v.intersect([
            LDAPSTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                'The type of LDAP security to enable. Currently only the value <code>Client</code> is supported.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(DescribeLDAPSSettingsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
