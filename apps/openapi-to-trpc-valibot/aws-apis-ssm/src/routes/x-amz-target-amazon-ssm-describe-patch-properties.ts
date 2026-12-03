import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribePatchPropertiesResultSchema,
  OperatingSystemSchema,
  PatchPropertySchema,
  PatchSetSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribePatchPropertiesRouter = t.router({
  postXAmzTargetAmazonSSMDescribePatchProperties: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        OperatingSystem: v.intersect([
          OperatingSystemSchema,
          v.pipe(v.any(), v.description('The operating system type for which to list patches.')),
        ]),
        Property: v.intersect([
          PatchPropertySchema,
          v.pipe(
            v.any(),
            v.description('The patch property for which you want to view patch details. '),
          ),
        ]),
        PatchSet: v.optional(
          v.intersect([
            PatchSetSchema,
            v.pipe(
              v.any(),
              v.description(
                'Indicates whether to list patches for the Windows operating system or for applications released by Microsoft. Not applicable for the Linux or macOS operating systems.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(DescribePatchPropertiesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
