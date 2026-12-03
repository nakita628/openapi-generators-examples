import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        OperatingSystem: z.intersection(
          OperatingSystemSchema,
          z.any().meta({ description: 'The operating system type for which to list patches.' }),
        ),
        Property: z.intersection(
          PatchPropertySchema,
          z
            .any()
            .meta({ description: 'The patch property for which you want to view patch details. ' }),
        ),
        PatchSet: z
          .intersection(
            PatchSetSchema,
            z
              .any()
              .meta({
                description:
                  'Indicates whether to list patches for the Windows operating system or for applications released by Microsoft. Not applicable for the Linux or macOS operating systems.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribePatchPropertiesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
