import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeLDAPSSettingsResultSchema,
  DirectoryIdSchema,
  LDAPSTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DescribeLDAPSSettingsRouter = t.router({
  postXAmzTargetDirectoryService20150416DescribeLDAPSSettings: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DirectoryId: z.intersection(
          DirectoryIdSchema,
          z.any().meta({ description: 'The identifier of the directory.' }),
        ),
        Type: z
          .intersection(
            LDAPSTypeSchema,
            z
              .any()
              .meta({
                description:
                  'The type of LDAP security to enable. Currently only the value <code>Client</code> is supported.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeLDAPSSettingsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
